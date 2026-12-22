import { useSyncExternalStore } from 'react'
import { startFs, HOME } from './run/shell.js'
const KEY = 'lumio-code-1'
export const MAX = 5, REFILL = 20 * 60e3
const day = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
const fresh = () => ({ name: 'Norman', course: 'html', done: {}, weak: [], diplomas: {}, sparks: 0, streak: 0, last: '', cells: MAX, cellAt: 0, sound: true, project: { step: 0, files: null, finished: false }, studio: {}, fs: startFs(), cwd: HOME })
let s = fresh()
try { const v = JSON.parse(localStorage.getItem(KEY)); if (v) s = { ...s, ...v } } catch { /* stockage indisponible */ }
const IOS = import.meta.env.MODE === 'ios'
let prefs, later
// iPhone : copie dans les réglages de l'appli, que le système n'efface pas quand il manque de place.
export async function hydrate() {
  if (!IOS) return
  prefs = (await import('@capacitor/preferences')).Preferences
  let here = null
  try { here = localStorage.getItem(KEY) } catch { /* indisponible */ }
  if (here) return
  try { const { value } = await prefs.get({ key: KEY }); if (value) s = { ...s, ...JSON.parse(value) } } catch { /* rien d'enregistré */ }
}
const subs = new Set()
export const get = () => s
export function set(patch) {
  s = { ...s, ...(typeof patch === 'function' ? patch(s) : patch) }
  try { localStorage.setItem(KEY, JSON.stringify(s)) } catch { /* idem */ }
  if (prefs) { clearTimeout(later); later = setTimeout(() => prefs.set({ key: KEY, value: JSON.stringify(s) }).catch(() => {}), 400) }
  subs.forEach((f) => f())
}
export const useStore = () => useSyncExternalStore((f) => (subs.add(f), () => subs.delete(f)), get)
export const reset = () => set(fresh())
export function refill() {
  if (s.cells >= MAX || !s.cellAt) return
  const n = Math.floor((Date.now() - s.cellAt) / REFILL)
  if (n > 0) { const cells = Math.min(MAX, s.cells + n); set({ cells, cellAt: cells === MAX ? 0 : s.cellAt + n * REFILL }) }
}
export const loseCell = () => set((x) => ({ cells: Math.max(0, x.cells - 1), cellAt: x.cellAt || Date.now() }))
export const streakNow = (x) => { const y = new Date(); y.setDate(y.getDate() - 1); return x.last === day() || x.last === day(y) ? x.streak : 0 }
export function win(patch, sparks) {
  set((x) => ({ ...patch(x), sparks: x.sparks + sparks, streak: x.last === day() ? x.streak : streakNow(x) + 1, last: day() }))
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
