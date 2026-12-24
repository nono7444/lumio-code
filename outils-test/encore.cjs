// Exercices en plus (dossier src/content/encore, et tous ceux de src/content/html). À lancer depuis la racine, après « npm run runtime » :
//   node outils-test/encore.cjs verifier [html-3 …]   chaque solution marche, chaque départ échoue
//   node outils-test/encore.cjs reparer               pareil pour les « ligne fausse à réparer »
//   node outils-test/encore.cjs fabriquer             refait src/content/drills2.json
const { chromium } = require('playwright'), { spawn } = require('child_process'), fs = require('fs'), path = require('path')
const root = path.join(__dirname, '..'), [mode, ...only] = process.argv.slice(2), PORT = 5199
const check = async (keys) => {
  const D = await import('/src/content/drills.js'), { run } = await import('/src/run/index.js'), T = await import('/src/run/term.js'), bad = []
  const go = async (s, c) => { if (s.t !== 'term') return run(s.lang, c, { tests: s.tests, tv: s.tv, fichiers: s.fichiers, nomf: s.nomf }); let v = await T.openTerm(s.start); for (const l of c || []) v = await T.typeTerm(v, l); return { ...T.gradeTerm(s.tests, v), lines: v.lines } }
  await Promise.all([0, 1, 2, 3].map(async () => { while (keys.length) {
    const [id, key] = keys.shift(), s = key[1] === ':' ? D.findStep(`${id}#${key}`) : D.sources(id).find((x) => x.key === key), a = await go(s, s.sol)
    if (!a.ok) bad.push([id, key, 'la solution échoue', a.tests, a.error])
    if ((await go(s, s.t === 'term' ? null : s.start)).ok) bad.push([id, key, 'le départ réussit déjà'])
    if (s.q && (!s.plan?.length || !s.hint)) bad.push([id, key, 'étapes ou indice manquants'])
  } }))
  return { bad }
}
;(async () => {
  const srv = spawn('node', ['node_modules/vite/bin/vite.js', '--port', PORT, '--strictPort'], { cwd: root, stdio: 'ignore' })
  for (let i = 0; i < 60; i++) { try { await fetch(`http://localhost:${PORT}/`); break } catch { await new Promise((r) => setTimeout(r, 500)) } }
  const b = await chromium.launch()
  try {
    const open = async () => { const p = await b.newPage(); p.setDefaultTimeout(0); await p.goto(`http://localhost:${PORT}/`); await p.waitForSelector('.board'); return p }
    const first = await open(), all = await first.evaluate(async () => { const D = await import('/src/content/drills.js'), I = await import('/src/content/index.js'); return I.courses.flatMap((c) => I.lessonsOf(c).filter((l) => l.key !== 'projet' || c.chapters[0].lessons[0].neuf).flatMap((l) => (l.plus ? D.sources(l.id) : D.more(l.id)).map((s) => [l.id, s.key]))) })
    if (mode === 'reparer') all.splice(0, all.length, ...await first.evaluate(async () => (await import('/src/content/drills.js')).allRefs().filter((r) => r.includes('#c:')).map((r) => r.split('#'))))
    const keys = all.filter(([id]) => !only.length || only.some((o) => o === id || (o.endsWith('*') && id.startsWith(o.slice(0, -1))))), pages = [first, await open(), await open()], share = pages.map((_, n) => keys.filter((_, i) => i % 3 === n))
    const fn = mode === 'fabriquer' ? fs.readFileSync(path.join(__dirname, 'fabrique.js'), 'utf8').replace(/^\/\/.*\n/, '').trim() : check.toString()
    const got = await Promise.all(pages.map((p, i) => p.evaluate(`(${fn})(${JSON.stringify(share[i])})`)))
    const bad = got.flatMap((g) => g.bad)
    console.log(keys.length, 'exercices,', bad.length, 'à revoir'); bad.forEach((x) => console.log(JSON.stringify(x)))
    if (mode === 'fabriquer') {
      const file = path.join(root, 'src/content/drills2.json'), out = only.length ? JSON.parse(fs.readFileSync(file)) : {}
      for (const [id] of keys) delete out[id]
      for (const [id] of keys) out[id] ||= got.flatMap((g) => g.out[id] || []).sort((x, y) => x.k.localeCompare(y.k, 'en', { numeric: true }))
      fs.writeFileSync(path.join(root, 'src/content/drills2.json'), JSON.stringify(out)); console.log(Object.values(out).flat().length, 'exercices courts')
    }
    process.exitCode = bad.length ? 1 : 0
  } finally { await b.close(); srv.kill() }
})()
