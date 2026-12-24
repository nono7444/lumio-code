// Contrôle la règle « pas plus de deux nouveautés par leçon ».   node outils-test/nouveautes.mjs [html]
// Pour chaque leçon : les mots du code qui apparaissent pour la première fois doivent être ceux annoncés dans `neuf`,
// et aucun exercice (même une fausse réponse) ne se sert d'un mot pas encore vu.
import { courses, lessonsOf } from '../src/content/index.js'
import { pool, findStep, extras, more } from '../src/content/drills.js'

// Ce qu'une nouveauté annoncée recouvre, quand ce n'est pas le mot lui-même.
const COUVRE = {
  'la règle { }': ['<style>', '{ }'], body: ['sel body'], '<img src>': ['<img>', 'src'], class: ['class', '.nom'], 'for et id': ['for', 'id'],
  'display: flex': ['display', 'flex'], 'display: grid': ['grid', 'grid-template-columns'], 'display: none': ['none'], 'lien vers #nom': [],
  '--nom': ['--nom', ':root'], '#nom en CSS': ['#nom'], 'la plus précise gagne': [], '@keyframes': ['@keyframes', 'from', 'to'], animation: ['animation'],
  'scale()': ['transform', 'scale()'], 'rotate()': ['rotate()', 'deg'], transition: ['transition', 's'], 'container-type': ['container-type'], 'font-size': ['font-size', 'px'],
  '<input>': ['<input>', 'type', 'type="text"'], 'prefers-reduced-motion': ['prefers-reduced-motion'], 'justify-content': ['justify-content', 'space-between'], border: ['border', 'solid'], 'min-height': ['min-height'],
}
// Tous les mots d'un bout de code HTML et CSS. Une balise, un attribut, un réglage, une condition, une fonction, une unité.
const PROPS = /(?<![\w-])(color|background|padding|margin|border-radius|border|font-size|display|gap|justify-content|align-items|flex-direction|grid-template-columns|aspect-ratio|min-height|min-width|max-width|opacity|transform|transition|animation|container-type|prefers-reduced-motion|[a-z]+(?:-[a-z]+)+|width|height|position|inset|top|left|bottom|right|overflow|content|cursor)\s*(?=:(?!hover|active|checked|has|not))/g
export function tokens(code) {
  const T = new Set(), css = [...code.matchAll(/<style>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n') || (/^\s*</.test(code) ? '' : code), html = code.replace(/<style>[\s\S]*?<\/style>/g, (m) => (T.add('<style>'), ''))
  if (html !== css) for (const m of html.matchAll(/<([a-z]\w*)([^>]*)>/g)) { if (m[1] !== 'fin') T.add(`<${m[1]}>`); for (const a of m[2].matchAll(/([\w-]+)="([^"]*)"/g)) { T.add(a[1]); if (a[1] === 'type') T.add(`type="${a[2]}"`) } }
  if (css) {
    if (/[{}]/.test(css)) T.add('{ }')
    for (const m of css.matchAll(PROPS)) T.add(m[1])
    for (const m of css.matchAll(/@[\w-]+/g)) T.add(m[0])
    for (const m of css.matchAll(/:(hover|active|checked|has|not|root)\b/g)) T.add(/has|not/.test(m[1]) ? `:${m[1]}()` : ':' + m[1])
    for (const m of css.matchAll(/([a-z][\w-]*)\(/g)) if (!/^(has|not)$/.test(m[1])) T.add(m[1] + '()')
    for (const m of css.matchAll(/(?<![\w#-])-?[\d.]+(px|fr|vw|vh|deg|s|%|em|rem)\b/g)) T.add(m[1])
    for (const m of css.matchAll(/\b(flex|grid|none|block|infinite|auto-fit|space-between|solid)(?=[\s;,)}])(?!-)/g)) T.add(m[1])
    if (/(^|[\s},])\.[a-z]/.test(css)) T.add('.nom'); if (/(^|[\s},])#[a-z][\w-]*\s*[{:]/.test(css)) T.add('#nom'); if (/&/.test(css)) T.add('&'); if (/--[a-z]/.test(css)) T.add('--nom')
    for (const m of css.matchAll(/(^|[\s},])(body|from|to)\s*\{/g)) T.add(m[2] === 'body' ? 'sel body' : m[2])
  }
  return T
}
const codesOf = (s) => [s.t === 'fill' ? '' : s.code, s.avant, s.start, s.sol, s.t === 'fill' ? s.a.reduce((c, a) => c.replace('___', () => a), s.code) : '', s.lines?.join('\n'), ...(s.t === 'match' ? s.pairs.map((p) => p[0]) : []), ...(s.t === 'choice' ? s.opts.filter((o) => /[<{:=]/.test(o) && !/ (veut|que|la) /.test(o)) : [])].filter((x) => typeof x === 'string' && x)
// Les mots nus proposés dans les étiquettes : seulement ceux qui existent vraiment.
const REELS = new Set('header footer main nav section article form label input button img a p h1 h2 ul li b div href src alt class id for type placeholder color background padding margin border border-radius font-size display flex grid gap justify-content align-items flex-direction column repeat minmax auto-fit clamp aspect-ratio min-height min-width max-width @media @container container-type var transition transform animation opacity @keyframes scale rotate :hover :active :checked :has :not span script fr vw vh body infinite'.split(' '))
const nu = (w) => { const t = w.replace(/^</, '').replace(/>$/, '').replace(/\($/, ''); return REELS.has(t) ? t : null }
const connait = (seen, t) => seen.has(t) || seen.has(`<${t}>`) || seen.has(t + '()') || (t === 'body' && seen.has('sel body')) || (t === 'column' && seen.has('flex-direction'))
let bad = 0
const say = (...x) => { bad++; console.log(...x) }
for (const c of courses.filter((c) => c.chapters[0].lessons[0].neuf && (!process.argv[2] || c.id === process.argv[2]))) {
  const seen = new Set(['checked'])
  for (const l of lessonsOf(c)) {
    if (l.neuf.length > 2) say(l.id, 'plus de deux nouveautés')
    const infos = l.steps.filter((s) => s.t === 'info')
    if (l.neuf.length && infos.length < l.neuf.length) say(l.id, 'une nouveauté sans explication')
    const now = new Set(), fresh = new Set(l.neuf.flatMap((n) => COUVRE[n] || [n]))
    // Dans l'ordre des étapes : la première nouveauté, puis la deuxième.
    let k = -1; const taught = new Set(seen)
    for (const [i, s] of l.steps.entries()) {
      if (s.t === 'info') { k++; for (const t of l.neuf[k] ? COUVRE[l.neuf[k]] || [l.neuf[k]] : []) taught.add(t) }
      for (const code of codesOf(s)) for (const t of tokens(code)) { if (!taught.has(t) && !((s.t === 'info' || i < 2) && fresh.has(t))) say(`${l.id}#${i}`, s.t, 'mot pas encore vu :', t); if (!seen.has(t)) now.add(t) }
      for (const w of s.bank || []) { const t = nu(w); if (t && !connait(taught, t)) say(`${l.id}#${i}`, 'étiquette pas encore vue :', w) }
    }
    for (const t of fresh) if (!now.has(t) && !seen.has(t)) say(l.id, 'annoncé mais jamais montré :', t)
    fresh.forEach((t) => seen.add(t))
    for (const s of more(l.id)) for (const code of codesOf(s)) for (const t of tokens(code)) if (!seen.has(t)) say(`${l.id}#${s.key}`, 'mot pas encore vu :', t)
    const P = pool(l.id)
    for (const r of P.made) { const s = findStep(r); if (!s) { say(r, 'introuvable'); continue } for (const code of codesOf(s)) for (const t of tokens(code)) if (!seen.has(t)) say(r, 'mot pas encore vu :', t); for (const w of s.bank || []) { const t = nu(w); if (t && !connait(seen, t)) say(r, 'étiquette pas encore vue :', w) } }
    if (process.argv.includes('--liste')) console.log(l.id.padEnd(9), l.title.padEnd(36), l.neuf.join(' + ').padEnd(44), l.steps.length, '+', (l.plus || []).length, '+', P.made.length)
  }
  console.log(c.name, ':', lessonsOf(c).length, 'leçons,', bad, 'à revoir')
}
// Les cours pas encore découpés : combien de mots nouveaux par leçon ?
if (process.argv.includes('--reste')) {
  const { codeWords } = await import('../src/content/lexique.js')
  for (const c of courses.filter((c) => !c.chapters[0].lessons[0].neuf)) {
    const seen = new Set(), n = lessonsOf(c).map((l) => { const w = l.steps.flatMap((s) => codeWords([s.code, s.sol && [].concat(s.sol).join('\n')].filter(Boolean).join('\n'), s.t === 'term' ? 'sh' : s.lang || c.lang)).map((x) => x.k).filter((k) => !seen.has(k)); const u = [...new Set(w)]; u.forEach((k) => seen.add(k)); return [l.id, u.length] })
    console.log(c.name.padEnd(28), n.filter(([, k]) => k > 2).length, 'leçons sur', n.length, 'ont plus de deux nouveautés. Total', n.reduce((a, [, k]) => a + k, 0), '| max', Math.max(...n.map((x) => x[1])))
  }
}
process.exitCode = bad ? 1 : 0
