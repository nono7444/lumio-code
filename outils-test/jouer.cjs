// Joue des leçons entières comme une personne, dans l'appli.   node outils-test/jouer.cjs html [dossier de captures ou -] [1/2, pour partager le travail]
const { chromium } = require('playwright'), { spawn } = require('child_process'), path = require('path')
const root = path.join(__dirname, '..'), [course = 'html', shots, part = '1/1'] = process.argv.slice(2), [k, of] = part.split('/').map(Number), PORT = 5200
;(async () => {
  // Un serveur déjà lancé sur ce port sert à tous : pratique pour partager le travail.
  const srv = !(await fetch(`http://localhost:${PORT}/`).catch(() => null)) && spawn('node', ['node_modules/vite/bin/vite.js', '--mode', 'test', '--port', PORT, '--strictPort'], { cwd: root, stdio: 'ignore' })
  for (let i = 0; i < 60; i++) { try { await fetch(`http://localhost:${PORT}/`); break } catch { await new Promise((r) => setTimeout(r, 500)) } }
  const b = await chromium.launch(), bad = []
  try {
    const first = await b.newPage(); await first.goto(`http://localhost:${PORT}/`); await first.waitForSelector('.board')
    const ids = await first.evaluate(async (c) => { const I = await import('/src/content/index.js'); return I.lessonsOf(I.byId(c)).map((l) => [l.id, l.title]) }, course)
    // Une seule bonne façon de remplir les trous écrits à la main.
    bad.push(...await first.evaluate(async ([c, own]) => {
      const I = await import('/src/content/index.js'), H = await import('/src/content/html/outils.js'), { run } = await import('/src/run/index.js'), out = []
      if (!own) return out
      // Serveur : on pose vraiment les questions montrées dans l'explication.
      if (c === 'node' || c === 'api') {
        const O = await import('/src/content/node/outils.js')
        const go = async (s, code) => {
          const say = (m, o) => '__t.push(' + JSON.stringify(m + (o?.body ? ' ' + JSON.stringify(o.body) : '') + (o?.files ? ' [' + Object.values(o.files).map((x) => x.originalname).join(', ') + ']' : '') + (o?.headers ? ' (' + Object.entries(o.headers).map((x) => x.join(': ')).join(', ') + ')' : '')) + `); { const r = await __req("${m.split(' ')[0]}", "${m.split(' ')[1]}", ${JSON.stringify(o || {})}); __t.push([r.status === 200 ? '' : r.status, r.body === undefined || r.status === 204 ? '' : JSON.stringify(r.body)].filter(Boolean).join(' ')) }`
          const r = await run('js', O.APP + code + O.FIN, { tests: [{ js: `await (async () => { const __t = []; ${s.demandes.map((d) => say(...d)).join('; ')}; console.log('@@' + __t.join('\\n')); return true })()` }], fichiers: s.fichiers })
          return r.lines.map((x) => x.text).join('\n').split('@@')[1] ?? JSON.stringify(r)
        }
        for (const l of I.lessonsOf(I.byId(c))) for (const [n, s] of l.steps.entries()) if (s.demandes?.length) for (const [code, want] of [s.avant, [s.code, s.out]].filter(Boolean)) { const got = await go(s, code); if (got !== want) out.push([l.id, n, 'le serveur répond', got, 'au lieu de', want]) }
      }
      // Terminal : les commandes d'une explication donnent-elles bien ce qui est montré ?
      if (['sh', 'sql', 'py'].includes(I.byId(c).lang)) {
        const T = await import('/src/run/term.js')
        const go = async (sur, code) => { let v = await T.openTerm(sur); for (const l of code.split('\n')) v = await T.typeTerm(v, l); return v.lines.filter((x) => x.kind !== 'cmd').map((x) => x.text).join('\n') }
        for (const l of I.lessonsOf(I.byId(c))) for (const [n, s] of l.steps.entries()) if (s.t === 'info' && s.out && s.fichiers && I.byId(c).lang === 'sh') { const r = await run('sh', s.code, { fichiers: s.fichiers }), got = r.lines.map((x) => x.text).join('\n'); if (got !== s.out) out.push([l.id, n, 'on obtient', got]) } else if (s.sur) for (const [code, want] of [s.avant, [s.code, s.out]].filter((x) => x && x[1] !== undefined)) { const got = await go(s.sur, code); if (got !== want) out.push([l.id, n, 'on obtient', got, 'au lieu de', want]) }
      }
      if (['js', 'ts', 'py', 'sql'].includes(I.byId(c).lang)) {
        const go = async (code, fichiers) => { const r = await run(I.byId(c).lang, code, { fichiers }); return r.error ? null : r.lines.filter((x) => x.kind === 'out' || (I.byId(c).id === 'node' && x.kind === 'err')).map((x) => x.text.trimEnd()).join('\n') }
        for (const l of I.lessonsOf(I.byId(c))) for (const [n, s] of l.steps.entries()) {
          if ((s.lang && s.lang !== I.byId(c).lang) || s.demandes?.length) continue
          if (I.byId(c).lang === 'sql' && s.t === 'info') { const got = await go(s.code, s.fichiers); if (/^Refusé/.test(s.out) ? got !== null : got !== s.out) out.push([l.id, n, 'on obtient', got]) }
          if (I.byId(c).lang !== 'sql' && s.t === 'info' && s.out && !s.libre) { const got = await go(s.code, s.fichiers); if (got !== s.out) out.push([l.id, n, 'on obtient', got]) }
          if (Array.isArray(s.avant)) { const got = await go(s.avant[0], s.fichiers); if (/^Refusé/.test(s.avant[1]) ? got !== null : got?.trim() !== s.avant[1]) out.push([l.id, n, 'avant : on obtient', got]) }
          if (s.t === 'bug') { const got = await go(s.code, s.fichiers), want = s.was; if (!want && got && !/affiche|obtien/.test(s.q)) out.push([l.id, n, 'ligne fausse : le code marche et affiche', got, s.q]) }
          if (s.t === 'order' && s.src && (await go(s.lines.join('\n'), s.fichiers)) !== s.src.tests[0].out) out.push([l.id, n, 'ordre : autre affichage'])
          if (s.t !== 'fill') continue
          const fill = (a) => a.reduce((x, w) => x.replace('___', () => w), s.code), good = await go(fill(s.a), s.fichiers)
          if (!good) continue
          for (const x of new Set(s.bank)) for (const y of s.a.length > 1 ? new Set(s.bank) : [null]) { const a = y === null ? [x] : [x, y]; if (a.join() !== s.a.join() && (await go(fill(a), s.fichiers)) === good) out.push([l.id, n, 'autre réponse possible', a]) }
        }
      }
      if (c !== 'html') return out
      for (const l of I.lessonsOf(I.byId(c))) for (const [n, s] of l.steps.entries()) {
        if (s.t !== 'fill') continue
        const fill = (a) => a.reduce((x, w) => x.replace('___', () => w), s.code), raw = fill(s.a), m = raw.match(/^<style>\n([\s\S]*?)\n<\/style>\n([\s\S]*)$/)
        const tests = H.W('', [], m ? ['', ''] : '', m ? [m[1], m[2]] : raw, '').tests, good = await run('html', raw, { tests })
        if (!good.ok) out.push([l.id, n, 'le trou rempli échoue', good.tests, tests.map((t) => t.say)])
        for (const x of new Set(s.bank)) for (const y of s.a.length > 1 ? new Set(s.bank) : [null]) { const a = y === null ? [x] : [x, y]; if (a.join() !== s.a.join() && (await run('html', fill(a), { tests })).ok) out.push([l.id, n, 'autre réponse possible', a]) }
      }
      return out
    }, [course, k === 1]))
    await first.close()
    const todo = ids.map((x, i) => [...x, i]).filter((x) => x[2] % of === k - 1), work = async () => { while (todo.length) {
      const [id, title, i] = todo.shift(), p = await b.newPage({ viewport: { width: 390, height: 844 } })
      p.on('pageerror', (e) => bad.push([id, 'erreur', e.message]))
      await p.addInitScript((s) => { if (top === window && !localStorage['lumio-code-1']) localStorage['lumio-code-1'] = JSON.stringify(s) }, { v: 2, open: {}, course, sound: false, done: Object.fromEntries(ids.slice(0, i).map(([x]) => [x, 3])) })
      await p.goto(`http://localhost:${PORT}/`); await p.locator('.cap.now, .now').first().click()
      let n = 0
      try {
        for (; n < 60; n++) {
          await p.waitForTimeout(30)
          if (await p.locator('.lesson.end').count()) break
          const s = await p.evaluate(() => { const s = window.__step; return { t: s.t, a: s.a, ref: s.ref, line: s.line, ans: s.ans, sol: s.sol, bank: s.bank, lines: s.lines, pairs: s.pairs, opts: s.opts } })
          if (s.t === 'choice') await p.locator('.opts button').nth(s.a).click()
          if (s.t === 'type') await p.locator('.typed').fill(s.ans)
          if (s.t === 'bug') await p.locator('.bugs button').nth(s.line - 1).click()
          if (s.t === 'fill') for (const w of s.a) await p.evaluate((w) => [...document.querySelectorAll('.bank button')].find((b) => !b.disabled && b.textContent === w).click(), w)
          if (s.t === 'order') for (const l of s.lines) await p.evaluate((l) => [...document.querySelectorAll('.bag button')].find((b) => !b.disabled && b.textContent === l).click(), l)
          if (s.t === 'match') for (const [x, y] of s.pairs) await p.evaluate(async ([x, y]) => { const [l, r] = document.querySelectorAll('.match > div'); [...l.children].find((b) => b.textContent === x).click(); await new Promise((r) => setTimeout(r, 20)); [...r.children].find((b) => b.textContent === y && !b.disabled).click() }, [x, y])
          if (s.t === 'term') for (const c of s.sol) { await p.locator('.lbody input').fill(c); await p.keyboard.press('Enter'); await p.waitForTimeout(80) }
          if (s.t === 'code') await p.locator('textarea').first().fill(s.sol)
          if (shots && shots !== '-') { await p.waitForTimeout(400); await p.screenshot({ path: `${shots}/${id}-${String(n).padStart(2, '0')}.png` }) }
          const wide = await p.evaluate(() => document.querySelector('.lbody').scrollWidth - document.querySelector('.lbody').clientWidth); if (wide > 1) bad.push([id, s.ref, 'déborde de', wide])
          await p.locator('.foot .cap').last().click()
          if (s.t !== 'info') { await p.locator('.foot.fok, .foot.fno').waitFor({ timeout: 5000 }); if (await p.locator('.foot.fno').count()) { bad.push([id, s.ref, 'refusé', await p.locator('.fb p').textContent()]); break } await p.locator('.foot .cap').last().click() }
        }
        if (n >= 60) bad.push([id, 'pas finie'])
      } catch (e) { bad.push([id, n, e.message.split('\n')[0]]) }
      console.log(id.padEnd(9), n, 'étapes', title); await p.close()
    } }
    await Promise.all([work(), work(), work(), work()])
    console.log(bad.length, 'à revoir'); bad.forEach((x) => console.log(JSON.stringify(x)))
    process.exitCode = bad.length ? 1 : 0
  } finally { await b.close(); srv && srv.kill() }
})()
