import banque from './banque.js'
import { cours, tests, N as Info, NA as Info2 } from '../outils.js'
export * from '../outils.js'
export const { R, X, L } = cours(banque)
export const H = '/home/lumio', A = H + '/app'
// Un disque d'exercice : ['films/', 'notes.txt', ['prix.txt', 'pain 2\n']]. Un nom qui finit par / est un dossier.
export const disque = (l = [], base = H) => Object.fromEntries(l.map((x) => (Array.isArray(x) ? [`${base}/${x[0]}`, x[1]] : x.endsWith('/') ? [`${base}/${x.slice(0, -1)}`, null] : [`${base}/${x}`, 'x'])))
// Un projet déjà suivi par Git : une première photo contient index.js. `apres` : ce qui s'est passé ensuite.
export const depot = (l = [], apres = []) => ({ cwd: A, fs: { [A]: null, ...disque(['index.js', ...l], A) }, setup: ['git init', 'git add index.js', 'git commit -m "Départ"', ...apres] })
export const projet = (l = []) => ({ cwd: A, fs: { [A]: null, ...disque(l, A) } })
const debut = (d) => (Array.isArray(d) ? { fs: disque(d) } : d)
// Explication : `sur` est le disque de départ. jouer.cjs lance vraiment les commandes et compare avec ce qui est montré.
export const N = (title, simple, text, sur, code, out, ...pas) => ({ ...Info(title, simple, text, code, out, ...pas), sur: debut(sur) })
export const NA = (title, simple, text, sur, avant, code, out, ...pas) => ({ ...Info2(title, simple, text, avant, code, out, ...pas), sur: debut(sur) })
// Exercice de terminal : le disque de départ, puis les commandes attendues.
export const T = (q, plan, start, sol, hint, t, o) => ({ t: 'term', q, plan, start: debut(start), sol, hint, tests: tests(t), ...o })
export const fichier = (s, p) => s.fs[`${H}/${p}`]
export const la = (p) => (s) => `${H}/${p}` in s.fs
export const dans = (p) => (s) => s.cwd === (p ? `${H}/${p}` : H)
export const photo = (s, b = 'main') => s.repo.commits[s.repo.branches[b]].files
