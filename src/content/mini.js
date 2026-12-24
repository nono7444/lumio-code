// Les mini-projets : une commande tirée au sort, à écrire sur une page vide.
// Le numéro augmente à chaque projet, donc on ne retombe pas sur le même en relançant une leçon.
import { themes } from './mini/themes.js'
import { recipes as premieres } from './mini/html.js'
import { recipes as suite } from './mini/html2.js'
import { clients, GENS } from './mini/clients.js'
import { code } from './mini/code.js'
import { courses } from './index.js'

const recipes = { ...premieres, ...suite }
const hash = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0 }
function dice(seed) {
  let a = hash(seed)
  const next = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
  const pick = (l) => l[Math.floor(next() * l.length)]
  const mix = (l, n = l.length) => l.map((v) => [next(), v]).sort((x, y) => x[0] - y[0]).slice(0, n).map((x) => x[1])
  // n(3, 9) : un nombre de 3 à 9. ns(4, 1, 20) : quatre nombres différents. k : des choses au hasard. g : des prénoms.
  const n = (a, b, pas = 1) => a + pas * Math.floor(next() * (Math.floor((b - a) / pas) + 1))
  return { pick, n, k: mix, g: (x = 1) => mix(GENS, x), ns: (x, a, b, pas = 1) => mix(Array.from({ length: Math.floor((b - a) / pas) + 1 }, (_, i) => a + i * pas), x), used: new Set(), some: (l, n) => l.map((v, i) => [next(), i, v]).sort((x, y) => x[0] - y[0]).slice(0, n).sort((x, y) => x[1] - y[1]).map((x) => x[2]) }
}
// Le projet d'un chapitre se range sous l'identifiant fixe du chapitre, sinon sous sa place dans le cours.
export const chapterKey = (course, i) => course.chapters[i].id || `${course.id}/${i}`
export const chapterAt = (key) => { const course = courses.find((c) => c.id === key.split('/')[0]); return course && { course, at: course.chapters.findIndex((_, i) => chapterKey(course, i) === key) } }
// Les leçons d'un chapitre dont les morceaux se réunissent : on en prend trois, pour le même client.
const pieces = (key) => { const f = key.includes('/') && chapterAt(key); return f?.course && f.at >= 0 ? f.course.chapters[f.at].lessons.map((l) => l.id).filter((id) => code[id] && code[id].seul !== true) : [] }
export const hasMini = (key) => !!recipes[key] || !!code[key] || pieces(key).length > 1

const NOMS = { js: /^(?:async )?(?:const|let|function\*?|class|type|interface)\s+(\w+)/gm, py: /^(?:def|class)\s+(\w+)|^(\w+) = /gm, sql: /CREATE (?:TABLE|INDEX) (\w+)/g, node: /^(?:const|let|function)\s+(\w+)|app\.(\w+\("[^"]*")/gm }
const names = (j) => { const c = j.corps || j.sol, shared = (j.depart || '').split('\n'); return [...c.matchAll(NOMS[j.lang] || NOMS.js)].filter((m) => !/^import|^const (JF|RAD|PRO|IA|UN|AD|MAG|cle|adresse|app)\b/.test(shared.find((l) => l.startsWith(m[0])) || '')).map((m) => m[1] || m[2]).concat([...c.matchAll(/^const [[{]([^=]+)[\]}] =/gm)].flatMap((m) => m[1].match(/\w+/g))).concat([...c.matchAll(/^import (?:type )?\{([^}]+)\} from "\.\//gm)].flatMap((m) => m[1].match(/\w+/g))).filter((x) => x !== 'app') }
// Le même import, écrit par deux morceaux, ne reste qu'une fois.
const uneFois = (c) => { const vu = new Set(); return c.split('\n').filter((l) => !/^(import |app\.use\(\w+\(\)\))/.test(l) || (!vu.has(l) && vu.add(l))).join('\n') }
function together(key, n) {
  const ids = pieces(key)
  for (let k = 0; k < 90; k++) {
    // Trois demandes si possible. Un chapitre qui mélange deux sortes de code se contente de deux.
    const big = Math.min(k < 50 ? 3 : 2, ids.length)
    const r = dice(`${key}:${n}:${k}`), t = clients[(hash(key) + n * 7) % clients.length], jobs = r.some(ids, big).map((id) => r.pick(code[id])(t, r)), all = jobs.flatMap(names)
    if (new Set(all).size === all.length && jobs.every((j) => j.lang === jobs[0].lang && !j.seul)) return assemble(jobs, t)
  }
  return { title: 'Projet', ...code[ids[0]][0](clients[n % clients.length], dice(key + n)) }
}
function assemble(jobs, t) {
  const lang = jobs[0].lang, last = jobs.length - 1, goals = jobs.flatMap((j, p) => j.goals.filter((g) => !g.une || p === last).map((g) => ({ ...g, p }))), steps = jobs.flatMap((j) => j.steps)
  const job = { lang, title: t.n, ask: `${t.q} te demande ${['', 'une chose', 'deux choses', 'trois choses'][jobs.length]}, dans le même code et dans cet ordre.`, asks: jobs.map((j) => j.ask), goals, steps }
  const dossier = Object.assign({}, ...jobs.map((j) => j.fichiers))
  if (Object.keys(dossier).length) job.fichiers = dossier
  if (lang === 'node') return { ...job, depart: jobs[0].depart, sol: jobs[0].monte(uneFois(jobs.map((j) => j.corps).join('\n\n'))), demandes: jobs.flatMap((j) => j.demandes), parts: jobs.flatMap((j, p) => j.demandes.map(() => p)) }
  if (lang === 'sql') return { ...job, seed: jobs[0].seed, table: [...new Map(jobs.flatMap((j) => j.table).map((x) => [x.nom, x])).values()], voir: jobs.map((j) => j.voir).filter(Boolean).join(';\n') || undefined, sol: jobs.map((j) => j.sol.replace(/;?\s*$/, ';')).join('\n\n') }
  // Une ligne donnée au départ (la clé, l'adresse, un import) ne s'écrit qu'une fois.
  const start = [...new Set(jobs.flatMap((j) => (j.depart || '').split(/\n(?![\s\]})])/).map((x) => x.trimEnd()).filter(Boolean)))].join('\n'), had = new Set(), tail = (j) => (j.depart && j.sol.startsWith(j.depart) ? j.sol.slice(j.depart.length) : j.sol).trim().split('\n').filter((l) => !/^import /.test(l) || (!had.has(l) && had.add(l))).join('\n').trim()
  const sol = jobs.map(tail).join('\n\n')
  return { ...job, depart: start && start + '\n\n', sol: start ? start + '\n\n' + sol : sol, melange: jobs.some((j) => j.melange) || /await|\.then|setTimeout/.test(sol) }
}
export function mini(key, n) {
  if (recipes[key]) {
    const l = recipes[key], start = hash(key) % themes.length
    // Le client change à chaque fois, et chaque recette passe par les 24 clients avant d'en revoir un.
    const t = themes[(start + (n % l.length) * 7 + Math.floor(n / l.length) * 5) % themes.length]
    return { lang: 'html', ...l[n % l.length](t, dice(`${key}:${n}`)) }
  }
  if (!code[key]) return together(key, n)
  const l = code[key], t = clients[(hash(key) + (n % l.length) * 7 + Math.floor(n / l.length) * 5) % clients.length]
  return { title: t.n, ...l[n % l.length](t, dice(`${key}:${n}`)) }
}
