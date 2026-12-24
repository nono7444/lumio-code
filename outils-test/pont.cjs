// Le pont iPhone ↔ ordinateur, avec le vrai serveur Lumio et un faux Jellyfin.
//   node outils-test/pont.cjs /chemin/vers/lumio/server/lumio/server.js [dossier des captures]
const { chromium } = require('playwright'), { spawn } = require('child_process'), http = require('http'), fs = require('fs'), os = require('os'), path = require('path'), crypto = require('crypto'), assert = require('assert/strict')
const [server, out = '/tmp/pont'] = process.argv.slice(2), root = path.join(__dirname, '..'), JF = 5311, LU = 5312, WEB = 5313
const wait = (ms) => new Promise((r) => setTimeout(r, ms)), ok = (t) => console.log('ok', t)
;(async () => {
  fs.mkdirSync(out, { recursive: true })
  const data = fs.mkdtempSync(path.join(os.tmpdir(), 'pont-'))
  const USER = { Id: 'a'.repeat(32), Name: 'Norman', Policy: { IsAdministrator: true } }
  const jf = http.createServer((q, r) => { let b = ''; q.on('data', (c) => (b += c)).on('end', () => {
    const j = (c, o) => { r.writeHead(c, { 'Content-Type': 'application/json' }); r.end(JSON.stringify(o)) }
    if (q.url === '/Users/AuthenticateByName') { const { Username: u, Pw } = JSON.parse(b); return Pw === 'bon' ? j(200, { AccessToken: 'jeton-' + u, User: USER }) : j(401, {}) }
    if (q.url === '/Users/Me') return /jeton-/.test(JSON.stringify(q.headers)) ? j(200, USER) : j(401, {})
    j(404, {}) }) }).listen(JF)
  const procs = [spawn('node', [server], { env: { PATH: process.env.PATH, PORT: LU, DATA_DIR: data, JELLYFIN_URL: `http://localhost:${JF}` }, stdio: 'ignore' }), spawn('node', ['node_modules/vite/bin/vite.js', '--mode', 'test', '--port', WEB, '--strictPort'], { cwd: root, stdio: 'ignore' })]
  let b
  try {
    for (const u of [`http://localhost:${LU}/health`, `http://localhost:${WEB}/`]) for (let i = 0; i < 80; i++) { try { await fetch(u); break } catch { await wait(400) } }
    const api = (p, o = {}) => fetch(`http://localhost:${LU}${p}`, { ...o, headers: { 'Content-Type': 'application/json', ...o.headers }, body: o.body && JSON.stringify(o.body) })
    assert.equal((await api('/api/code/state')).status, 401); ok('sans compte, rien ne sort')
    assert.equal((await api('/code/login', { method: 'POST', body: { username: 'n', password: 'faux' } })).status, 401); ok('mauvais mot de passe refusé')
    // Connecteur Lumio : la même connexion que celle de Claude
    const reg = await (await api('/oauth/register', { method: 'POST', body: { redirect_uris: ['https://claude.ai/cb'] } })).json(), ver = 'v'.repeat(50)
    const auth = await fetch(`http://localhost:${LU}/oauth/authorize`, { method: 'POST', redirect: 'manual', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ client_id: reg.client_id, redirect_uri: 'https://claude.ai/cb', response_type: 'code', code_challenge_method: 'S256', code_challenge: crypto.createHash('sha256').update(ver).digest('base64url'), username: 'n', password: 'bon' }) })
    const code = new URL(auth.headers.get('location')).searchParams.get('code')
    const { access_token } = await (await api('/oauth/token', { method: 'POST', body: { grant_type: 'authorization_code', code, code_verifier: ver, client_id: reg.client_id } })).json()
    const rpc = async (name, args) => { const j = await (await api('/mcp', { method: 'POST', headers: { Authorization: 'Bearer ' + access_token }, body: { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } } })).json(); if (j.error || j.result.isError) throw Error(JSON.stringify(j)); return JSON.parse(j.result.content[0].text) }

    b = await chromium.launch()
    const seed = (s) => { try { localStorage.getItem('lumio-code-1') || localStorage.setItem('lumio-code-1', JSON.stringify({ v: 11, ...s })) } catch { /* aperçu isolé */ } }
    const tel = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) AppleWebKit/605.1.15' }), mac = await b.newContext({ viewport: { width: 1360, height: 850 }, deviceScaleFactor: 2 })
    await tel.addInitScript(seed, { course: 'html', done: { 'html-1': 3 }, sparks: 60 })
    await mac.addInitScript(seed, { course: 'html', done: { 'html-1': 2, 'js-1': 3 }, sparks: 25 })
    await mac.exposeFunction('__outil', rpc)
    await mac.addInitScript(() => { window.claude = { use: async (n) => (n === 'mcp' ? { callTool: async (_s, t, a) => ({ payload: await window.__outil(t, a) }) } : null) } })
    const err = [], page = async (cx) => { const p = await cx.newPage(); p.on('pageerror', (e) => err.push(e.message)); await p.goto(`http://localhost:${WEB}/`); return p }
    const st = (p) => p.evaluate(() => JSON.parse(localStorage['lumio-code-1'])), focus = (p) => p.evaluate(() => dispatchEvent(new Event('focus')))
    const p1 = await page(tel), p2 = await page(mac)
    await p1.getByRole('button', { name: 'Profil' }).click(); await p1.screenshot({ path: out + '/1-iphone-profil.png' })
    await p1.getByRole('button', { name: 'Relier cet appareil' }).click()
    await p1.getByLabel('Adresse du serveur Lumio').fill('localhost:' + LU); await p1.getByLabel('Identifiant Jellyfin').fill('norman'); await p1.getByLabel('Mot de passe').fill('faux')
    await p1.getByRole('button', { name: 'Relier', exact: true }).click(); await p1.getByRole('alert').waitFor(); ok('l’appli dit pourquoi ça ne marche pas : ' + await p1.getByRole('alert').textContent())
    await p1.screenshot({ path: out + '/2-iphone-connexion.png' })
    await p1.getByLabel('Mot de passe').fill('bon'); await p1.getByRole('button', { name: 'Relier', exact: true }).click()
    await p1.getByText('Relié au compte Norman').waitFor(); await p1.screenshot({ path: out + '/3-iphone-relie.png' }); ok('iPhone relié')
    await p2.getByRole('button', { name: 'Profil' }).click(); await p2.getByRole('button', { name: 'Relier cet appareil' }).click(); await wait(500); await p2.screenshot({ path: out + '/4-mac-relier.png' })
    await p2.getByRole('button', { name: 'Relier', exact: true }).click(); await p2.getByText('Relié au compte Norman').waitFor()
    let a = await st(p2); assert.deepEqual([a.done, a.sparks], [{ 'html-1': 3, 'js-1': 3 }, 60]); ok('ordinateur relié, progressions réunies')
    await focus(p1); await wait(1200); a = await st(p1); assert.deepEqual(a.done, { 'html-1': 3, 'js-1': 3 }); ok('l’iPhone reçoit les leçons de l’ordinateur')

    // Une leçon commencée sur l'iPhone
    await p2.getByRole('button', { name: 'Apprendre' }).click(); await wait(2600)
    await p1.getByRole('button', { name: 'Apprendre' }).click(); await p1.locator('.cap.now').click(); await p1.waitForSelector('.lesson')
    const avance = async (p, n) => { for (let i = 0; i < n; i++) { const s = await p.evaluate(() => window.__step)
      if (s.t === 'choice') await p.locator('.opts button').nth(s.a).click(); else if (s.t === 'bug') await p.locator('.bugs button').nth(s.line - 1).click(); else if (s.t === 'type') await p.locator('.typed').fill(s.ans)
      else if (s.t === 'fill') { const pris = []; for (const x of s.a) { const k = s.bank.findIndex((y, j) => y === x && !pris.includes(j)); pris.push(k); await p.locator('.bank button').nth(k).click() } }
      else if (s.t === 'order') for (const l of s.lines) await p.locator('.bag button:not(:disabled)').filter({ has: p.locator('code', { hasText: l.trim() }) }).first().click()
      else if (s.t !== 'info') return i
      const f = p.locator('.foot .cap').last(); await f.click(); if (s.t !== 'info') { await p.waitForSelector('.fok'); await f.click() } await wait(250) } return n }
    await avance(p1, 4); const etape = (p) => p.locator('.prog').getAttribute('aria-valuenow'), q = (p) => p.locator('.lesson h1').first().textContent()
    await wait(3200); await p1.screenshot({ path: out + '/5-iphone-en-cours.png' })
    await focus(p2); await p2.waitForSelector('.lesson'); await p2.waitForTimeout(400)
    assert.equal(await etape(p2), await etape(p1)); assert.equal(await q(p2), await q(p1)); await p2.screenshot({ path: out + '/6-mac-meme-endroit.png' }); ok(`l’ordinateur s’ouvre à la même étape (${+(await etape(p2)) + 1})`)
    // On avance sur l'ordinateur, l'iPhone est resté sur l'ancienne étape
    const fait = await avance(p2, 2); await wait(3000); await focus(p1); await wait(1500)
    assert.ok(fait > 0); assert.equal(await etape(p1), await etape(p2)); await p1.screenshot({ path: out + '/7-iphone-suit.png' }); ok(`l’iPhone suit à son tour (étape ${+(await etape(p1)) + 1})`)
    // iPhone fermé puis rouvert
    await p1.close(); await avance(p2, 1); await wait(3000); const p3 = await page(tel); await p3.waitForSelector('.lesson'); assert.equal(await etape(p3), await etape(p2)); ok('appli rouverte : directement au même endroit')
    // Sans connexion : on continue, tout part au retour
    await tel.setOffline(true); await p3.getByLabel('Mettre en pause').click(); await p3.locator('.sheet .cap').first().waitFor(); await p3.screenshot({ path: out + '/8-pause.png' })
    await p3.evaluate(async () => (await import('/src/store.js')).win(() => ({}), 7)); await wait(2600); const seul = (await st(p3)).sparks
    await p2.evaluate(async () => (await import('/src/store.js')).win(() => ({}), 5)); await wait(2600)
    await tel.setOffline(false); await focus(p3); await wait(2500); await focus(p2); await wait(1500)
    const [x, y] = [await st(p3), await st(p2)]; assert.equal(x.sparks, seul + 5); assert.equal(y.sparks, x.sparks); ok('hors connexion : rien de perdu des deux côtés')
    // Le code écrit dans les exercices n'est pas abîmé par le nettoyage des clés
    const cle = 'fetch(url, { headers: { "X-Emby-Token": "0123456789abcdef0123456789abcdef" } }) // api_key=abc'
    await p3.evaluate(async (c) => (await import('/src/store.js')).set((s) => ({ studio: { ...s.studio, js: c } })), cle); await wait(3000); await focus(p2); await wait(1500); assert.equal((await st(p2)).studio.js, cle); ok('le code écrit arrive intact')
    const file = JSON.parse(fs.readFileSync(path.join(data, 'lumio-code', USER.Id + '.json'))); assert.ok(!JSON.stringify(file).includes('jeton-')); ok('le jeton n’est pas dans la progression')
    assert.deepEqual(err, []); console.log('tout est bon')
  } catch (e) { console.log('à revoir :', e.stack); process.exitCode = 1; if (b) for (const [i, c] of b.contexts().entries()) for (const p of c.pages()) await p.screenshot({ path: `${out}/raté-${i}.png` }).catch(() => {}) } finally { await b?.close(); procs.forEach((p) => p.kill()); jf.close(); fs.rmSync(data, { recursive: true, force: true }) }
})()
