// Entraînement : fabrique plein d'exercices autour d'une même leçon.
import { courses, lessonsOf, findLesson } from './index.js'
import extra, { extraTerm } from './extra.js'
import extraQuiz from './quiz.js'
import made from './drills.json' with { type: 'json' }
import { codeWords, domWords } from './lexique.js'

const hash = (s) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h }
const pick = (a, n, seed) => a.map((v) => [hash(seed + (v.k ?? v)), v]).sort((x, y) => x[0] - y[0]).slice(0, n).map((x) => x[1])
const shuffle = (a) => { const o = [...a]; for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[o[i], o[j]] = [o[j], o[i]] } return o }

export function extras(id) {
  const lang = findLesson(id).course.lang
  return [...(extra[id] || []).map((x, i) => ({ t: 'code', q: x[0], start: x[1], sol: x[2], hint: x[3], tests: x[4], lang: x[5] || lang, tv: x[6], key: 'x' + i })),
    ...(extraTerm[id] || []).map((x, i) => ({ t: 'term', q: x[0], start: x[1], sol: x[2], hint: x[3], tests: x[4], lang: 'sh', key: 'x' + ((extra[id]?.length || 0) + i) }))]
}
// Codes de départ des variantes : ce que le code doit donner est toujours vérifiable.
export function sources(id) {
  const { course, lesson } = findLesson(id)
  const own = lesson.steps.flatMap((s, i) => {
    const lang = s.lang || course.lang
    if (s.t === 'code' || s.t === 'term') return [{ ...s, lang: s.t === 'term' ? 'sh' : lang, key: String(i) }]
    if (s.t === 'info' && s.out && ['js', 'ts', 'py'].includes(lang)) return [{ t: 'code', q: '', goal: s.out, sol: s.code, start: '', tests: [{ say: 'Le bon affichage', out: s.out }], lang, key: String(i) }]
    return []
  })
  return [...own, ...extras(id)]
}
const goal = (s) => (s.goal ? `ce code doit afficher : ${s.goal.split('\n').join(', puis ')}` : s.q[0].toLowerCase() + s.q.slice(1))
const solOf = (s) => (Array.isArray(s.sol) ? s.sol.join('\n') : s.sol)
const infoFor = (id, has, before = 99) => { const { course, lesson } = findLesson(id), l = lesson.steps.map((s, i) => ({ lang: course.lang, ...s, i })).filter((s) => s.t === 'info'); return (has && l.find((s) => s.code?.includes(has))) || l.filter((s) => s.i <= before).pop() || l[0] }

const TRIVIAL = new Set(['=', ':', 'true', 'false', 'True', 'False', '<style>', '<script>', 'px', '|', 'e.target.value'])
export function lessonWords(id) {
  const { course, lesson } = findLesson(id), out = []
  for (const s of lesson.steps) { const code = s.t === 'info' ? s.code : ''; if (code) for (const w of codeWords(code, s.lang || course.lang)) if (!TRIVIAL.has(w.k) && !out.some((o) => o.k === w.k)) out.push(w) }
  return out
}
const CODEISH = { js: 'js', ts: 'ts', py: 'py', sql: 'sql', sh: 'sh', conf: 'yaml', react: 'react', web: 'html' }
function wordStep(id, kind, w) {
  const seed = id + kind + w.k, others = domWords(w.dom).filter((o) => o.k !== w.k && o.d !== w.d && !TRIVIAL.has(o.k)), same = others.filter((o) => (o.k[0] === '.') === (w.k[0] === '.') && (o.k[0] === '<') === (w.k[0] === '<')), base = { lang: CODEISH[w.dom], ref: `${id}#${kind}:${w.k}`, why: `${w.k} : ${w.d[0].toLowerCase()}${w.d.slice(1)}`, course: infoFor(id, w.k.replace(/[<>=]/g, '') || w.k) }
  if (kind === 'e') return { ...base, t: 'type', q: 'Quel est le résultat ? Écris-le.', code: w.ex[0], ans: w.ex[1], why: `Le résultat est ${w.ex[1]}. ${base.why}` }
  const four = pick([w, ...pick(same.length > 5 ? same : others, 3, seed)], 4, seed + 'z')
  return kind === 'w'
    ? { ...base, t: 'choice', q: `À quoi sert \`${w.k}\` ?`, opts: four.map((o) => o.d), a: four.indexOf(w) }
    : { ...base, t: 'choice', q: `Quel mot du code fait ceci ? « ${w.d.replace(/\.$/, '')} »`, opts: four.map((o) => o.k), a: four.indexOf(w), hideWords: true }
}
const kindsOf = (w) => ['w', 'r', ...(w.ex?.[2] && w.ex[1].length < 26 ? ['e'] : [])]

export function findStep(ref) {
  const cut = ref.indexOf('#'), id = ref.slice(0, cut), key = ref.slice(cut + 1), f = findLesson(id)
  if (!f) return null
  if (/^\d+$/.test(key)) { const s = f.lesson.steps[key]; return s ? { lang: f.course.lang, ...s, ref, course: s.t === 'info' ? null : infoFor(id, null, +key) } : null }
  if (key[0] === 'q') { const s = extraQuiz[id]?.[key.slice(1)]; return s ? { lang: f.course.lang, ...s, ref, course: infoFor(id) } : null }
  if (key[0] === 'x') { const s = extras(id).find((x) => x.key === key); return s ? { ...s, ref, course: infoFor(id) } : null }
  if (/^[wre]:/.test(key)) { const w = lessonWords(id).find((x) => x.k === key.slice(2)); return w ? wordStep(id, key[0], w) : null }
  if (key[0] === 'a') { const s = f.lesson.steps[key.slice(1)]; return s?.out ? { t: 'type', lang: s.lang || f.course.lang, q: 'Qu’affiche ce code ? Écris le résultat.', code: s.code, ans: s.out, why: `Il affiche ${s.out}.`, ref, course: { lang: f.course.lang, ...s } } : null }
  const m = (made[id] || []).find((x) => x.k === key), src = m && sources(id).find((x) => x.key === m.s)
  if (!src) return null
  const code = solOf(src), base = { ref, lang: src.lang, course: infoFor(id, null, /^\d+$/.test(m.s) ? +m.s : 99) }
  if (m.t === 'fill') {
    let c = code; for (const [i, n] of [...m.at].reverse()) c = c.slice(0, i) + '___' + c.slice(i + n)
    const a = m.at.map(([i, n]) => code.slice(i, i + n)), ws = a.map((x) => domWords().find((w) => [x, '.' + x, `<${x}>`].includes(w.k) && (w.dom === src.lang || CODEISH[w.dom] === src.lang || ['js', 'web', 'conf'].includes(w.dom)))).filter(Boolean)
    return { ...base, t: 'fill', q: `Complète le code. Objectif : ${goal(src)}`, code: c, bank: m.bank, a, why: ws.map((w) => `${w.k} : ${w.d}`).join(' ') || `La bonne réponse est ${a.join(', puis ')}.` }
  }
  if (m.t === 'bug') { const l = code.split('\n'); return { ...base, t: 'bug', q: `Une ligne est fausse. Laquelle ? Objectif : ${goal(src)}`, code: l.map((x, i) => (i === m.line - 1 ? m.bad : x)).join('\n'), line: m.line, why: `${m.why} La bonne ligne est : ${l[m.line - 1].trim()}` } }
  if (m.t === 'order') return { ...base, t: 'order', q: `Remets les lignes dans l’ordre. Objectif : ${goal(src)}`, lines: code.split('\n').filter((x) => x.trim()), src, why: 'Chaque ligne se sert de ce que les précédentes ont préparé.' }
  return null
}
export function pool(id) {
  const { lesson, course } = findLesson(id)
  return {
    words: lessonWords(id).flatMap((w) => kindsOf(w).map((k) => `${id}#${k}:${w.k}`)),
    read: lesson.steps.flatMap((s, i) => (s.t === 'info' && s.out && !s.out.includes('\n') && s.out.length < 30 && ['js', 'ts', 'py'].includes(s.lang || course.lang) ? [`${id}#a${i}`] : [])),
    made: (made[id] || []).map((m) => `${id}#${m.k}`),
    code: [...lesson.steps.flatMap((s, i) => (s.t === 'code' || s.t === 'term' ? [`${id}#${i}`] : [])), ...extras(id).map((x) => `${id}#${x.key}`)],
    quiz: [...lesson.steps.flatMap((s, i) => (['choice', 'fill', 'order', 'bug', 'match', 'type'].includes(s.t) ? [`${id}#${i}`] : [])), ...(extraQuiz[id] || []).map((_, i) => `${id}#q${i}`)],
  }
}
const isProject = (id) => findLesson(id).lesson.key === 'projet'
// La leçon : rappel de la précédente, cours et exercices, puis une série sur les mêmes notions.
export function lessonPlan(id) {
  const { course, lesson } = findLesson(id), all = lessonsOf(course), at = all.indexOf(lesson), steps = lesson.steps.map((_, i) => findStep(`${id}#${i}`))
  const warm = at > 0 ? (() => { const p = pool(all[at - 1].id), w = shuffle(p.words), m = shuffle([...p.made, ...p.read]); return [w[0], m[0] || w[1]] })().filter(Boolean).map((r) => ({ ...findStep(r), warm: true })) : []
  if (isProject(id)) return [...warm, ...steps]
  const p = pool(id), used = new Set(), out = [...warm]
  steps.forEach((s, i) => {
    out.push(s)
    if (s.t !== 'info') return
    const w = shuffle(codeWords(s.code, s.lang).filter((x) => !TRIVIAL.has(x.k) && !used.has(x.k)))[0]
    if (w && lessonWords(id).some((x) => x.k === w.k)) { used.add(w.k); out.push(findStep(`${id}#${shuffle(kindsOf(w))[0]}:${w.k}`)) }
  })
  const by = (t) => shuffle(p.made.filter((r) => findStep(r).t === t))
  const more = [by('fill')[0], by('bug')[0], by('order')[0], by('fill')[0]].filter((r, i, l) => r && l.indexOf(r) === i)
  return [...out, ...more.map(findStep), ...extras(id).map((x) => findStep(`${id}#${x.key}`))].filter(Boolean)
}
// Une série de 10 : d'abord ce qui a été raté, puis ce qui a été le moins vu.
export function series(id, { weak = [], seen = {} } = {}, n = 10) {
  const p = pool(id), rank = (l) => shuffle(l).sort((a, b) => (weak.includes(b) - weak.includes(a)) || (seen[a] || 0) - (seen[b] || 0)), got = []
  const take = (l, k) => { for (const r of rank(l)) { if (k <= 0) break; if (!got.includes(r)) { got.push(r); k-- } } }
  take(p.words, 3); take(p.read, 1); take(p.quiz, 1); take(p.made, 3); take(p.code, 2)
  if (got.length < n) take([...p.made, ...p.words, ...p.quiz, ...p.code], n - got.length)
  const order = { choice: 0, match: 1, type: 2, fill: 3, order: 4, bug: 5, code: 6, term: 6 }
  return got.map(findStep).filter(Boolean).sort((a, b) => order[a.t] - order[b.t])
}
export const allRefs = () => courses.flatMap((c) => lessonsOf(c).flatMap((l) => Object.values(pool(l.id)).flat()))
