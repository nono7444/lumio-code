import { byId } from './index.js'
import { codeWords } from './lexique.js'

// Fiche de révision d'un chapitre. Rien n'est écrit ici : tout est tiré des leçons du chapitre.
// Une leçon ajoutée, coupée en deux ou déplacée change donc sa fiche toute seule.

// Cours à connaître avant : leurs mots ne sont pas présentés comme nouveaux.
const BEFORE = { js: ['html'], ts: ['js'], node: ['js'], data: ['js', 'term'], api: ['js'], react: ['html', 'js'], app: ['html', 'js', 'react'] }
const OBVIOUS = new Set(['true', 'false', 'True', 'False', 'px'])
const wid = (w) => `${w.dom}:${w.k}`
const codeOf = (s) => (s.t === 'info' ? s.code : s.t === 'code' ? s.sol : s.t === 'term' ? s.sol.join('\n') : s.t === 'match' ? s.pairs.map((p) => p[0]).join('\n') : '')
function wordsIn(lesson, course) {
  const out = new Map()
  for (const s of lesson.steps) for (const w of codeWords(codeOf(s), s.t === 'term' ? 'sh' : s.lang || course.lang)) if (!OBVIOUS.has(w.k) && !out.has(wid(w))) out.set(wid(w), w)
  return [...out.values()]
}
// Pour chaque mot d'un cours, la leçon où il apparaît en premier.
const homes = new Map()
function homesOf(course) {
  if (!homes.has(course.id)) {
    const m = new Map()
    course.chapters.forEach((ch, at) => ch.lessons.forEach((l) => wordsIn(l, course).forEach((w) => { if (!m.has(wid(w))) m.set(wid(w), { course, at, lesson: l.id }) })))
    homes.set(course.id, m)
  }
  return homes.get(course.id)
}
const isProject = (l) => l.key === 'projet'
const knownBefore = (course, w) => { for (const id of BEFORE[course.id] || []) { const h = homesOf(byId(id)).get(wid(w)); if (h) return h } }

export function fiche(courseId, at) {
  const course = byId(courseId), chapter = course.chapters[at], mine = homesOf(course)
  const lessons = chapter.lessons.filter((l) => !isProject(l)).map((l) => ({
    id: l.id, title: l.title,
    ideas: l.steps.filter((s) => s.t === 'info').map((s) => ({ ...s, lang: s.lang || course.lang })),
    words: wordsIn(l, course).filter((w) => mine.get(wid(w)).lesson === l.id && !knownBefore(course, w)),
  }))
  const traps = chapter.lessons.flatMap((l) => l.steps.filter((s) => s.t === 'bug').map((s) => ({ id: l.id, code: s.code.split('\n')[s.line - 1].trim(), why: s.why, lang: s.lang || course.lang })))
  // Un projet n'apprend rien de nouveau : sa fiche rassemble les mots à réutiliser, rangés par chapitre.
  const tools = []
  for (const l of chapter.lessons.filter(isProject)) for (const w of wordsIn(l, course)) {
    const h = knownBefore(course, w) || mine.get(wid(w)), fresh = h.course === course && h.at === at
    const key = fresh ? 'new' : h.course === course ? `${course.id}/${h.at}` : h.course.id
    let g = tools.find((x) => x.key === key)
    if (!g) tools.push(g = { key, title: fresh ? 'Les mots nouveaux' : h.course === course ? course.chapters[h.at].title : `Cours ${h.course.name}`, at: !fresh && h.course === course ? h.at : null, rank: fresh ? 99 : h.course === course ? h.at : 100, words: [] })
    if (!g.words.some((x) => wid(x) === wid(w))) g.words.push(w)
  }
  return { course, chapter, lessons, traps, tools: tools.sort((a, b) => a.rank - b.rank) }
}
