// Quand un cours est redécoupé, la progression gardée sur l'appareil suit : rien n'est perdu, et rien de déjà ouvert ne se referme.
// Chaque exercice repris d'une ancienne leçon porte `was`, son ancienne adresse. Une version par cours redécoupé.
import { byId, lessonsOf, findLesson } from './index.js'
import { findStep } from './drills.js'

const COURS = { 2: 'html', 3: 'js', 4: 'ts', 5: 'py', 6: 'term', 7: 'node', 8: 'data', 9: 'api', 10: 'react', 11: 'app' }
export const VERSION = Math.max(...Object.keys(COURS))
// L'ordre des leçons avant le découpage, quand il ne suivait pas les numéros.
const AVANT = { api: [13, 14, 15, 16, 17, 18, 1, 2, 3, 4, 5, 6, 10, 11, 12, 7, 8, 9] }
const cut = (r) => { const i = r.indexOf('#'); return [r.slice(0, i), r.slice(i + 1)] }
function moves(course) {
  const all = lessonsOf(byId(course)), to = {}
  for (const l of all) { l.steps.forEach((s, i) => { if (s.was) to[s.was] = `${l.id}#${i}` }); (l.plus || []).forEach((s, i) => { if (s.was) to[s.was] = `${l.id}#y${i}` }) }
  // Une question sur un mot va dans la leçon qui parle de ce mot.
  const word = (id, k) => { const from = all.findIndex((l) => l.id === id), l = all.slice(Math.max(0, from)).find((x) => findStep(`${x.id}#${k}`)); return l && `${l.id}#${k}` }
  return (r) => { const [id, k] = cut(r); return findLesson(id)?.course.id !== course ? r : /^[wre]:/.test(k) ? word(id, k) : to[r] }
}
export function migrate(s) {
  let out = s
  for (let v = (s.v || 1) + 1; v <= VERSION; v++) out = step(out, COURS[v])
  return { ...out, v: VERSION }
}
function step(s, course) {
  const move = moves(course), list = (l) => [...new Set((l || []).map(move).filter(Boolean))], done = s.done || {}
  const seen = {}, recent = {}, pauses = {}, open = { ...s.open }
  for (const [r, n] of Object.entries(s.seen || {})) { const to = move(r); if (to) seen[to] = (seen[to] || 0) + n }
  for (const l of Object.values(s.recent || {})) for (const r of list(l)) (recent[cut(r)[0]] ||= []).push(r)
  for (const [id, p] of Object.entries(s.pauses || {})) {
    const own = id.replace('drill:', '')
    if (findLesson(own)?.course.id === course) continue // la leçon a changé : elle repart du début, plus courte
    const refs = p.refs?.map(move)
    if (refs?.every(Boolean)) pauses[id] = { ...p, refs }
  }
  // Les leçons que l'ancien découpage avait déjà ouvertes le restent.
  const n = (l) => +l.id.split('-')[1], old = lessonsOf(byId(course)).filter((l) => /-\d+$/.test(l.id)).sort((a, b) => (AVANT[course] ? AVANT[course].indexOf(n(a)) - AVANT[course].indexOf(n(b)) : n(a) - n(b)))
  old.forEach((l, i) => { if (i && done[old[i - 1].id]) open[l.id] = 1 })
  return { ...s, seen, recent, pauses, open, weak: list(s.weak) }
}
// Une leçon est ouverte si la précédente est faite, si elle l'était déjà, ou si une suivante est faite.
export const isOpen = (all, l, s) => { const i = all.indexOf(l); return i === 0 || !!s.done[all[i - 1].id] || !!s.open?.[l.id] || all.slice(i).some((x) => s.done[x.id]) }
