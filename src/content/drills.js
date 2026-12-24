// Entraînement : fabrique plein d'exercices autour d'une même leçon.
import { courses, lessonsOf, findLesson, byId } from './index.js'
import extra, { extraTerm } from './extra.js'
import extraQuiz from './quiz.js'
import encore from './encore/index.js'
import buts from './encore/buts.js'
import made1 from './drills.json' with { type: 'json' }
import made2 from './drills2.json' with { type: 'json' }
import { codeWords, domWords } from './lexique.js'

// drills.json vient des exercices des leçons, drills2.json de ceux du dossier encore.
const made = Object.fromEntries([...new Set([...Object.keys(made1), ...Object.keys(made2)])].map((id) => [id, [...(made1[id] || []), ...(made2[id] || [])]]))
const hash = (s) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h }
const pick = (a, n, seed) => a.map((v) => [hash(seed + (v.k ?? v)), v]).sort((x, y) => x[0] - y[0]).slice(0, n).map((x) => x[1])
const shuffle = (a) => { const o = [...a]; for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[o[i], o[j]] = [o[j], o[i]] } return o }

export function extras(id) {
  const lang = findLesson(id).course.lang
  return [...(extra[id] || []).map((x, i) => ({ t: 'code', q: x[0], start: x[1], sol: x[2], hint: x[3], tests: x[4], lang: x[5] || lang, tv: x[6], key: 'x' + i })),
    ...(extraTerm[id] || []).map((x, i) => ({ t: 'term', q: x[0], start: x[1], sol: x[2], hint: x[3], tests: x[4], lang: 'sh', key: 'x' + ((extra[id]?.length || 0) + i) }))]
}
// Les exercices en plus, sur d'autres sujets : gardés pour les séries et les reprises.
export const more = (id) => (findLesson(id).lesson.plus || encore[id] || []).map((x, i) => ({ t: 'code', lang: findLesson(id).course.lang, ...x, key: 'y' + i }))
const code = (s) => s.t === 'code' || s.t === 'term'
// Codes de départ des variantes : ce que le code doit donner est toujours vérifiable.
export function sources(id) {
  const { course, lesson } = findLesson(id)
  const own = lesson.steps.flatMap((s, i) => {
    const lang = s.lang || course.lang
    if (s.t === 'code' || s.t === 'term') return [{ ...s, lang: s.t === 'term' ? 'sh' : lang, key: String(i) }]
    if (s.t === 'info' && s.out && ['js', 'ts', 'py'].includes(lang)) return [{ t: 'code', q: '', goal: s.out, sol: s.code, start: '', tests: [{ say: 'Le bon affichage', out: s.out }], lang, key: String(i) }]
    return []
  })
  return [...own, ...extras(id), ...more(id).filter(code)]
}
const goal = (s, id) => s.but || buts[`${id}#${s.key}`] || (s.goal ? `ce code doit afficher : ${s.goal.split('\n').join(', puis ')}` : s.q[0].toLowerCase() + s.q.slice(1))
const solOf = (s) => (Array.isArray(s.sol) ? s.sol.join('\n') : s.sol)
const infoFor = (id, has, before = 99) => { const { course, lesson } = findLesson(id), l = lesson.steps.map((s, i) => ({ lang: course.lang, ...s, i })).filter((s) => s.t === 'info'); return (has && l.find((s) => s.code?.includes(has))) || l.filter((s) => s.i <= before).pop() || l[0] }

const TRIVIAL = new Set(['=', ':', 'true', 'false', 'True', 'False', '<style>', '<script>', 'px', '|', 'e.target.value'])
export function lessonWords(id) {
  const { course, lesson } = findLesson(id), out = []
  for (const s of lesson.steps) { const code = s.t === 'info' ? s.code : ''; if (code) for (const w of codeWords(code, s.lang || course.lang)) if (!TRIVIAL.has(w.k) && !out.some((o) => o.k === w.k)) out.push(w) }
  return out
}
// Les mots déjà rencontrés dans le cours, jusqu'à cette leçon comprise. Les fausses réponses se prennent là d'abord.
const knownAt = new Map()
// Ce qu'il faut avoir suivi avant : TypeScript s'appuie sur JavaScript.
export const AVANT = { ts: 'js', node: 'js', api: 'node', react: 'js', app: 'react' }
const before = (id, at, all) => (at ? all[at - 1].id : AVANT[findLesson(id).course.id] && lessonsOf(byId(AVANT[findLesson(id).course.id])).at(-1).id)
export function known(id) {
  if (!knownAt.has(id)) { const all = lessonsOf(findLesson(id).course), at = all.findIndex((l) => l.id === id); knownAt.set(id, new Set([...(before(id, at, all) ? known(before(id, at, all)) : []), ...lessonWords(id).map((w) => w.k)])) }
  return knownAt.get(id)
}
const CODEISH = { js: 'js', ts: 'ts', py: 'py', sql: 'sql', sh: 'sh', conf: 'yaml', react: 'react', web: 'html' }
function wordStep(id, kind, w) {
  const seed = id + kind + w.k, others = domWords(w.dom).filter((o) => o.k !== w.k && o.d !== w.d && !TRIVIAL.has(o.k)), same = others.filter((o) => (o.k[0] === '.') === (w.k[0] === '.') && (o.k[0] === '<') === (w.k[0] === '<')), base = { lang: CODEISH[w.dom], ref: `${id}#${kind}:${w.k}`, why: `${w.k} : ${w.d[0].toLowerCase()}${w.d.slice(1)}`, course: infoFor(id, w.k.replace(/[<>=]/g, '') || w.k) }
  if (kind === 'e') return { ...base, t: 'type', q: 'Quel est le résultat ? Écris-le.', code: w.ex[0], ans: w.ex[1], why: `Le résultat est ${w.ex[1]}. ${base.why}` }
  const met = known(id), seen = others.filter((o) => met.has(o.k)), near = same.filter((o) => met.has(o.k)), wide = same.length > 5 ? same : others
  const from = near.length >= 3 ? near : seen.length >= 3 ? seen : null, four = pick([w, ...(from ? pick(from, 3, seed) : [...seen, ...pick(wide.filter((o) => !met.has(o.k)), 3 - seen.length, seed)])], 4, seed + 'z')
  return kind === 'w'
    ? { ...base, t: 'choice', q: `À quoi sert \`${w.k}\` ?`, opts: four.map((o) => o.d), a: four.indexOf(w) }
    : { ...base, t: 'choice', q: `Quel mot du code fait ceci ? « ${w.d.replace(/\.$/, '')} »`, opts: four.map((o) => o.k), a: four.indexOf(w), hideWords: true }
}
const kindsOf = (w) => ['w', 'r', ...(w.ex?.[2] && w.ex[1].length < 26 ? ['e'] : [])]

// « Nouveau : color » au-dessus de chaque explication, dans les cours déjà découpés.
const tagOf = (l, i) => { const w = l.neuf?.[l.steps.slice(0, i).filter((s) => s.t === 'info').length]; return w ? `Nouveau : ${w}` : null }
export function findStep(ref) {
  const cut = ref.indexOf('#'), id = ref.slice(0, cut), key = ref.slice(cut + 1), f = findLesson(id)
  if (!f) return null
  if (/^\d+$/.test(key)) { const s = f.lesson.steps[key]; return s ? { lang: f.course.lang, ...s, ref, neuf: s.t === 'info' ? tagOf(f.lesson, +key) : null, course: s.t === 'info' ? null : infoFor(id, null, +key) } : null }
  if (key[0] === 'q') { const s = extraQuiz[id]?.[key.slice(1)]; return s ? { lang: f.course.lang, ...s, ref, course: infoFor(id) } : null }
  if (key[0] === 'x') { const s = extras(id).find((x) => x.key === key); return s ? { ...s, ref, course: infoFor(id) } : null }
  if (/^y\d/.test(key)) { const s = more(id)[key.slice(1)]; return s ? { ...s, ref, course: infoFor(id) } : null }
  if (/^l:/.test(key)) { const s = sources(id).find((x) => x.key === key.slice(2)), o = s && said(s); return o ? { t: 'type', lang: s.lang, q: 'Qu’affiche ce code ? Écris le résultat.', code: s.sol, ans: o, why: `Il affiche ${o}.`, ref, course: infoFor(id) } : null }
  if (/^[wre]:/.test(key)) { const w = lessonWords(id).find((x) => x.k === key.slice(2)); return w ? wordStep(id, key[0], w) : null }
  if (key[0] === 'a') { const s = f.lesson.steps[key.slice(1)]; return s?.out ? { t: 'type', lang: s.lang || f.course.lang, q: 'Qu’affiche ce code ? Écris le résultat.', code: s.code, ans: s.out, why: `Il affiche ${s.out}.`, ref, course: { lang: f.course.lang, ...s } } : null }
  // c: réparer pour de vrai, dans l'éditeur, une ligne fausse.
  const fix = key.startsWith('c:'), m = (made[id] || []).find((x) => x.k === (fix ? key.slice(2) : key)), src = m && sources(id).find((x) => x.key === m.s)
  if (!src) return null
  const code = solOf(src), base = { ref, lang: src.lang, course: infoFor(id, null, /^\d+$/.test(m.s) ? +m.s : 99) }
  if (m.t === 'fill') {
    let c = code; for (const [i, n] of [...m.at].reverse()) c = c.slice(0, i) + '___' + c.slice(i + n)
    const a = m.at.map(([i, n]) => code.slice(i, i + n)), ws = a.map((x) => domWords().find((w) => [x, '.' + x, `<${x}>`].includes(w.k) && (w.dom === src.lang || CODEISH[w.dom] === src.lang || ['js', 'web', 'conf'].includes(w.dom)))).filter(Boolean)
    return { ...base, t: 'fill', q: `Complète le code. Objectif : ${goal(src, id)}`, code: c, bank: m.bank, a, why: ws.map((w) => `${w.k} : ${w.d}`).join(' ') || `La bonne réponse est ${a.join(', puis ')}.` }
  }
  if (fix) { const l = code.split('\n'); return { ...base, t: 'code', tv: src.tv, q: `Une ligne de ce code est fausse. Trouve-la et répare-la. Objectif : ${goal(src, id)}`, plan: ['Lis le code ligne par ligne.', 'Compare chaque ligne avec l’objectif.', 'Corrige seulement la ligne fausse, puis lance.'], start: l.map((x, i) => (i === m.line - 1 ? m.bad : x)).join('\n'), sol: code, hint: m.why, tests: src.tests } }
  if (m.t === 'bug') { const l = code.split('\n'); return { ...base, t: 'bug', q: `Une ligne est fausse. Laquelle ? Objectif : ${goal(src, id)}`, code: l.map((x, i) => (i === m.line - 1 ? m.bad : x)).join('\n'), line: m.line, why: `${m.why} La bonne ligne est : ${l[m.line - 1].trim()}` } }
  if (m.t === 'order') return { ...base, t: 'order', q: `Remets les lignes dans l’ordre. Objectif : ${goal(src, id)}`, lines: code.split('\n').filter((x) => x.trim()), src, why: 'Chaque ligne se sert de ce que les précédentes ont préparé.' }
  return null
}
// Le texte affiché par une solution, quand il est assez court pour être deviné.
const said = (s) => { const o = s.t === 'code' && ['js', 'ts', 'py'].includes(s.lang) && s.tests.find((t) => typeof t.out === 'string')?.out; return o && !o.includes('\n') && o.length < 30 && s.sol.split('\n').length < 14 ? o : null }
export function pool(id) {
  const { lesson, course } = findLesson(id)
  return {
    words: lessonWords(id).flatMap((w) => kindsOf(w).map((k) => `${id}#${k}:${w.k}`)),
    read: lesson.steps.flatMap((s, i) => (s.t === 'info' && s.out && !s.out.includes('\n') && s.out.length < 30 && ['js', 'ts', 'py'].includes(s.lang || course.lang) ? [`${id}#a${i}`] : [])).concat([...extras(id), ...more(id)].filter(said).map((s) => `${id}#l:${s.key}`)),
    made: (made[id] || []).map((m) => `${id}#${m.k}`),
    fix: (made[id] || []).filter((m) => m.t === 'bug').map((m) => `${id}#c:${m.k}`),
    code: [...lesson.steps.flatMap((s, i) => (s.t === 'code' || s.t === 'term' ? [`${id}#${i}`] : [])), ...[...extras(id), ...more(id).filter(code)].map((x) => `${id}#${x.key}`)],
    quiz: [...lesson.steps.flatMap((s, i) => (['choice', 'fill', 'order', 'bug', 'match', 'type'].includes(s.t) ? [`${id}#${i}`] : [])), ...(extraQuiz[id] || []).map((_, i) => `${id}#q${i}`), ...more(id).filter((x) => !code(x)).map((x) => `${id}#${x.key}`)],
  }
}
// L'exemple dont vient un exercice : un trou, une ligne fausse et le code entier du même exemple comptent pour un seul.
const roots = new Map()
export function rootOf(ref) {
  if (!roots.has(ref)) {
    const cut = ref.indexOf('#'), id = ref.slice(0, cut), k = ref.slice(cut + 1).replace(/^c:/, ''), m = /^[wre]:/.test(k) ? null : (made[id] || []).find((x) => x.k === k)
    roots.set(ref, `${id}#${/^[wre]:/.test(k) ? 'mot:' + k.slice(2) : m ? m.s : k.replace(/^l:|^a(?=\d)/, '')}`)
  }
  return roots.get(ref)
}
const isProject = (id) => findLesson(id).lesson.key === 'projet'
// Tout ce qui existe sur une leçon, et ce qu'il reste à découvrir.
const allOf = (id) => Object.values(pool(id)).flat()
export const fresh = (id, seen = {}) => allOf(id).filter((r) => !seen[r]).length
// Choisit dans l'ordre : jamais vu, puis exemple peu vu, puis vu il y a le plus longtemps. Jamais deux fois le même exemple tant qu'il en reste d'autres.
function picker(id, { seen = {}, recent = {} } = {}) {
  const late = recent[id] || [], uses = {}, used = new Set(), got = []
  for (const r of allOf(id)) if (seen[r]) uses[rootOf(r)] = (uses[rootOf(r)] || 0) + seen[r]
  const score = (r) => [seen[r] || 0, uses[rootOf(r)] || 0, late.lastIndexOf(r) + 1]
  const rank = (l) => shuffle(l).map((r) => [score(r), r]).sort(([a], [b]) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]).map((x) => x[1])
  const add = (r) => { got.push(r); used.add(rootOf(r)) }
  // only : 'new' ne prend que du jamais vu, 'fresh' du jamais vu, même tiré d'un exemple déjà pris dans la série, 'any' accepte tout.
  const take = (l, k, only) => { for (const r of rank(l)) { if (k <= 0) break; if (got.includes(r) || ((only === 'new' || only === 'fresh') && seen[r]) || (only !== 'any' && only !== 'fresh' && used.has(rootOf(r)))) continue; add(r); k-- } return k }
  return { got, take, add }
}
// La leçon : rappel de la précédente, cours et exercices, puis une série sur les mêmes notions.
export function lessonPlan(id, state = {}) {
  const { course, lesson } = findLesson(id), all = lessonsOf(course), at = all.indexOf(lesson), steps = lesson.steps.map((_, i) => findStep(`${id}#${i}`))
  const warm = at > 0 ? (() => { const before = all[at - 1].id, p = pool(before), k = picker(before, state); k.take(p.words, 1); k.take([...p.made, ...p.read], 1); return k.got })().map((r) => ({ ...findStep(r), warm: true })) : []
  if (isProject(id)) return [...warm, ...steps]
  if (state.done?.[id]) return [...warm, ...again(id, steps, state)]
  const p = pool(id), used = new Set(), out = [...warm], met = at > 0 ? known(all[at - 1].id) : new Set()
  steps.forEach((s) => {
    out.push(s)
    if (s.t !== 'info') return
    const w = shuffle(codeWords(s.code, s.lang).filter((x) => !TRIVIAL.has(x.k) && !used.has(x.k))).sort((a, b) => met.has(a.k) - met.has(b.k))[0]
    if (w && lessonWords(id).some((x) => x.k === w.k)) { used.add(w.k); out.push(findStep(`${id}#${shuffle(kindsOf(w))[0]}:${w.k}`)) }
  })
  const by = (t) => shuffle(p.made.filter((r) => findStep(r).t === t)), end = [by('fill')[0], by('bug')[0], by('order')[0], by('fill')[0]].filter((r, i, l) => r && l.indexOf(r) === i)
  return [...out, ...end.map(findStep), ...extras(id).map((x) => findStep(`${id}#${x.key}`))].filter(Boolean)
}
// Leçon refaite : les explications restent, tous les exercices changent.
function again(id, steps, state) {
  const p = pool(id), k = picker(id, state), slots = steps.map((s) => (s.t === 'info' ? null : s.t === 'code' || s.t === 'term' ? 'code' : 'small')), n = { code: 1, small: 6 }
  for (const s of slots) if (s) n[s]++
  const small = [...p.made, ...p.read, ...p.quiz]
  let miss = k.take(p.code, n.code, 'new') + k.take(p.fix, 2, 'new')
  miss += k.take(p.words, 3, 'new') + k.take(small, n.small - 3, 'new')
  miss = k.take([...small, ...p.fix, ...p.words, ...p.code], miss, 'fresh')
  k.take(small, miss)
  const list = k.got.map(findStep).filter(Boolean), code = list.filter((s) => s.t === 'code' || s.t === 'term'), rest = shuffle(list.filter((s) => !code.includes(s)))
  const out = steps.flatMap((s, i) => { const x = slots[i] === null ? s : (slots[i] === 'code' ? code : rest).shift(); return x ? [x] : [] })
  return [...out, ...rest, ...code]
}
// Une série de 10 : au plus 2 exercices ratés à refaire, et le reste jamais vu tant qu'il en reste.
export function series(id, state = {}, n = 10) {
  const p = pool(id), k = picker(id, state), every = [...p.made, ...p.read, ...p.quiz, ...p.words, ...p.code, ...p.fix], miss = new Set(shuffle((state.weak || []).filter((r) => every.includes(r))).slice(0, 2))
  miss.forEach(k.add)
  const left = () => n - k.got.length, some = (l, c, only) => k.take(l, Math.min(c, left()), only)
  // Toujours un peu de vrai code à écrire : un nouvel exercice, et un code à réparer.
  some(p.code, 1, 'new'); some(p.fix, 1, 'new'); if (k.got.length - miss.size < 2) some([...p.code, ...p.fix], 2, 'new')
  some(p.made, 3, 'new'); some(p.read, 1, 'new'); some(p.quiz, 1, 'new'); some(p.words, 2, 'new')
  some([...p.made, ...p.read, ...p.quiz], n, 'new'); some(p.words, 2, 'new'); some(every, n, 'fresh')
  some(every, n); some(every, n, 'any')
  const order = { choice: 0, match: 1, type: 2, fill: 3, order: 4, bug: 5, code: 6, term: 6 }
  return k.got.map((r) => { const s = findStep(r); return s && (miss.has(r) ? { ...s, missed: true } : s) }).filter(Boolean).sort((a, b) => order[a.t] - order[b.t])
}
export const allRefs = () => courses.flatMap((c) => lessonsOf(c).flatMap((l) => Object.values(pool(l.id)).flat()))
