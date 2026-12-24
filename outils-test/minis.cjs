// Lance pour de vrai la solution de chaque mini-projet de code, et vérifie qu'une page vide est refusée.
//   node outils-test/minis.cjs [cours, leçons ou chapitres séparés par des virgules] [combien de tirages]
const { chromium } = require('playwright'), { spawn } = require('child_process'), path = require('path')
const root = path.join(__dirname, '..'), [what = '', many = '24'] = process.argv.slice(2), PORT = 5210
;(async () => {
  const srv = !(await fetch(`http://localhost:${PORT}/`).catch(() => null)) && spawn('node', ['node_modules/vite/bin/vite.js', '--mode', 'test', '--port', PORT, '--strictPort'], { cwd: root, stdio: 'ignore' })
  for (let i = 0; i < 60; i++) { try { await fetch(`http://localhost:${PORT}/`); break } catch { await new Promise((r) => setTimeout(r, 500)) } }
  const b = await chromium.launch(); let bad = 0
  try {
    const p = await b.newPage(); await p.goto(`http://localhost:${PORT}/`); await p.waitForSelector('.board')
    const keys = await p.evaluate(async (w) => { const { courses, lessonsOf } = await import('/src/content/index.js'), m = await import('/src/content/mini.js'), l = w ? w.split(',') : null
      return courses.flatMap((c) => [...c.chapters.map((_, i) => m.chapterKey(c, i)), ...lessonsOf(c).map((x) => x.id)].filter((k) => (!l || l.includes(c.id) || l.includes(k)) && m.hasMini(k))) }, what)
    let next = 0
    const work = async () => { const q = await b.newPage(); await q.goto(`http://localhost:${PORT}/`); await q.waitForSelector('.board')
      while (next < keys.length) { const key = keys[next++]
        const out = await q.evaluate(async ([key, many]) => {
          const m = await import('/src/content/mini.js'), { prepare, grade, openTerm } = await import('/src/run/mini.js'), { typeTerm } = await import('/src/run/term.js'), out = [], seen = new Set()
          for (let n = 0; n < many; n++) { let job
            try { job = m.mini(key, n)
              if (job.lang === 'html') { const { checkPage, typo } = await import('/src/run/page.js'), g = await checkPage(job.sol, job.goals), v = await checkPage('', job.goals), t = typo(job.sol), rate = job.goals.filter((_, i) => !g.tests[i]).map((y) => y.say)
                if (t || !g.ok || v.ok) out.push({ key, n, x: v.ok ? 'page vide acceptée' : 'solution refusée', sol: job.sol, err: t, rate }); if (out.length > 1) break; continue }
              const want = await prepare(job); let sol = job.sol, vide = job.depart || ''
              if (job.lang === 'term') { sol = vide = await openTerm(job.start); for (const c of job.sol) sol = await typeTerm(sol, c) }
              const g = await grade(job, sol, want), v = await grade(job, vide, want)
              const say = (x) => out.push({ key, n, x, sol: job.lang === 'term' ? job.sol.join('\n') : job.sol, err: want.err || g.error, rate: want.goals.filter((_, i) => !g.tests[i]).map((y) => y.say), ecart: g.ecart })
              if (!want.goals.length) say('rien à vérifier'); else if (want.err?.length || (want.err && !Array.isArray(want.err)) || !g.ok) say('solution refusée'); else if (v.ok) say('page vide acceptée')
            } catch (e) { out.push({ key, n, x: 'ça casse', sol: job?.sol, err: String(e.stack || e).slice(0, 400) }) }
            if (out.length > 1) break }
          return out }, [key, +many])
        for (const o of out.slice(0, 1)) { bad++; console.log('\n###', o.key, o.n, o.x, '\n' + (Array.isArray(o.sol) ? o.sol.join('\n') : o.sol), '\n->', JSON.stringify([o.err, o.rate, o.ecart])) } } await q.close() }
    await Promise.all([work(), work(), work(), work()])
    console.log(`${keys.length} mini-projets, ${many} tirages chacun, ${bad} à revoir`)
  } finally { await b.close(); srv && srv.kill() }
})()
