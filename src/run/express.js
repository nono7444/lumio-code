// Mini Express : la partie d'Express 5 utilisée dans les leçons, sans vrai réseau.
export function makeExpress(fichiers = {}) {
  const comp = (path, end) => { const keys = []; const re = new RegExp('^' + (path === '/' ? '' : path.replace(/[.]/g, '\\.').replace(/:(\w+)/g, (_, k) => { keys.push(k); return '([^/]+)' })) + (end ? '/?$' : '(?=/|$)')); return { re, keys } }
  const Router = () => {
    const stack = []
    const run = async (req, res, done) => {
      let i = 0
      const next = async (err) => {
        const l = stack[i++]
        if (!l) return done(err)
        const m = l.re.exec(req.path)
        if (!m || (l.method && l.method !== req.method)) return next(err)
        if (!!err !== (l.fn.length === 4 && !l.fn.stack)) return next(err)
        const before = { path: req.path, params: req.params }
        l.keys.forEach((k, n) => { req.params = { ...req.params, [k]: decodeURIComponent(m[n + 1]) } })
        const back = (e) => { Object.assign(req, before); return next(e) }
        try {
          if (l.fn.stack) { req.path = req.path.slice(m[0].length) || '/'; await l.fn.run(req, res, back) }
          else if (err) await l.fn(err, req, res, back)
          else { if (!l.method) { const p = req.path; req.path = p.slice(m[0].length) || '/'; const r = l.fn(req, res, (e) => { req.path = p; return back(e) }); await r } else await l.fn(req, res, back) }
        } catch (e) { await next(e) }
      }
      await next()
    }
    const r = (req, res, next) => run(req, res, next)
    r.stack = stack; r.run = run
    r.use = (p, ...f) => { if (typeof p === 'function') { f.unshift(p); p = '/' } f.flat().forEach((fn) => { if (typeof fn !== 'function') throw new TypeError('argument handler must be a function'); stack.push({ ...comp(p, false), fn }) }); return r }
    for (const m of ['get', 'post', 'put', 'patch', 'delete']) r[m] = (p, ...f) => { f.flat().forEach((fn) => stack.push({ ...comp(p, true), method: m.toUpperCase(), fn })); return r }
    return r
  }
  let last
  const express = () => {
    const app = Router()
    app.listen = (port, cb) => { last = app; setTimeout(() => cb?.(), 0); return { close() {} } }
    app.set = app.disable = () => app
    last = app
    return app
  }
  express.Router = Router
  express.json = () => (req, res, next) => { const c = req.headers['content-type'] || ''; if (/json/.test(c) && req.raw) { try { req.body = JSON.parse(req.raw) } catch (e) { e.status = 400; return next(e) } } return next() }
  // Les fichiers du dossier donné partent tels quels ; / veut dire index.html.
  express.static = (d) => (req, res, next) => { const n = (d.replace(/^\.\//, '') + (req.path === '/' ? '/index.html' : req.path)).replace(/^\//, ''); return req.method === 'GET' && n in fichiers ? res.set('Content-Type', { html: 'text/html', css: 'text/css', js: 'text/javascript' }[n.split('.').pop()] || 'text/plain').send(fichiers[n]) : next() }
  const request = (method, url, { headers = {}, body, app: cible = last, files } = {}) => new Promise((resolve, reject) => {
    if (!cible) return reject(new Error('Aucune application Express'))
    const u = new URL(url, 'http://x'), H = Object.fromEntries(Object.entries(headers).map(([k, v]) => [k.toLowerCase(), v]))
    if (body !== undefined) H['content-type'] ||= 'application/json'
    const req = { method, url, originalUrl: url, path: u.pathname, query: Object.fromEntries(u.searchParams), params: {}, headers: H, raw: body === undefined ? '' : JSON.stringify(body), body: undefined, get: (k) => H[k.toLowerCase()], ip: '127.0.0.1', files, on: () => {} }
    const out = { status: 200, headers: {} }
    let sent = false, flux = ''
    const end = (b) => { if (sent) throw new Error('Cannot set headers after they are sent to the client'); sent = true; resolve({ ...out, body: flux ? flux + (b ?? '') : b }) }
    const res = { locals: {}, status(s) { out.status = s; return res }, set(k, v) { out.headers[k.toLowerCase()] = v; return res }, get(k) { return out.headers[k.toLowerCase()] }, json(b) { end(b === undefined ? undefined : JSON.parse(JSON.stringify(b))); return res }, send(b) { end(b); return res }, end(b) { end(b); return res }, sendStatus(s) { out.status = s; end(String(s)); return res }, write(x) { flux += x; if (!sent) { sent = true; setTimeout(() => resolve({ ...out, body: flux }), 120) } return true }, cookie(n, v, o = {}) { (out.headers['set-cookie'] ||= []).push(`${n}=${v}${o.httpOnly ? '; HttpOnly' : ''}${o.secure ? '; Secure' : ''}${o.sameSite ? '; SameSite=' + o.sameSite : ''}${o.maxAge ? '; Max-Age=' + o.maxAge / 1000 : ''}`); return res }, clearCookie(n) { (out.headers['set-cookie'] ||= []).push(`${n}=; Max-Age=0`); return res }, get headersSent() { return sent } }
    res.setHeader = res.set
    cible.run(req, res, (e) => { if (sent) return; out.status = e ? e.status || 500 : 404; end(e ? 'Internal Server Error' : `Cannot ${method} ${u.pathname}`) }).catch(reject)
    setTimeout(() => { if (!sent) { out.status = 0; end('Aucune réponse : il manque res.json ou next') } }, 600)
  })
  // Les paquets qui vont avec Express, en plus petit.
  const cors = (o = {}) => (req, res, next) => { const ok = o.origin ?? '*', de = req.headers.origin; if (ok === '*' || [].concat(ok).includes(de)) res.set('Access-Control-Allow-Origin', ok === '*' ? '*' : de); return req.method === 'OPTIONS' ? res.sendStatus(204) : next() }
  const helmet = () => (req, res, next) => { res.set('X-Content-Type-Options', 'nosniff').set('X-Frame-Options', 'SAMEORIGIN').set('Strict-Transport-Security', 'max-age=31536000'); return next() }
  const cookieParser = () => (req, res, next) => { req.cookies = Object.fromEntries((req.headers.cookie || '').split(/;\s*/).filter(Boolean).map((x) => x.split('='))); return next() }
  const multer = (o = {}) => ({ single: (n) => (req, res, next) => { const f = req.files?.[n]; if (f && o.limits?.fileSize && f.size > o.limits.fileSize) return next(Object.assign(new Error('File too large'), { code: 'LIMIT_FILE_SIZE', status: 413 })); req.file = f; req.body ||= {}; return next() } })
  multer.memoryStorage = () => ({})
  const supertest = (app) => Object.fromEntries(['get', 'post', 'put', 'patch', 'delete'].map((m) => [m, (url) => {
    const o = { headers: {}, app }, q = { send: (b) => { o.body = b; return q }, set: (k, v) => { o.headers[k] = v; return q }, attach: (n, contenu, nom) => { const originalname = nom?.filename ?? nom ?? 'fichier'; o.files = { ...o.files, [n]: { originalname, buffer: contenu, size: contenu.length, mimetype: { png: 'image/png', jpg: 'image/jpeg', txt: 'text/plain', pdf: 'application/pdf' }[originalname.split('.').pop()] || 'application/octet-stream' } }; return q }, then: (f, g) => request(m.toUpperCase(), url, o).then((r) => ({ ...r, text: typeof r.body === 'string' ? r.body : JSON.stringify(r.body) })).then(f, g) }
    return q
  }]))
  // Une prise directe entre des clients et un serveur (paquet ws).
  let prise
  const Ecoute = () => { const l = {}; return { on: (n, f) => { (l[n] ||= []).push(f) }, dire: (n, ...a) => (l[n] || []).forEach((f) => f(...a)) } }
  class WebSocketServer { constructor() { const e = Ecoute(); this.clients = new Set(); this.on = e.on; this.dire = e.dire; prise = this } }
  const WebSocket = class extends EventTarget {
    constructor(url) { super(); this.readyState = 0; if (/^ws:\/\/jellyfin:8096\/socket\?/.test(url)) return this.jellyfin(url); setTimeout(() => { if (!prise) return this.dispatchEvent(new Event('error')); const e = Ecoute(), s = this.s = { readyState: 1, on: e.on, dire: e.dire, send: (x) => setTimeout(() => this.dispatchEvent(Object.assign(new Event('message'), { data: String(x) })), 1), close: () => this.close() }; prise.clients.add(s); this.readyState = 1; prise.dire('connection', s); this.dispatchEvent(new Event('open')) }, 1) }
    // Le direct de Jellyfin : mêmes messages que le vrai, avec un salon qui regarde Sintel.
    jellyfin(url) {
      const dit = (MessageType, Data) => setTimeout(() => this.dispatchEvent(Object.assign(new Event('message'), { data: JSON.stringify({ MessageType, Data, MessageId: 'm1' }) })), 1)
      if (!new URL(url).searchParams.get('ApiKey')) return setTimeout(() => this.dispatchEvent(new Event('error')), 1)
      this.s = { dire: (_, m) => { let x = {}; try { x = JSON.parse(m) } catch { /* pas du JSON */ } if (x.MessageType === 'KeepAlive') dit('KeepAlive'); if (x.MessageType === 'SessionsStart') { dit('Sessions', [{ DeviceName: 'TV du salon', NowPlayingItem: { Name: 'Sintel' } }, { DeviceName: 'Firefox' }]) } } }
      setTimeout(() => { this.readyState = 1; this.dispatchEvent(new Event('open')); dit('ForceKeepAlive', 60) }, 1)
    }
    send(x) { this.s.dire('message', { toString: () => String(x) }) }
    close() { this.readyState = 3; if (this.s?.on) { this.s.readyState = 3; prise.clients.delete(this.s); this.s.dire('close') } this.dispatchEvent(new Event('close')) }
  }
  return { express, request, cors, helmet, cookieParser, multer, supertest, WebSocketServer, WebSocket }
}
