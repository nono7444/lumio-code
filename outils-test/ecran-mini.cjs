// Ouvre un mini-projet par langage dans l'appli, comme Norman : page vide, code faux, puis la solution.
//   node outils-test/ecran-mini.cjs [tel|mac] [leçons] [dossier des captures]
const { chromium } = require('playwright'), { spawn } = require('child_process'), path = require('path')
const root = path.join(__dirname, '..'), [taille = 'tel', what = 'html-3e,js-4,js-8,ts-2,py-3,term-2,node-3,data-1,api-2,react-2,app-2,app-6', out = '/tmp/ecran-mini'] = process.argv.slice(2), PORT = 5210
;(async () => {
  require('fs').mkdirSync(out, { recursive: true })
  const srv = !(await fetch(`http://localhost:${PORT}/`).catch(() => null)) && spawn('node', ['node_modules/vite/bin/vite.js', '--mode', 'test', '--port', PORT, '--strictPort'], { cwd: root, stdio: 'ignore' })
  for (let i = 0; i < 60; i++) { try { await fetch(`http://localhost:${PORT}/`); break } catch { await new Promise((r) => setTimeout(r, 500)) } }
  const b = await chromium.launch(), cx = await b.newContext(taille === 'mac' ? { viewport: { width: 1360, height: 850 }, deviceScaleFactor: 2 } : { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true })
  let bad = 0
  for (const id of what.split(',')) { const p = await cx.newPage(), nom = id.replace('/', '-'), err = []; p.on('pageerror', (e) => err.push(e.message))
    try {
      await p.goto(`http://localhost:${PORT}/`); await p.waitForSelector('.board')
      const at = await p.evaluate(async (id) => { const { courses } = await import('/src/content/index.js'); const { chapterKey } = await import('/src/content/mini.js'); for (const c of courses) { const done = {}; for (const [k, h] of c.chapters.entries()) for (const [i, l] of h.lessons.entries()) { done[l.id] = 3; if (l.id === id || (chapterKey(c, k) === id && i === h.lessons.length - 1)) { const v = (await import('/src/store.js')).get().v; localStorage.setItem('lumio-code-1', JSON.stringify({ v, course: c.id, done, sparks: 0 })); return { titre: h.title, i } } } } }, id)
      await p.goto('about:blank'); await p.goto(`http://localhost:${PORT}/`); await p.waitForSelector('.board')
      // Chapitre fini : l'appli montre le suivant, il faut rouvrir celui-ci.
      const t = p.locator('.rest li button', { hasText: at.titre }).first(); if (await t.count()) await t.click()
      if (id.includes('/')) await p.locator('.bar-key').click()
      else { await p.locator('.cap.big').nth(at.i).click(); await p.getByRole('button', { name: 'Un mini-projet à coder' }).click() }
      await p.waitForSelector('.mini'); await p.waitForTimeout(1500)
      const job = await p.evaluate(async (k) => { const m = await import('/src/content/mini.js'), s = JSON.parse(localStorage['lumio-code-1']); return (({ lang, sol, depart }) => ({ lang, sol, depart }))(m.mini(k, s.minis[k].n)) }, id)
      await p.screenshot({ path: `${out}/${taille}-${nom}-1.png` })
      const check = p.locator('.foot .cap').last(); if (!(await check.isDisabled())) throw Error('on peut vérifier une page vide')
      const ecrit = async (code) => { if (job.lang === 'term') for (const c of code) { await p.locator('#xcmd').fill(c); await p.keyboard.press('Enter'); await p.waitForTimeout(250) } else await p.locator('textarea').fill(code) }
      await ecrit(job.lang === 'term' ? ['ls'] : (job.depart || '') + (job.lang === 'html' || job.lang === 'page' ? '<p>Non' : 'non ('))
      await check.click(); await p.waitForSelector('.fno', { timeout: 20000 }); await p.screenshot({ path: `${out}/${taille}-${nom}-2.png` })
      const large = await p.evaluate(() => { const l = document.querySelector('.lbody'); return Math.max(document.documentElement.scrollWidth - innerWidth, l.scrollWidth - l.clientWidth) }); if (large > 0) throw Error(`ça déborde de ${large}`)
      if (job.lang === 'term') { await p.getByRole('button', { name: 'Recommencer le terminal' }).click(); await p.waitForTimeout(300) }
      await ecrit(job.sol); await p.waitForTimeout(job.lang === 'react' ? 1800 : 300); await check.click(); await p.waitForSelector('.fok', { timeout: 20000 }); await p.locator('.work').evaluate((e) => e.scrollIntoView()); await p.waitForTimeout(300); await p.screenshot({ path: `${out}/${taille}-${nom}-3.png` })
      if (err.length) throw Error(err.join(' / ')); console.log(id, job.lang, 'ok')
    } catch (e) { bad++; console.log(id, 'à revoir :', String(e.message).slice(0, 300), err.join(' / ').slice(0, 300)); await p.screenshot({ path: `${out}/${taille}-${nom}-raté.png` }).catch(() => {}) }
    await p.close() }
  console.log(bad ? `${bad} à revoir` : 'tout est bon'); await b.close(); srv && srv.kill()
})()
