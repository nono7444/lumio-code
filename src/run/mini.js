// Vérifie un mini-projet de code. On lance d'abord la solution pour savoir ce qui est attendu, puis on compare avec le code écrit.
import { run } from './index.js'
import { openTerm, typeTerm, gradeTerm } from './term.js'
import { readRepo } from './git.js'

const net = (s) => s.replace(/[’‘]/g, "'").replace(/[\s\u00a0\u202f]+/g, ' ').trim()
const said = (r) => r.lines.filter((l) => l.kind === 'out').map((l) => l.text.trimEnd())
const real = (lang) => (lang === 'node' || lang === 'api' ? 'js' : lang)
// Les demandes envoyées à un serveur Express, l'une après l'autre. Un badge tiré au hasard ne compte pas.
const sonde = (l) => `\n;(async()=>{for(const [m,u,o] of ${JSON.stringify(l)}){const x=await __req(m,u,o);console.log('§'+JSON.stringify([x.status,x.body]))}})()`
const UUID = /[0-9a-f]{8}-[0-9a-f-]{27}/g
// Ce qui est donné sans être montré se glisse au bout de la première ligne : les numéros des lignes restent justes.
const glisse = (avant, code) => (avant ? code.replace(/^import .*$/m, (l) => l + ';' + avant) : code)
async function serveur(code, l, avant, fichiers) {
  const r = await run('js', glisse(avant, code) + sonde(l), { tests: [{ js: 'true' }], fichiers })
  return { r, got: said(r).filter((x) => x[0] === '§').map((x) => JSON.parse(x.slice(1).replace(UUID, 'un-badge'))), lines: r.lines.filter((x) => x.text[0] !== '§') }
}
const joli = (v) => (typeof v === 'string' ? v : JSON.stringify(v).replace(/([,:])(?=\S)/g, '$1 '))
const envoi = ([m, u, o]) => `\`${m} ${u}\`${o?.headers ? ` avec ${Object.entries(o.headers).map(([k, v]) => `\`${k}: ${v}\``).join(' et ')}` : ''}${o?.files ? ` avec le fichier \`${Object.values(o.files)[0].originalname}\` (${Object.values(o.files)[0].size} octets)` : ''}${o?.body !== undefined ? ` qui envoie \`${joli(o.body)}\`` : ''}`
const muet = /^(OK|Created|No Content|\d{3})$/
const at = (d, path) => path.reduce((x, k) => x?.[k], d)
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b)
// Ce que contient le disque à la fin : les fichiers, les permissions, et les photos de chaque branche Git (sans leurs numéros).
const disque = (v) => JSON.stringify(Object.entries(v.fs).filter(([k]) => !/\/\.(git|docker)$/.test(k)).sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(([k, x]) => [k, k === '/.x' ? [...new Set(x.split('\n').filter(Boolean))].sort() : typeof x === 'string' ? x.trim() : x]))
const photos = (v) => { const g = readRepo(v.fs, v.cwd); return g && { ici: g.branch, branches: Object.fromEntries(Object.keys(g.branches).sort().map((b) => { const m = []; for (let c = g.branches[b]; c && m.length < 50; c = g.commits[c].parent) m.push(net(g.commits[c].msg)); return [b, { files: Object.fromEntries(Object.entries(g.commits[g.branches[b]].files).sort()), m }] })) } }
const memes = (a, b) => (!a && !b) || (a && b && a.ici === b.ici && same(Object.keys(a.branches), Object.keys(b.branches)) && Object.entries(b.branches).every(([k, x]) => same(a.branches[k].files, x.files) && x.m.every((y) => a.branches[k].m.includes(y))))
// Un vrai clic dans la page : on touche chaque élément de `clics`, puis on regarde si `ok` est vrai.
function touche(html, tests) {
  return Promise.all(tests.map((t) => new Promise((resolve) => {
    const f = document.createElement('iframe'), key = Math.random().toString(36)
    const done = (ok) => { clearTimeout(w); removeEventListener('message', h); f.remove(); resolve(ok) }
    const h = (e) => { if (e.source === f.contentWindow && e.data?.key === key) done(e.data.ok) }
    const w = setTimeout(() => done(false), 2500)
    f.sandbox = 'allow-scripts allow-forms'; f.style.cssText = 'position:fixed;width:300px;height:300px;left:-999px;top:0;border:0'; f.tabIndex = -1; f.setAttribute('aria-hidden', 'true')
    f.srcdoc = `<!DOCTYPE html><meta charset="utf-8"><script>window.requestAnimationFrame=(f)=>setTimeout(()=>f(performance.now()),16);window.cancelAnimationFrame=clearTimeout<\/script>${html}<script>{const q=(s)=>document.querySelector(s),all=(s)=>[...document.querySelectorAll(s)],txt=(s)=>q(s)?.textContent.trim();setTimeout(async()=>{let ok=false;try{for(const s of ${JSON.stringify(t.clics || [])})q(s).click();await new Promise(r=>setTimeout(r,${t.apres || 30}));ok=!!(${t.vu})}catch{}parent.postMessage({key:'${key}',ok},'*')},40)}<\/script>`
    addEventListener('message', h); document.body.append(f)
  })))
}

// Une demande SQL : ce qu'elle affiche, puis ce que contient la base quand on la regarde avec `voir`.
async function base({ seed, voir }, code, goals = []) {
  const r = await run('sql', code, { seed, tests: goals.map(({ fail, src, sql, want }) => ({ fail, src, sql, want })) })
  const sorti = said(r).filter((x) => x !== 'Fait.')
  if (r.error || !voir) return { ...r, sorti, fin: [] }
  const plus = await run('sql', `${code}\n;${voir}`, { seed })
  return { ...r, sorti, fin: plus.error ? [plus.error.msg] : said(plus).slice(sorti.length) }
}

// Un script de terminal : ce qu'il affiche, et ce qu'il laisse sur le disque.
async function lance(job, code, goals = []) {
  let fs = {}
  const r = await run('sh', code, { fichiers: job.fichiers, tests: [{ ok: (s) => { fs = s.fs; return true } }, ...goals.map((g) => (g.src ? { src: g.src } : {}))] })
  return { ...r, tests: r.tests.slice(1), fs: disque({ fs }) }
}
const lireYaml = async (lang, code) => { if (lang === 'json') return JSON.parse(code); const y = await import('js-yaml'); return (y.load || y.default.load)(code) }
export async function prepare(job) {
  const { lang, sol } = job
  if (lang === 'sh') { const r = await lance(job, sol); return { err: r.error, out: said(r), fs: r.fs, goals: [...job.goals, ...(said(r).length ? [{ say: 'Tout s’affiche comme demandé', out: true }] : []), { say: 'Les dossiers et les fichiers sont comme demandé', fin: true }] } }
  if (lang === 'term') {
    let v = await openTerm(job.start)
    for (const c of sol) v = await typeTerm(v, c)
    return { goals: [...job.goals, { say: photos(v) ? 'Les fichiers sont comme demandé' : 'Les dossiers et les fichiers sont comme demandé', fin: true }, ...(photos(v) ? [{ say: 'Les photos et les branches de Git sont comme demandé', git: true }] : [])], fin: disque(v), git: photos(v), cwd: v.cwd, err: v.lines.filter((l) => l.kind === 'err') }
  }
  if (lang === 'yaml' || lang === 'json') return { goals: job.goals, doc: await lireYaml(lang, sol) }
  if (lang === 'docker' || lang === 'react' || lang === 'page') return { goals: job.goals }
  if (lang === 'node') {
    const { got, r } = await serveur(sol, job.demandes, job.avant, job.fichiers)
    return { got, err: r.error, goals: [...job.goals, ...job.demandes.map((d, i) => ({ p: job.parts?.[i], d: i, say: `${envoi(d)} répond \`${got[i]?.[0]}\`${got[i]?.[1] === undefined || muet.test(got[i]?.[1]) || got[i]?.[0] >= 500 && typeof got[i][1] === 'string' ? '' : ` avec \`${joli(got[i][1])}\``}` }))] }
  }
  if (lang === 'sql') {
    const { sorti, fin, error } = await base(job, sol)
    return { err: error, out: sorti, fin, goals: [...job.goals, ...(sorti.length ? [{ say: 'Les lignes affichées sont les bonnes', out: true }] : []), ...(fin.length ? [{ say: 'La base, à la fin, est comme demandé', fin: true }] : [])] }
  }
  const r = await run(real(lang), sol, { tests: [{ js: 'true' }], fichiers: job.fichiers })
  const goals = [...job.goals, ...(said(r).length && !job.muet ? [{ say: 'Tout s’affiche comme demandé', out: true }] : [])]
  return { goals, out: said(r), err: r.error }
}

export async function grade(job, code, want) {
  const { lang } = job, { goals } = want
  const end = (tests, r = {}) => ({ lines: [], error: null, ...r, tests, ok: !r.error && tests.every(Boolean) })
  if (lang === 'term') {
    const g = gradeTerm(goals.map((x) => ({ ok: x.fin ? () => disque(code) === want.fin && code.cwd === want.cwd : x.git ? () => memes(photos(code), want.git) : (s) => (x.src ? x.src.test(s.hist) : x.ok(s)) })), code)
    return end(g.tests)
  }
  if (lang === 'sh') { const r = await lance(job, code, goals); return end(goals.map((g, i) => (g.out ? same(said(r).map(net), want.out.map(net)) : g.fin ? r.fs === want.fs : r.tests[i])), { lines: r.lines, error: r.error }) }
  if (lang === 'yaml' || lang === 'json') {
    const r = await run(lang, code), d = r.error ? null : await lireYaml(lang, code)
    return end(goals.map((g) => !r.error && (g.src ? g.src.test(code) : same(at(d, g.a), at(want.doc, g.a)))), r)
  }
  if (lang === 'docker') {
    const l = code.split('\n').map(net).filter((x) => x && x[0] !== '#'), sol = job.sol.split('\n').map(net).filter(Boolean)
    return end(goals.map((g) => (g.ordre ? same(l.map((x) => x.replace(/\s*,\s*/g, ', ')), sol) : g.src.test(l.join('\n')))))
  }
  if (lang === 'page') {
    const live = goals.filter((g) => g.vu), got = await touche(code, live)
    return end(goals.map((g) => (g.vu ? got[live.indexOf(g)] : g.src.test(code))))
  }
  if (lang === 'react') return run('react', code, { tests: goals, tv: job.tv, fichiers: job.fichiers, nomf: job.nomf })
  if (lang === 'node') {
    const { r, got, lines } = await serveur(code, job.demandes, job.avant, job.fichiers)
    if (r.error) return end(goals.map(() => false), { lines, error: r.error })
    const js = goals.filter((g) => g.js), more = js.length ? (await run('js', glisse(job.avant, code), { tests: js, fichiers: job.fichiers })).tests : []
    return { ...end(goals.map((g) => (g.d !== undefined ? same(got[g.d], want.got[g.d]) : g.js ? more[js.indexOf(g)] : g.src.test(code))), { lines }), got }
  }
  if (lang === 'sql') {
    const { sorti, fin, lines, error, tests } = await base(job, code, goals)
    if (error) return end(goals.map(() => false), { lines, error })
    return end(goals.map((g, i) => (g.out ? same(sorti.map(net), want.out.map(net)) : g.fin ? same(fin, want.fin) : tests[i])), { lines })
  }
  const r = await run(real(lang), code, { tests: goals.map((g) => (g.out ? { js: 'true' } : { js: g.js, py: g.py, ts: g.ts, tsErr: g.tsErr, src: g.src })), fichiers: job.fichiers })
  // Un point vérifié en lançant une fonction peut afficher des lignes en plus : on relance le code seul pour ce qu'il affiche.
  if (!r.error && goals.some((g) => g.js || g.py)) r.lines = (await run(real(lang), code, { tests: [{ js: 'true' }], fichiers: job.fichiers })).lines
  let a = said(r).map(net), b = want.out.map(net)
  if (job.melange) { a = [...a].sort(); b = [...b].sort() }
  // La première ligne qui n'est pas la bonne, pour dire où regarder.
  const i = job.melange ? -1 : b.findIndex((x, k) => x !== a[k]), n = i < 0 && a.length > b.length ? b.length : i
  return { ...end(goals.map((g, k) => (g.out ? !r.error && same(a, b) : r.tests[k] && !r.error)), r), ecart: r.error || n < 0 ? null : { n: n + 1, veut: b[n], a: a[n] } }
}
export { openTerm }
