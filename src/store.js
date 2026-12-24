import { useSyncExternalStore } from 'react'
import { startFs, HOME } from './run/shell.js'
const KEY = 'lumio-code-1'
export const MAX = 5, REFILL = 20 * 60e3
const day = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
const fresh = () => ({ v: 2, open: {}, name: 'Norman', course: 'html', done: {}, weak: [], seen: {}, recent: {}, series: {}, pauses: {}, minis: {}, diplomas: {}, sparks: 0, streak: 0, last: '', cells: MAX, cellAt: 0, sound: true, here: null, project: { step: 0, files: null, finished: false }, studio: {}, fs: startFs(), cwd: HOME })
let s = fresh()
try { const v = JSON.parse(localStorage.getItem(KEY)); if (v) s = { ...s, v: 1, ...v } } catch { /* stockage indisponible */ }
const IOS = import.meta.env.MODE === 'ios'
let prefs, later
// Réglages gardés à part de la progression (le lien avec le serveur Lumio).
export const keep = (key, value) => { if (prefs) (value == null ? prefs.remove({ key }) : prefs.set({ key, value })).catch(() => {}) }
export const recall = async (key) => (prefs ? (await prefs.get({ key })).value : null)
// iPhone : copie dans les réglages de l'appli, que le système n'efface pas quand il manque de place.
export async function hydrate() {
  if (!IOS) return
  prefs = (await import('@capacitor/preferences')).Preferences
  let here = null
  try { here = localStorage.getItem(KEY) } catch { /* indisponible */ }
  if (here) return
  try { const { value } = await prefs.get({ key: KEY }); if (value) s = { ...s, v: 1, ...JSON.parse(value) } } catch { /* rien d'enregistré */ }
}
const subs = new Set()
export const get = () => s
export const blank = fresh
// Où on en est, pour reprendre au même endroit sur un autre appareil : l'écran ouvert, et quand on y a travaillé.
const WORK = ['pauses', 'minis', 'done', 'project', 'studio', 'fs', 'course']
let watch = () => {}
export const listen = (f) => { watch = f }
export const place = (id, tab) => set((x) => ({ here: { id, tab: tab && tab !== 'profile' ? tab : x.here?.tab || 'learn', when: Date.now() } }))
export function set(patch) {
  const p = typeof patch === 'function' ? patch(s) : patch
  save({ ...s, ...p, ...(s.here && !p.here && WORK.some((k) => k in p) ? { here: { ...s.here, when: Date.now() } } : {}) })
  watch()
}
// Ce qui arrive de l'autre appareil.
export const adopt = (next) => save(next)
function save(next) {
  s = next
  try { localStorage.setItem(KEY, JSON.stringify(s)) } catch { /* idem */ }
  if (prefs) { clearTimeout(later); later = setTimeout(() => prefs.set({ key: KEY, value: JSON.stringify(s) }).catch(() => {}), 400) }
  subs.forEach((f) => f())
}
export const useStore = () => useSyncExternalStore((f) => (subs.add(f), () => subs.delete(f)), get)
export const reset = () => set((x) => ({ ...fresh(), v: x.v }))
export function refill() {
  if (s.cells >= MAX || !s.cellAt) return
  const n = Math.floor((Date.now() - s.cellAt) / REFILL)
  if (n > 0) { const cells = Math.min(MAX, s.cells + n); set({ cells, cellAt: cells === MAX ? 0 : s.cellAt + n * REFILL }) }
}
// Leçons en pause : la place exacte et la réponse commencée. On garde les 12 plus récentes.
export const keepPause = (id, p) => {
  // Rien de neuf : on garde l'heure d'avant, sinon un appareil laissé ouvert passerait pour le plus récent.
  const { when, ...old } = s.pauses[id] || {}, { when: _, ...now } = p
  if (when && JSON.stringify(old) === JSON.stringify(now)) return when
  set((x) => ({ pauses: Object.fromEntries(Object.entries({ ...x.pauses, [id]: p }).sort((a, b) => b[1].when - a[1].when).slice(0, 12)) }))
  return p.when
}
export const dropPause = (id) => { if (s.pauses[id]) set((x) => { const { [id]: _, ...pauses } = x.pauses; return { pauses } }) }
export const loseCell = () => set((x) => ({ cells: Math.max(0, x.cells - 1), cellAt: x.cellAt || Date.now() }))
export const streakNow = (x) => { const y = new Date(); y.setDate(y.getDate() - 1); return x.last === day() || x.last === day(y) ? x.streak : 0 }
export function win(patch, sparks) {
  set((x) => ({ ...patch(x), sparks: x.sparks + sparks, streak: x.last === day() ? x.streak : streakNow(x) + 1, last: day() }))
}
// Passer sa progression d'un appareil à l'autre : un texte à copier, puis à coller.
const PRE = 'LUMIO1.', days = (d) => { const [a, b, c] = String(d).split('-'); return a * 400 + b * 32 + +c || 0 }
export const exportCode = () => { const { v, open, name, done, weak, series, minis, diplomas, sparks, streak, last, project } = s; return PRE + btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify({ v, open, name, done, weak, series, minis: Object.fromEntries(Object.entries(minis).map(([k, m]) => [k, { n: m.n, won: m.won }])), diplomas, sparks, streak, last, project })))) }
export function importCode(text, known, adapt) {
  let v
  try { const t = text.replace(/\s/g, ''); if (!t.startsWith(PRE)) return null; v = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.slice(PRE.length)), (c) => c.charCodeAt(0)))) } catch { return null }
  if (!v || typeof v.done !== 'object') return null
  v = adapt(v)
  // On garde toujours le meilleur des deux appareils : rien n'est perdu.
  const best = (a, b) => { const o = { ...a }; for (const [k, n] of Object.entries(b || {})) if (known(k) && Number.isFinite(n)) o[k] = Math.max(o[k] || 0, n); return o }
  // Mini-projets : on repart du numéro le plus avancé, pour ne jamais en revoir un.
  const minis = { ...s.minis }
  for (const [k, m] of Object.entries(v.minis || {})) if (Number.isInteger(m?.n) && m.n > (minis[k]?.n ?? -1)) minis[k] = { n: m.n, won: Math.max(+m.won || 0, minis[k]?.won || 0) }
  const before = Object.keys(s.done).length, later = days(v.last) > days(s.last)
  set((x) => ({ open: { ...v.open, ...x.open }, done: best(x.done, v.done), series: best(x.series, v.series), minis, weak: [...new Set([...x.weak, ...(Array.isArray(v.weak) ? v.weak.filter(known) : [])])], diplomas: { ...v.diplomas, ...x.diplomas },
    sparks: Math.max(x.sparks, +v.sparks || 0), streak: later ? +v.streak || 0 : v.last === x.last ? Math.max(x.streak, +v.streak || 0) : x.streak, last: later ? v.last : x.last, project: (v.project?.step || 0) > x.project.step ? { ...x.project, ...v.project } : x.project }))
  return Object.keys(s.done).length - before
}
let ac
export function sound(kind) {
  if (!s.sound) return
  try {
    ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume?.()
    const notes = { ok: [660, 880], no: [220, 180], win: [523, 659, 784, 1047], tap: [1400] }[kind]
    notes.forEach((f, i) => {
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * 0.09
      o.type = kind === 'no' ? 'triangle' : 'sine'; o.frequency.value = f
      g.gain.setValueAtTime(kind === 'tap' ? 0.03 : 0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + (kind === 'tap' ? 0.03 : 0.22))
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.25)
    })
  } catch { /* pas de son */ }
}
