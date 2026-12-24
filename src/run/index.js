import { runJS } from './js.js'
import { checkHTML, liveCheck } from './html.js'
// Un test peut combiner : js / py (expression vraie), out (texte affiché), src (regex sur le code), dom (HTML).
export async function run(lang, code, { tests = [], ...opts } = {}) {
  if (lang === 'html') {
    const r = checkHTML({ html: code }, tests)
    for (const [i, t] of tests.entries()) if (t.live) r.tests[i] = await liveCheck(code, t.live)
    r.ok = r.tests.every(Boolean)
    return r
  }
  if (lang === 'sql') return (await import('./sql.js')).runSQL(code, { tests, ...opts })
  if (lang === 'react') return (await import('./react.js')).runReact(code, { tests, ...opts })
  if (lang === 'yaml') return (await import('./yaml.js')).runYAML(code, { tests })
  if (lang === 'sh') return (await import('./script.js')).runSh(code, { tests, ...opts })
  if (lang === 'json') return (await import('./yaml.js')).runJSON(code, { tests })
  if (lang === 'docker') return (await import('./yaml.js')).runText(code, { tests })
  const inner = tests.map((t) => ({ js: t.js || 'true', py: t.py || 'True', check: t.check, ts: t.ts, tsErr: t.tsErr }))
  let r
  if (lang === 'py') r = await (await import('./py.js')).runPy(code, { ...opts, tests: inner })
  else if (lang === 'ts') r = await (await import('./ts.js')).runTS(code, { ...opts, tests: inner })
  else r = await runJS(code, { ...opts, tests: inner })
  const said = r.lines.filter((l) => l.kind === 'out').map((l) => l.text.trimEnd()).join('\n')
  r.tests = r.tests.map((ok, i) => {
    const t = tests[i]
    return ok && !r.error && (t.out === undefined || (t.out instanceof RegExp ? t.out.test(said) : said === t.out)) && (!t.src || t.src.test(code))
  })
  r.ok = !r.error && r.tests.every(Boolean)
  return r
}
