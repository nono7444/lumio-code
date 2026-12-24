// Réunit deux progressions parties du même point. `base` est ce que les deux appareils avaient en commun la dernière fois :
// ce qu'un seul a changé est gardé tel quel, et on ne choisit que si les deux ont touché à la même chose.
export const same = (a, b) => a === b || JSON.stringify(a) === JSON.stringify(b)
// Le son est un réglage de l'appareil. La version du contenu est gérée à part.
const LOCAL = ['sound', 'v']
const pick = (b, l, r, both) => (same(l, r) || same(r, b) ? l : same(l, b) ? r : both(l, r, b))
const map = (b, l, r, both) => {
  const out = {}
  for (const k of new Set([...Object.keys(l || {}), ...Object.keys(r || {})])) {
    const v = pick(b?.[k], l?.[k], r?.[k], (x, y, z) => (x === undefined ? y : y === undefined ? x : both(x, y, z)))
    if (v !== undefined) out[k] = v
  }
  return out
}
const max = (x, y) => Math.max(x, y), mine = (x) => x
const newer = (x, y) => ((y?.when || 0) > (x?.when || 0) ? y : x)
const days = (d) => { const [a, b, c] = String(d).split('-'); return a * 400 + b * 32 + +c || 0 }
// Même leçon des deux côtés : on reprend à l'étape la plus avancée.
const pause = (x, y) => (same(x.refs, y.refs) && x.at !== y.at ? (x.at > y.at ? x : y) : newer(x, y))
const list = (b, l, r) => { const was = new Set(b), a = new Set(l), c = new Set(r); return [...new Set([...(l || []), ...(r || [])])].filter((x) => (was.has(x) ? a.has(x) && c.has(x) : true)) }

export function merge(base, l, r, first) {
  // Compteurs : on ajoute ce que chacun a gagné. À la première rencontre, on garde le plus grand.
  const sum = (x, y, z) => (first ? Math.max(x, y) : Math.max(0, x + y - (z || 0)))
  const out = { ...l }
  for (const k of new Set([...Object.keys(l), ...Object.keys(r)])) {
    if (LOCAL.includes(k)) continue
    out[k] = pick(base[k], l[k], r[k], (x, y) => (x === undefined ? y : y === undefined ? x : x))
  }
  const m = (k, both) => { out[k] = map(base[k], l[k], r[k], both) }
  m('done', max); m('series', max); m('open', mine); m('diplomas', mine); m('seen', sum); m('pauses', pause); m('studio', mine); m('fs', mine)
  m('recent', (x, y) => [...new Set([...y, ...x])].slice(-60))
  m('minis', (x, y) => { const a = (y.n ?? -1) > (x.n ?? -1) ? y : x; return { ...a, won: Math.max(+x.won || 0, +y.won || 0) } })
  out.pauses = Object.fromEntries(Object.entries(out.pauses).sort((a, b) => b[1].when - a[1].when).slice(0, 12))
  out.weak = list(base.weak, l.weak, r.weak)
  out.sparks = pick(base.sparks, l.sparks || 0, r.sparks || 0, sum)
  out.project = pick(base.project, l.project, r.project, (x, y) => ({ ...((y?.step || 0) > (x?.step || 0) ? y : x), finished: !!(x?.finished || y?.finished) }))
  // Ces valeurs vont par deux : elles viennent du même appareil.
  const pair = (keys, both) => { const g = (s) => keys.map((k) => s[k]), v = pick(g(base), g(l), g(r), both); keys.forEach((k, i) => { out[k] = v[i] }) }
  pair(['last', 'streak'], (x, y) => (days(x[0]) === days(y[0]) ? [x[0], Math.max(x[1], y[1])] : days(y[0]) > days(x[0]) ? y : x))
  pair(['cells', 'cellAt'], (x, y) => (first && y[0] > x[0] ? y : x))
  if (!(out.cwd === '/' || out.cwd in out.fs || Object.keys(out.fs).some((k) => k.startsWith(out.cwd + '/')))) out.cwd = l.cwd in out.fs ? l.cwd : r.cwd in out.fs ? r.cwd : '/'
  out.here = pick(base.here, l.here, r.here, newer)
  return out
}
export function diff(base, s) {
  const out = {}
  for (const [k, v] of Object.entries(s)) if (k !== 'sound' && !same(base?.[k], v)) out[k] = v
  return out
}
