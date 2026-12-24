// Contrôle les mini-projets : chaque leçon en a, et aucun ne se sert d'un mot pas encore vu.   node outils-test/minis.mjs
process.argv[2] = 'aucun' // pour ne prendre que l'outil, sans lancer le contrôle des leçons
const { tokens } = await import('./nouveautes.mjs')
const { courses, lessonsOf, findLesson } = await import('../src/content/index.js')
const { mini, hasMini, chapterKey } = await import('../src/content/mini.js')
const course = courses[0], seen = new Set(); let bad = 0
const say = (...x) => { bad++; console.log(...x) }
const check = (key) => {
  if (!hasMini(key)) return say(key, 'sans mini-projet')
  const said = new Set(), neuf = new Set(); let first = 0
  for (let n = 0; n < 200; n++) {
    const x = mini(key, n), id = x.goals.map((g) => g.say).join('|')
    if (said.has(id)) first ||= n
    said.add(id)
    for (const t of tokens(x.sol)) if (!seen.has(t) && !neuf.has(t)) { neuf.add(t); say(key, 'mot pas encore vu :', t) }
  }
  console.log(key.padEnd(18), 'premier doublon', first || 'après 200', '| points', Math.max(...Array.from({ length: 40 }, (_, n) => mini(key, n).goals.length)))
}
course.chapters.forEach((ch, i) => {
  for (const l of ch.lessons) {
    for (const s of l.steps) for (const c of [s.code, s.sol, s.avant]) if (typeof c === 'string') for (const t of tokens(c)) seen.add(t)
    if (l.key !== 'projet') check(l.id)
  }
  check(chapterKey(course, i))
})
console.log(bad, 'à revoir'); process.exitCode = bad ? 1 : 0
