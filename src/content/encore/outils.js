// Pour écrire les exercices en plus sans se répéter.
// E : la solution est le code de départ, suivi de ce qu'il faut ajouter. R : la solution remplace le départ.
export const R = (q, plan, start, sol, hint, tests, o) => ({ q, plan, start, sol, hint, tests, ...o })
export const E = (q, plan, start, more, hint, tests, o) => R(q, plan, start, start + more, hint, tests, o)
const list = (t) => t.split('\n').join(', puis ')
export const out = (t) => ({ say: `Affiche ${list(t)}`, out: t })
export const js = (say, x) => ({ say, js: x })
export const py = (say, x) => ({ say, py: x })
export const src = (say, x) => ({ say, src: x })
export const dom = (say, x) => ({ say, dom: x })
export const ui = (say, x) => ({ say, ui: x })
// HTML et CSS : un texte, un nombre d'éléments, un réglage.
export const txt = (say, sel, re) => dom(say, (c) => re.test(c.text(sel)))
export const nb = (say, sel, n) => dom(say, (c) => c.all(sel).length === n)
export const css = (say, sel, p, re) => dom(say, (c) => re.test(c.prop(sel, p) || (p === 'background' ? c.prop(sel, 'background-color') : '')))
export const pg = (style, html) => `<style>\n${style}\n</style>\n${html}`
