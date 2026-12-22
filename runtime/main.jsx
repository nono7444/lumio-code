// Moteur d'aperçu React / React Native, compilé en un seul texte et placé dans un cadre isolé.
import * as React from 'react'
import { createRoot } from 'react-dom/client'
import * as RNW from 'react-native-web'
const { View, Text } = RNW
const h = React.createElement

// Télécommande : flèches = élément le plus proche, OK = appui.
const focusables = () => [...document.querySelectorAll('[tabindex="0"],button,input,a[href]')].filter((e) => !e.disabled && e.offsetParent !== null)
// Focus de télécommande géré ici : un cadre isolé ne peut pas toujours prendre le focus du navigateur.
let now = null
const cursor = () => (now && now.isConnected ? now : (now = null))
const setCursor = (e) => {
  const old = cursor()
  if (!e || old === e) return
  now = e
  old?.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: e }))
  e.dispatchEvent(new FocusEvent('focusin', { bubbles: true, relatedTarget: old }))
}
document.addEventListener('focusin', (e) => { if (e.isTrusted && globalThis.__tv && e.target !== now) { const old = cursor(); now = e.target; old?.dispatchEvent(new FocusEvent('focusout', { bubbles: true })) } })
const press = (k) => {
  const all = focusables(), cur = all.includes(cursor()) ? now : null
  if (k === 'ok') { cur?.click(); return }
  if (!cur) { setCursor(all[0]); return }
  const a = cur.getBoundingClientRect(), ax = a.x + a.width / 2, ay = a.y + a.height / 2
  let best, score = Infinity
  for (const e of all) {
    if (e === cur) continue
    const b = e.getBoundingClientRect(), dx = b.x + b.width / 2 - ax, dy = b.y + b.height / 2 - ay
    const [main, side] = { left: [-dx, dy], right: [dx, dy], up: [-dy, dx], down: [dy, dx] }[k]
    if (main <= 1) continue
    const s = main + Math.abs(side) * 3
    if (s < score) { score = s; best = e }
  }
  setCursor(best); best?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
}
const Pressable = React.forwardRef(({ hasTVPreferredFocus, ...p }, ref) => {
  const r = React.useRef(null)
  React.useImperativeHandle(ref, () => r.current)
  React.useEffect(() => { if (hasTVPreferredFocus) setCursor(r.current) }, [])
  return h(RNW.Pressable, { ...p, ref: r })
})
const RN = { ...RNW, Pressable, Platform: { ...RNW.Platform, OS: globalThis.__tv ? 'android' : 'ios', isTV: !!globalThis.__tv, select: (o) => o[globalThis.__tv ? 'android' : 'ios'] ?? o.native ?? o.default } }

const store = globalThis.__store = {}
const secure = { getItemAsync: async (k) => store[k] ?? null, setItemAsync: async (k, v) => { if (typeof v !== 'string') throw new Error('SecureStore ne garde que du texte'); store[k] = v }, deleteItemAsync: async (k) => { delete store[k] } }

const players = globalThis.__players = []
const makePlayer = (src) => ({ source: src, playing: false, currentTime: 0, duration: 596, play() { this.playing = true; this.l?.() }, pause() { this.playing = false; this.l?.() }, replace(s) { this.source = s; this.l?.() }, addListener() { return { remove() {} } } })
const video = {
  useVideoPlayer(src, setup) {
    const key = JSON.stringify(src), ref = React.useRef()
    if (!ref.current || ref.current.key !== key) { const p = makePlayer(src); players.push(p); setup?.(p); ref.current = { key, p } }
    return ref.current.p
  },
  VideoView({ player, style }) {
    const [, up] = React.useReducer((x) => x + 1, 0)
    React.useEffect(() => { player.l = up; up() }, [player])
    const uri = typeof player.source === 'string' ? player.source : player.source?.uri
    return h(View, { style: [{ backgroundColor: '#000', minHeight: 180, padding: 14, justifyContent: 'flex-end' }, style], accessibilityLabel: 'Lecteur vidéo' },
      h(Text, { style: { color: '#fff', fontWeight: '700' } }, uri ? (player.playing ? 'Lecture en cours' : 'En pause') : 'Aucune source'),
      h(Text, { style: { color: '#9a9a9a', fontSize: 12 } }, uri || ''))
  },
}
const mods = { react: React, 'react-native': RN, 'expo-video': video, 'expo-secure-store': secure }
globalThis.__require = (n) => { if (mods[n]) return { __esModule: true, default: mods[n].default || mods[n], ...mods[n] }; throw new Error(`Le module « ${n} » n'est pas disponible dans l'aperçu.`) }

class Guard extends React.Component {
  state = { e: null }
  static getDerivedStateFromError(e) { return { e } }
  componentDidCatch(e) { globalThis.__fail(e) }
  render() { return this.state.e ? null : this.props.children }
}
globalThis.__mount = (App) => {
  if (typeof App !== 'function') throw new Error('Il manque « export default function App() ».')
  createRoot(document.getElementById('root')).render(h(Guard, null, h(App)))
}
addEventListener('message', (e) => { if (e.data?.remote) press(e.data.remote) })
// Le cadre isolé bloque l'envoi natif des formulaires : on déclenche nous-mêmes l'événement submit.
document.addEventListener('click', (e) => {
  const b = e.target.closest?.('button,input[type=submit]')
  if (!b || !b.form || b.disabled || (b.type && b.type !== 'submit')) return
  e.preventDefault()
  if (b.form.noValidate || b.form.reportValidity()) b.form.dispatchEvent(new SubmitEvent('submit', { bubbles: true, cancelable: true, submitter: b }))
}, true)
addEventListener('keydown', (e) => { const k = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down' }[e.key]; if (k && globalThis.__tv) { e.preventDefault(); press(k) } })

const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const find = (x) => { const m = [...document.querySelectorAll('#root *')].filter((e) => (e.textContent.trim() === x || e.getAttribute('aria-label') === x)); const leaf = m[m.length - 1]; return leaf?.closest('button,a,[tabindex="0"],label') || leaf }
globalThis.__t = {
  wait, text: () => document.getElementById('root').innerText, has: (x) => document.getElementById('root').innerText.includes(x),
  q: (s) => document.querySelector(s), all: (s) => [...document.querySelectorAll(s)],
  click: async (x) => { const e = typeof x === 'string' ? find(x) : x; if (!e) throw new Error('introuvable : ' + x); e.click(); await wait(60) },
  type: async (i, v) => { const e = document.querySelectorAll('input,textarea')[i]; const set = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), 'value').set; set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); await wait(40) },
  key: async (k) => { press(k); await wait(40) }, cur: () => cursor(), focused: () => cursor()?.innerText?.trim() || '', players, store,
  until: async (f, ms = 1500) => { const t = Date.now(); while (Date.now() - t < ms) { if (f()) return true; await wait(30) } return !!f() },
}
