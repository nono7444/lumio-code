// Mini Express : la partie d'Express 5 utilisée dans les leçons, sans vrai réseau.
export function makeExpress() {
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
  express.static = () => (req, res, next) => next()
  const request = (method, url, { headers = {}, body } = {}) => new Promise((resolve, reject) => {
    if (!last) return reject(new Error('Aucune application Express'))
    const u = new URL(url, 'http://x'), H = Object.fromEntries(Object.entries(headers).map(([k, v]) => [k.toLowerCase(), v]))
    if (body !== undefined) H['content-type'] ||= 'application/json'
    const req = { method, url, originalUrl: url, path: u.pathname, query: Object.fromEntries(u.searchParams), params: {}, headers: H, raw: body === undefined ? '' : JSON.stringify(body), body: undefined, get: (k) => H[k.toLowerCase()], ip: '127.0.0.1' }
    const out = { status: 200, headers: {} }
    let sent = false
    const end = (b) => { if (sent) throw new Error('Cannot set headers after they are sent to the client'); sent = true; resolve({ ...out, body: b }) }
    const res = { locals: {}, status(s) { out.status = s; return res }, set(k, v) { out.headers[k.toLowerCase()] = v; return res }, json(b) { end(b === undefined ? undefined : JSON.parse(JSON.stringify(b))); return res }, send(b) { end(b); return res }, end(b) { end(b); return res }, sendStatus(s) { out.status = s; end(String(s)); return res }, get headersSent() { return sent } }
    res.setHeader = res.set
    last.run(req, res, (e) => { if (sent) return; out.status = e ? e.status || 500 : 404; end(e ? 'Internal Server Error' : `Cannot ${method} ${u.pathname}`) }).catch(reject)
    setTimeout(() => { if (!sent) { out.status = 0; end('Aucune réponse : il manque res.json ou next') } }, 600)
  })
  return { express, request }
}
