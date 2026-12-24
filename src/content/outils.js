// Pour écrire les leçons des cours de code. Règle : deux nouveautés au plus par leçon (`neuf`), une explication par nouveauté,
// et un exercice ne se sert que de mots déjà vus. `node outils-test/nouveautes.mjs` le contrôle.
export const Q = (q, opts, a, why, code, o) => ({ t: 'choice', q, opts, a, why, code, ...o })
export const M = (q, ...pairs) => ({ t: 'match', q, pairs })
// Trous : dans `code`, les réponses sont entre [[ ]]. `faux` : les autres étiquettes.
export const F = (q, code, faux, why, o) => { const a = [...code.matchAll(/\[\[(.+?)\]\]/g)].map((m) => m[1]); return { t: 'fill', q, code: code.replace(/\[\[.+?\]\]/g, '___'), bank: [...a, ...faux].sort((x, y) => (x < y ? -1 : 1)), a, why, ...o } }
// Ligne fausse : le code juste, la bonne ligne, et ce qui est écrit à la place.
export const B = (q, code, good, bad, why, o) => { const l = code.split('\n'), i = l.findIndex((x) => x.trim() === good); if (i < 0) throw Error(`Ligne introuvable : ${good}`); l[i] = l[i].replace(good, () => bad); return { t: 'bug', q, code: l.join('\n'), line: i + 1, why, ...o } }
// Vérifications écrites court : 'texte affiché', ['ce qu'on dit', /à trouver dans le code/] ou ['ce qu'on dit', 'calcul vrai'].
// Au terminal : ['ce qu'on dit', (s) => vrai ou faux], où s donne le disque (fs), l'endroit (cwd), l'affichage (out) et les commandes tapées (hist).
const list = (t) => t.split('\n').join(', puis ')
export const tests = (l, calc = 'js') => [].concat(l).length === 2 && Array.isArray(l) && typeof l[0] === 'string' && (l[1] instanceof RegExp) ? tests([l], calc) : [].concat(l).map((t) => (typeof t === 'string' ? { say: `Affiche ${list(t)}`, out: t } : !Array.isArray(t) ? t : { say: t[0], ...(typeof t[1] === 'string' ? { [calc]: t[1] } : t[1] instanceof RegExp ? { src: t[1] } : typeof t[1] === 'function' ? { ok: t[1] } : t[1]) }))
// Remettre en ordre : ce que le code affiche permet d'accepter un autre ordre qui marche aussi.
export const O = (q, code, why, dit, o) => ({ t: 'order', q, lines: code.split('\n').filter((x) => x.trim()), ...(dit && { src: { t: 'code', tests: tests(dit) } }), why, ...o })
// Une explication : le code, puis ce qu'il affiche. NA montre d'abord le code sans la nouveauté : [code, ce qu'il affiche].
export const N = (title, simple, text, code, out, ...pas) => ({ t: 'info', title, simple, text, code, out, pas })
export const NA = (title, simple, text, avant, code, out, ...pas) => ({ ...N(title, simple, text, code, out, ...pas), avant })
// Exercices de code. R : la solution remplace le départ. E : la solution est le départ, suivi de ce qu'il faut écrire.
export function cours(banque = {}, calc = 'js') {
  const R = (q, plan, start, sol, hint, t, o) => ({ t: 'code', q, plan, start, sol, hint, tests: tests(t, calc), ...o })
  const E = (q, plan, start, more, hint, t, o) => R(q, plan, start, start + more, hint, t, o)
  // Un exercice d'avant le découpage, repris tel quel ou retouché.
  const X = (ref, o) => { if (!banque[ref]) throw Error(`Exercice introuvable : ${ref}`); return { ...banque[ref], was: ref, ...o } }
  const step = (s) => (typeof s === 'string' ? X(s) : s)
  const L = (id, key, title, neuf, steps, plus = []) => ({ id, key, title, neuf, steps: steps.map(step), plus: plus.map(step) })
  return { R, E, X, L }
}
export const chapitres = (cours, ...l) => l.map(([id, title, level, lessons]) => ({ id: `${cours}/${id}`, title, level, lessons }))
