// Le pont entre les appareils : la progression est gardée sur le serveur Lumio, avec le compte Jellyfin.
// iPhone : l'appli parle au serveur. Page claude.ai (ordinateur) : elle passe par le connecteur Lumio de Claude.
import { useSyncExternalStore } from 'react'
import { get, adopt, listen, blank, keep, recall } from './store.js'
import { migrate, VERSION } from './content/migrer.js'
import { merge, diff } from './fusion.js'

const LINK = 'lumio-code-lien', BASE = 'lumio-code-commun', BEFORE = 'lumio-code-avant'
const IOS = import.meta.env.MODE === 'ios'
const read = (k) => { try { return JSON.parse(localStorage.getItem(k)) } catch { return null } }
const write = (k, v) => { try { v ? localStorage.setItem(k, JSON.stringify(v)) : localStorage.removeItem(k) } catch { /* stockage plein ou absent */ } }

// — Ce que l'écran montre —
let view = { state: 'off', name: '', at: 0, msg: '' }
const subs = new Set(), show = (p) => { view = { ...view, ...p }; subs.forEach((f) => f()) }
export const useSync = () => useSyncExternalStore((f) => (subs.add(f), () => subs.delete(f)), () => view)
let link = null, base = null, mcp = null
export const linked = () => !!link
export const viaClaude = () => !!globalThis.claude?.use
let arrive = () => {}
export const onArrive = (f) => { arrive = f }

// — Parler au serveur —
class Refus extends Error { constructor(kind, msg) { super(msg); this.kind = kind } }
const DEVICE = () => (IOS || /iPhone/.test(navigator.userAgent) ? 'iPhone' : /Mac/.test(navigator.platform) ? 'Mac' : 'ordinateur')
async function http(path, { method = 'GET', body, token, url = link.url } = {}) {
  let r
  try { r = await fetch(url + path, { method, headers: { ...(token ? { 'X-Jellyfin-Token': token } : {}), ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body && JSON.stringify(body), signal: AbortSignal.timeout(20e3) }) } catch { throw new Refus('offline', 'Le serveur Lumio ne répond pas.') }
  const j = await r.json().catch(() => null)
  if (r.ok || r.status === 409) { if (!j) throw new Refus('offline', 'Cette adresse n’est pas celle d’un serveur Lumio.'); return j }
  if (r.status === 404) throw new Refus('offline', 'Ce serveur ne connaît pas encore Lumio Code. Il faut le mettre à jour.')
  throw new Refus(r.status === 401 ? 'expired' : 'offline', j?.error || 'Le serveur Lumio ne répond pas.')
}
async function tool(name, input) {
  mcp ||= await globalThis.claude.use('mcp').catch(() => null)
  if (!mcp) throw new Refus('refused', 'Claude ne donne pas accès à tes connecteurs ici.')
  try {
    const r = await mcp.callTool('Lumio', name, input, { cache: false }), v = r.payload
    if (!v || typeof v !== 'object') throw new Refus('offline', 'Réponse illisible du serveur Lumio.')
    return v
  } catch (e) {
    if (e instanceof Refus) throw e
    const c = e?.code
    if (['approval_required', 'consent_required', 'not_in_manifest', 'cancelled', 'not_granted'].includes(c)) throw new Refus('refused', 'Claude attend ton accord pour utiliser le connecteur Lumio.')
    if (c === 'blocked_by_policy') throw new Refus('refused', 'Le connecteur Lumio n’a pas encore cet outil, ou il est coupé dans les réglages de Claude.')
    if (['needs_reauth', 'server_not_connected', 'server_not_found', 'selection_required'].includes(c)) throw new Refus('expired', 'Reconnecte Lumio dans les réglages de Claude, rubrique Connecteurs.')
    throw new Refus('offline', 'Le serveur Lumio ne répond pas.')
  }
}
const pull = (rev) => (link.via === 'claude' ? tool('lumio_code_get', rev ? { rev } : {}) : http('/api/code/state' + (rev ? `?rev=${rev}` : ''), { token: link.token }))
const push = (rev, patch) => { const body = { rev, patch, device: DEVICE() }; return link.via === 'claude' ? tool('lumio_code_save', body) : http('/api/code/state', { method: 'PUT', body, token: link.token }) }

// — Réunir, puis envoyer ce qui a changé —
const setBase = (rev, state) => { base = { rev, state }; write(BASE, base) }
const fit = (s) => ((s.v || 1) < VERSION ? migrate({ ...blank(), ...s }) : s)
function absorb(r) {
  if (!r.state) return setBase(r.rev, {})
  if (r.state.v > VERSION) throw new Refus('old', 'Ton autre appareil a une version plus récente de Lumio Code. Mets celle-ci à jour.')
  const first = !base?.rev, before = get()
  if (first) write(BEFORE, before)
  const next = merge(first ? blank() : fit(base.state), before, { ...blank(), ...fit(r.state) }, first)
  setBase(r.rev, r.state)
  adopt(next)
  arrive({ before, next, first, device: r.device })
}
let turn = null, again = false, wantPull = false
export function sync(withPull = true) {
  if (!link) return Promise.resolve()
  wantPull ||= withPull
  if (turn) { again = true; return turn }
  turn = (async () => {
    try {
      do {
        again = false
        const ask = wantPull || !base
        wantPull = false
        if (ask) { const r = await pull(base?.rev); if (r.name) link.name = r.name; if (!r.same) absorb(r) }
        for (let i = 0; i < 5; i++) {
          const sent = get(), patch = diff(base.state, sent)
          if (!Object.keys(patch).length) break
          const r = await push(base.rev, patch)
          if (r.conflict) absorb(r)
          else setBase(r.rev, { ...base.state, ...patch })
        }
      } while (again && link)
      if (link) show({ state: 'ok', name: link.name || '', at: Date.now(), msg: '' })
    } catch (e) { if (link) show({ state: e.kind || 'offline', msg: e.kind ? e.message : 'Le serveur Lumio ne répond pas.' }); if (!e.kind) console.error(e) } finally { turn = null }
  })()
  return turn
}

// — Relier et délier —
const setLink = (v) => { link = v; write(LINK, v); keep(LINK, v ? JSON.stringify(v) : null) }
const unlinkData = () => { setLink(null); base = null; write(BASE, null) }
async function start(v) {
  base = null; write(BASE, null); setLink(v); show({ state: 'busy', msg: '' })
  await sync()
  const { state, msg } = view
  if (state === 'ok') return null
  unlinkData(); show({ state: 'off', msg: '' })
  return msg
}
export const linkClaude = () => start({ via: 'claude' })
export async function linkServer(address, username, password) {
  const url = 'https://' + address.trim().replace(/^https?:\/\//i, '').replace(/\/+$/, '')
  const device = read('lumio-code-appareil') || crypto.randomUUID()
  write('lumio-code-appareil', device)
  try {
    const test = import.meta.env.MODE === 'test' && /^localhost/.test(address) ? 'http://' + address : url
    const r = await http('/code/login', { method: 'POST', url: test, body: { username, password, device, name: DEVICE() } })
    if (!r.token) return 'Le serveur Lumio n’a pas répondu comme prévu.'
    return start({ via: 'http', url: test, token: r.token, name: r.name })
  } catch (e) { return e.message }
}
export const unlink = () => { unlinkData(); show({ state: 'off', name: '', msg: '' }) }

// Au démarrage : on regarde d'abord où l'autre appareil s'est arrêté, sans faire attendre plus de 4 secondes.
export async function startSync() {
  link = read(LINK)
  if (!link) { try { link = JSON.parse(await recall(LINK)) } catch { /* pas relié */ } }
  let timer = null
  listen(() => { if (link && !timer && !['expired', 'refused', 'old'].includes(view.state)) timer = setTimeout(() => { timer = null; sync(false) }, 2000) })
  const back = () => { if (!document.hidden) sync() }
  document.addEventListener('visibilitychange', () => { if (document.hidden) { clearTimeout(timer); timer = null; sync(false) } else back() })
  addEventListener('focus', back); addEventListener('online', back)
  setInterval(() => { if (!document.hidden && !['expired', 'refused', 'old'].includes(view.state)) sync() }, 60e3)
  if (!link) return
  base = read(BASE); if (!base?.state) base = null
  show({ state: 'busy', name: link.name || '' })
  await Promise.race([sync(), new Promise((r) => setTimeout(r, 4000))])
}
