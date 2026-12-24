// Les mini-projets : une commande tirée au sort, à écrire sur une page vide.
// Le numéro augmente à chaque projet, donc on ne retombe pas sur le même en relançant une leçon.
import { themes } from './mini/themes.js'
import { recipes } from './mini/html.js'

const hash = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0 }
function dice(seed) {
  let a = hash(seed)
  const next = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
  const pick = (l) => l[Math.floor(next() * l.length)]
  return { pick, used: new Set(), some: (l, n) => l.map((v, i) => [next(), i, v]).sort((x, y) => x[0] - y[0]).slice(0, n).sort((x, y) => x[1] - y[1]).map((x) => x[2]) }
}
// Le projet d'un chapitre se range sous l'identifiant fixe du chapitre, sinon sous sa place dans le cours.
export const chapterKey = (course, i) => course.chapters[i].id || `${course.id}/${i}`
export const hasMini = (key) => !!recipes[key]
export function mini(key, n) {
  const l = recipes[key], start = hash(key) % themes.length
  // Le client change à chaque fois, et chaque recette passe par les 24 clients avant d'en revoir un.
  const t = themes[(start + (n % l.length) * 7 + Math.floor(n / l.length) * 5) % themes.length]
  return l[n % l.length](t, dice(`${key}:${n}`))
}
