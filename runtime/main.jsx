// Moteur d'aperçu React / React Native, compilé en un seul texte et placé dans un cadre isolé.
import * as React from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import * as RR from 'react-router'
import * as RQ from '@tanstack/react-query'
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
  if (k === 'back') { for (const f of [...retours].reverse()) if (f()) return; globalThis.__sorti = true; return }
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
  // On entre dans une zone autoFocus : on revient là où on était.
  const z = best?.closest('[data-zone]'); if (cur && cur.closest('[data-zone]')?.__garde) cur.closest('[data-zone]').__dernier = cur
  if (z?.__garde && z !== cur.closest('[data-zone]') && z.__dernier?.isConnected) best = z.__dernier
  setCursor(best); best?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
}
const Pressable = React.forwardRef(({ hasTVPreferredFocus, ...p }, ref) => {
  const r = React.useRef(null)
  React.useImperativeHandle(ref, () => r.current)
  React.useEffect(() => { if (hasTVPreferredFocus) setCursor(r.current) }, [])
  return h(RNW.Pressable, { ...p, ref: r })
})
// La touche Retour : le dernier qui écoute répond le premier, comme sur Android.
const retours = []
const BackHandler = { addEventListener: (_, f) => { retours.push(f); return { remove() { const i = retours.indexOf(f); if (i >= 0) retours.splice(i, 1) } } }, exitApp() { globalThis.__sorti = true } }
// Une zone qui se souvient de son dernier élément choisi.
const TVFocusGuideView = ({ autoFocus, destinations, trapFocusUp, trapFocusDown, trapFocusLeft, trapFocusRight, ...p }) => { const r = React.useRef(null); React.useEffect(() => { if (r.current) { r.current.__garde = !!autoFocus; r.current.dataset.zone = '' } }, []); return h(RNW.View, { ...p, ref: r }) }
const RN = { ...RNW, Pressable, BackHandler, TVFocusGuideView, Platform: { ...RNW.Platform, OS: globalThis.__tv ? 'android' : 'ios', isTV: !!globalThis.__tv, select: (o) => o[globalThis.__tv ? 'android' : 'ios'] ?? o.native ?? o.default } }

const store = globalThis.__store = {}
const secure = { getItemAsync: async (k) => store[k] ?? null, setItemAsync: async (k, v) => { if (typeof v !== 'string') throw new Error('SecureStore ne garde que du texte'); store[k] = v }, deleteItemAsync: async (k) => { delete store[k] } }

const players = globalThis.__players = []
const PISTES = [{ label: 'Français', language: 'fr' }, { label: 'English', language: 'en' }]
const makePlayer = (src) => {
  const ecoute = {}, dire = (n, v) => { p.l?.(); (ecoute[n] || []).forEach((f) => f(v)) }
  let sous = null
  const p = { source: src, playing: false, currentTime: 0, duration: 596, status: 'readyToPlay', muted: false, volume: 1, timeUpdateEventInterval: 0, availableSubtitleTracks: PISTES, availableAudioTracks: PISTES, audioTrack: PISTES[0], get subtitleTrack() { return sous }, set subtitleTrack(x) { sous = x; dire('subtitleTrackChange', { subtitleTrack: x }) }, play() { p.playing = true; dire('playingChange', { isPlaying: true }) }, pause() { p.playing = false; dire('playingChange', { isPlaying: false }) }, seekBy(s) { p.currentTime = Math.max(0, p.currentTime + s); dire('timeUpdate', { currentTime: p.currentTime }) }, replace(s) { p.source = s; dire('sourceChange', {}) }, addListener(n, f) { (ecoute[n] ||= []).push(f); return { remove() { ecoute[n] = ecoute[n].filter((x) => x !== f) } } }, dire }
  setInterval(() => { if (p.playing && p.timeUpdateEventInterval) { p.currentTime += p.timeUpdateEventInterval; dire('timeUpdate', { currentTime: p.currentTime }) } }, 1000)
  return p
}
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
      h(Text, { style: { color: '#9a9a9a', fontSize: 12 } }, uri || ''), player.subtitleTrack && h(Text, { style: { color: '#fff' } }, `Sous-titres : ${player.subtitleTrack.label}`))
  },
}
// Expo Router : les pages sont les fichiers du dossier app/. Même noms que le vrai, sans les animations.
const Route = React.createContext(null)
const trouver = (pages, url) => {
  const [chemin, q = ''] = url.split('?'), m = chemin.split('/').filter(Boolean)
  for (const [f, C] of Object.entries(pages)) {
    const p = f.replace(/^app\//, '').replace(/\.tsx?$/, '').split('/').filter((x) => x !== 'index' && !/^\(.*\)$/.test(x)), params = {}
    if (/_layout$/.test(f) || p.length !== m.length) continue
    if (p.every((x, i) => (/^\[.*\]$/.test(x) ? ((params[x.slice(1, -1)] = decodeURIComponent(m[i])), true) : x === m[i]))) return { f, C, params: { ...params, ...Object.fromEntries(new URLSearchParams(q)) } }
  }
}
const Ecran = ({ url }) => {
  const { pages } = React.useContext(Route), t = trouver(pages, url)
  return t ? h(Params.Provider, { value: t.params }, h(t.C)) : h(Text, null, 'Page introuvable')
}
const Params = React.createContext({})
const useRouter = () => React.useContext(Route)
const bouton = (label, onPress, plus) => h(RNW.Pressable, { onPress, accessibilityRole: 'button', style: { padding: 12 }, key: label }, h(Text, { style: { color: plus ? '#0a62c4' : '#555', fontWeight: '600' } }, label))
const enfants = (c, T) => React.Children.toArray(c).filter((x) => x.type === T)
function Stack({ children, screenOptions }) {
  const r = useRouter(), url = r.pile.at(-1), t = trouver(r.pages, url), nom = t?.f.replace(/^app\//, '').replace(/\.tsx?$/, '')
  const o = { ...screenOptions, ...enfants(children, Stack.Screen).find((s) => s.props.name === nom)?.props.options }
  return h(View, { style: { flex: 1 } }, o.headerShown === false ? null : h(View, { role: 'banner', style: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderColor: '#ddd', minHeight: 44 } }, r.pile.length > 1 && bouton('Retour', r.back, true), h(Text, { role: 'heading', style: { fontWeight: '700', padding: 12 } }, o.title ?? nom ?? '')), h(View, { style: { flex: 1 } }, h(Ecran, { url, key: url })))
}
Stack.Screen = () => null
function Tabs({ children }) {
  const r = useRouter(), url = r.pile.at(-1), l = enfants(children, Tabs.Screen)
  return h(View, { style: { flex: 1 } }, h(View, { style: { flex: 1 } }, h(Ecran, { url, key: url })), h(View, { role: 'tablist', style: { flexDirection: 'row', justifyContent: 'space-around', borderTopWidth: 1, borderColor: '#ddd' } }, l.map((s) => { const u = '/' + (s.props.name === 'index' ? '' : s.props.name); return bouton(s.props.options?.title ?? s.props.name, () => r.replace(u), u === url) })))
}
Tabs.Screen = () => null
const Slot = () => { const r = useRouter(), url = r.pile.at(-1); return h(Ecran, { url, key: url }) }
const versUrl = (x) => (typeof x === 'string' ? x : x.pathname.replace(/\[(\w+)\]/g, (_, k) => x.params[k]))
const LienR = ({ href, children, asChild, style }) => { const r = useRouter(), onPress = () => r.push(href); return asChild ? React.cloneElement(React.Children.only(children), { onPress }) : h(Text, { onPress, role: 'link', style: [{ color: '#0a62c4' }, style] }, children) }
const Redirect = ({ href }) => { const r = useRouter(); React.useEffect(() => { r.replace(href) }, []); return null }
const routeur = { Link: LienR, Stack, Tabs, Slot, Redirect, useRouter, useLocalSearchParams: () => React.useContext(Params), router: { push: (u) => globalThis.__routeur?.push(u), back: () => globalThis.__routeur?.back(), replace: (u) => globalThis.__routeur?.replace(u) } }
const Racine = ({ pages }) => {
  const [pile, setPile] = React.useState(['/'])
  const r = { pages, pile, push: (u) => setPile((p) => [...p, versUrl(u)]), replace: (u) => setPile((p) => [...p.slice(0, -1), versUrl(u)]), back: () => setPile((p) => (p.length > 1 ? p.slice(0, -1) : p)), canGoBack: () => pile.length > 1 }
  globalThis.__routeur = r
  return h(Route.Provider, { value: r }, h(pages['app/_layout.tsx'] || Slot))
}

// Notifications : rien ne sort de l'aperçu, on retient seulement ce qui est programmé.
const notifs = globalThis.__notifs = []
let droit = false
const notifications = { setNotificationHandler() {}, SchedulableTriggerInputTypes: { TIME_INTERVAL: 'timeInterval', DATE: 'date', DAILY: 'daily' }, getPermissionsAsync: async () => ({ granted: droit }), requestPermissionsAsync: async () => { droit = true; return { granted: true } }, scheduleNotificationAsync: async (n) => { if (!droit) throw new Error('Permission refusée'); notifs.push(n); return 'n' + notifs.length }, cancelScheduledNotificationAsync: async (id) => { notifs[id.slice(1) - 1] = null } }
// AsyncStorage et fichiers du téléphone.
const garde = globalThis.__garde = {}
const stockage = { getItem: async (k) => garde[k] ?? null, setItem: async (k, v) => { if (typeof v !== 'string') throw new Error('AsyncStorage ne garde que du texte'); garde[k] = v }, removeItem: async (k) => { delete garde[k] } }
// Reanimated en plus simple : la valeur change tout de suite, et le navigateur fait le mouvement.
const vers = (type) => (to, o = {}) => ({ __to: to, ms: o.duration ?? (type === 'spring' ? 450 : 300), type })
const useSharedValue = (v0) => { const r = React.useRef(); return (r.current ||= (() => { const l = new Set(); let v = v0; return { l, get value() { return v }, set value(x) { this.ms = x?.ms ?? 0; this.type = x?.type; v = x?.__to ?? x; l.forEach((f) => f()) }, get() { return v }, set(x) { this.value = typeof x === 'function' ? x(v) : x } } })()) }
const lues = []
const useAnimatedStyle = (f) => ({ __f: f })
const Anime = (C) => ({ style, ...p }) => {
  const [, up] = React.useReducer((x) => x + 1, 0), l = [].concat(style)
  React.useEffect(() => { __valeurs.forEach((v) => v.l.add(up)); return () => __valeurs.forEach((v) => v.l.delete(up)) }, [])
  const ms = Math.max(0, ...__valeurs.map((v) => v.ms || 0)), res = __valeurs.some((v) => v.type === 'spring')
  return h(C, { ...p, style: [...l.map((s) => (s?.__f ? s.__f() : s)), { transitionProperty: 'all', transitionDuration: ms + 'ms', transitionTimingFunction: res ? 'cubic-bezier(.3,1.6,.5,1)' : 'ease' }] })
}
const __valeurs = lues
const partagee = (v) => { const s = useSharedValue(v); if (!lues.includes(s)) lues.push(s); return s }
const reanimated = { default: { View: Anime(View), Text: Anime(Text), Image: Anime(RNW.Image) }, useSharedValue: partagee, useAnimatedStyle, withTiming: vers('timing'), withSpring: vers('spring') }
// expo : écouter le lecteur.
const useEvent = (o, nom, depart) => { const [v, set] = React.useState(depart); React.useEffect(() => { const s = o.addListener(nom, set); return () => s.remove() }, [o, nom]); return v }

// Les essais : vitest et Testing Library, en plus petit. Les pages d'essai sont dessinées hors de l'écran, puis effacées.
const essais = [], racines = []
const nom = (e) => (e.getAttribute('aria-label') || (e.labels?.[0]?.textContent) || e.textContent || e.value || '').trim()
const ROLES = { button: 'button,[role=button],input[type=submit]', heading: 'h1,h2,h3,[role=heading]', textbox: 'input:not([type]),input[type=text],input[type=email],textarea', link: 'a[href],[role=link]', list: 'ul,ol', listitem: 'li', alert: '[role=alert]', checkbox: 'input[type=checkbox]', status: '[role=status]' }
const pareil = (x, t) => (x instanceof RegExp ? x.test(t) : t === x)
const zone = () => [...document.querySelectorAll('[data-essai] *')]
const chercher = { Text: (x) => zone().filter((e) => pareil(x, [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data).join('').trim())), Role: (r, o = {}) => [...document.querySelectorAll('[data-essai]')].flatMap((d) => [...d.querySelectorAll(ROLES[r] || `[role=${r}]`)]).filter((e) => !o.name || pareil(o.name, nom(e))), LabelText: (x) => zone().filter((e) => pareil(x, (e.getAttribute('aria-label') || e.labels?.[0]?.firstChild?.data || '').trim())), PlaceholderText: (x) => zone().filter((e) => pareil(x, e.placeholder || '')) }
const screen = {}
for (const [k, f] of Object.entries(chercher)) {
  const un = (...a) => { const l = f(...a); if (l.length !== 1) throw new Error(l.length ? `${l.length} éléments trouvés pour « ${a[0]} »` : `Introuvable : « ${a[1]?.name ?? a[0]} »`); return l[0] }
  screen['getBy' + k] = un; screen['queryBy' + k] = (...a) => f(...a)[0] ?? null
  screen['getAllBy' + k] = (...a) => { const l = f(...a); if (!l.length) throw new Error(`Introuvable : « ${a[0]} »`); return l }
  screen['findBy' + k] = async (...a) => { for (let i = 0; i < 40; i++) { const l = f(...a); if (l.length === 1) return l[0]; await wait(25) } return un(...a) }
}
const render = (el) => { const d = document.createElement('div'); d.dataset.essai = ''; d.style.cssText = 'position:fixed;left:-3000px;top:0;width:360px'; document.body.append(d); const r = createRoot(d); racines.push([r, d]); flushSync(() => r.render(el)); return { container: d, unmount: () => r.unmount() } }
const taper = (e, v) => { Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), 'value').set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })) }
const user = { setup: () => user, click: async (e) => { e.focus?.(); e.click(); await wait(20) }, type: async (e, t) => { for (const c of t) { taper(e, e.value + c); await wait(1) } await wait(15) }, clear: async (e) => { taper(e, ''); await wait(15) } }
const egal = (a, b) => JSON.stringify(a) === JSON.stringify(b)
const dire = (v) => (v instanceof Element ? `<${v.tagName.toLowerCase()}>` : JSON.stringify(v))
const expect = (v) => {
  const l = { toBe: (x) => [Object.is(v, x), `${dire(v)} au lieu de ${dire(x)}`], toEqual: (x) => [egal(v, x), `${dire(v)} au lieu de ${dire(x)}`], toBeInTheDocument: () => [!!v && document.contains(v), 'pas à l’écran'], toBeDisabled: () => [!!v.disabled, 'pas bloqué'], toHaveValue: (x) => [v.value === x, `${dire(v.value)} au lieu de ${dire(x)}`], toHaveBeenCalled: () => [v.mock.calls.length > 0, 'jamais appelée'], toHaveBeenCalledTimes: (n) => [v.mock.calls.length === n, `appelée ${v.mock.calls.length} fois`], toHaveBeenCalledWith: (...a) => [v.mock.calls.some((c) => egal(c, a)), `appelée avec ${dire(v.mock.calls[0])}`] }
  const faire = (non) => Object.fromEntries(Object.entries(l).map(([k, f]) => [k, (...a) => { const [ok, m] = f(...a); if (ok === non) throw new Error(non ? 'c’est pourtant le cas' : m) }]))
  return { ...faire(false), not: faire(true) }
}
const vi = { fn: (f = () => {}) => { const g = (...a) => { g.mock.calls.push(a); return f(...a) }; g.mock = { calls: [] }; return g } }
const test = (n, f) => { essais.push([n, f]) }
const Resultats = () => {
  const [l, setL] = React.useState([])
  React.useEffect(() => { (async () => { await wait(0); for (const [n, f] of essais) { let e = ''; try { await f() } catch (x) { e = x.message } while (racines.length) { const [r, d] = racines.pop(); r.unmount(); d.remove() } setL((a) => [...a, [n, e]]) } })() }, [])
  return h('main', { style: { padding: 16, fontFamily: 'ui-monospace, monospace' } }, !essais.length && 'Aucun essai pour le moment.', l.map(([n, e]) => h('p', { key: n, style: { color: e ? '#b3261e' : '#1b6e3c' } }, e ? `✖ ${n} : ${e}` : `✔ ${n}`)))
}
const mods = { react: React, 'react-native-safe-area-context': { useSafeAreaInsets: () => ({ top: 47, bottom: 34, left: 0, right: 0 }), SafeAreaProvider: ({ children }) => children, SafeAreaView: ({ style, ...p }) => h(View, { ...p, style: [{ paddingTop: 47, paddingBottom: 34 }, style] }) }, 'react-native': RN, 'expo-video': video, 'expo-secure-store': secure, expo: { useEvent }, 'expo-router': routeur, 'expo-notifications': notifications, '@react-native-async-storage/async-storage': { default: stockage }, 'react-native-reanimated': reanimated,
  'react-router': { ...RR, BrowserRouter: ({ children }) => h(RR.MemoryRouter, null, children) }, '@tanstack/react-query': RQ, vitest: { test, it: test, expect, vi, describe: (_, f) => f() }, '@testing-library/react': { render, screen, cleanup() {}, waitFor: async (f) => { for (let i = 0; ; i++) try { return f() } catch (e) { if (i > 40) throw e; await wait(25) } } }, '@testing-library/user-event': { default: user } }
globalThis.__require = (n) => { if (mods[n]) return { __esModule: true, default: mods[n].default || mods[n], ...mods[n] }; throw new Error(`Le module « ${n} » n'est pas disponible dans l'aperçu.`) }
// Les autres fichiers du dossier. ./Carte se cherche à partir du dossier de celui qui demande.
globalThis.__modules = (l, principal, module) => {
  const faits = { [principal]: module }
  const depuis = (ici) => (n) => {
    if (!/^\./.test(n)) return globalThis.__require(n)
    const p = ici.split('/').slice(0, -1); for (const x of n.split('/')) if (x === '..') p.pop(); else if (x !== '.') p.push(x)
    const c = p.join('/'), f = [c, ...['.tsx', '.ts', '.jsx', '.js'].map((e) => c + e)].find((x) => x in l || x in faits)
    if (/\.css$/.test(n)) return {}
    if (!f) throw new Error(`Le fichier « ${n} » est introuvable. Vérifie son nom et son dossier.`)
    return ouvrir(f)
  }
  const ouvrir = (f) => { if (!faits[f]) { const m = faits[f] = { exports: {} }; l[f](depuis(f), m, m.exports) } return faits[f].exports }
  globalThis.__pages = () => Object.fromEntries([...new Set([principal, ...Object.keys(l)])].filter((f) => /^app\//.test(f)).map((f) => [f, ouvrir(f).default]))
  globalThis.__principal = principal
  return depuis(principal)
}

class Guard extends React.Component {
  state = { e: null }
  static getDerivedStateFromError(e) { return { e } }
  componentDidCatch(e) { globalThis.__fail(e) }
  render() { return this.state.e ? null : this.props.children }
}
globalThis.__mount = (App) => {
  if (essais.length || /\.test\./.test(globalThis.__principal)) App = Resultats
  else if (/^app\//.test(globalThis.__principal)) { const pages = globalThis.__pages(); if (typeof App !== 'function') throw new Error('Une page doit avoir « export default function … ».'); App = () => h(Racine, { pages }) }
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
