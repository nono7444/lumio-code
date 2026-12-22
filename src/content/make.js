// Raccourcis pour écrire les leçons.
export const I = (title, text, code, out) => ({ t: 'info', title, text, code, ...(out === true ? { view: true } : { out }) })
export const Q = (q, opts, a, why, code) => ({ t: 'choice', q, opts, a, why, code })
export const F = (q, code, bank, a, why) => ({ t: 'fill', q, code, bank, a, why })
export const O = (q, lines, why) => ({ t: 'order', q, lines, why })
export const B = (q, code, line, why) => ({ t: 'bug', q, code, line, why })
export const M = (q, pairs) => ({ t: 'match', q, pairs })
export const C = (q, start, sol, hint, tests) => ({ t: 'code', q, start, sol, hint, tests })
export const L = (id, key, title, steps) => ({ id, key, title, steps })
export const T = (q, start, sol, hint, tests) => ({ t: 'term', q, start, sol, hint, tests })
export const as = (lang, step, more) => ({ ...step, lang, ...more })
export const H = '/home/lumio'
