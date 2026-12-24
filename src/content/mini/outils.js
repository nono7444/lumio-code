// Pour écrire les mini-projets de code. Une recette reçoit un client (t) et des tirages (r), et rend une commande :
// J(demande, solution, étapes, points à vérifier, plus). Ce que le programme doit afficher n'est jamais écrit à la main :
// l'appli lance la solution, puis compare. Un point : ['ce qu'on veut', ce qui le prouve].
//   une forme /…/ cherche dans le code ; un texte est du code qui doit être vrai (`js`, ou `py` en Python).
// `node outils-test/minis.mjs` contrôle les mots, `node outils-test/minis.cjs` lance toutes les solutions.
// Dans un texte, ¤code¤ s'écrit en police de code.
const mots = (s) => s.replace(/¤/g, '`')
import { plat } from './clients.js'
export { plat }
// Le nom d'une chose, au singulier et sans accent : « une boisson » donne boisson.
export const seul = (t) => plat(t.un.split(' ')[1])
export const but = (lang) => (g) => (Array.isArray(g) ? { say: g[0], ...(g[1] instanceof RegExp ? { src: g[1] } : typeof g[1] === 'function' ? { ok: g[1] } : { [lang === 'py' ? 'py' : 'js']: g[1] }) } : g)
export const faire = (lang) => (ask, sol, steps, goals = [], plus = {}) => ({ lang, ask: mots(ask), sol, steps: steps.map(mots), goals: goals.map(but(lang)).map((g) => ({ ...g, say: mots(g.say) })), ...plus })
export const cap = (s) => s[0].toUpperCase() + s.slice(1)
export const et = (l) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} et ${l.at(-1)}` : l[0])
// Du texte entre guillemets dans une demande : « Thé », « Café ».
export const cite = (l) => et(l.map((x) => `« ${x} »`))
export const liste = (l) => `[${l.map((x) => (typeof x === 'string' ? `"${x}"` : x)).join(', ')}]`
export const bouts = (t, n) => t.split('\n').map((x) => (x ? ' '.repeat(n) + x : x)).join('\n')
// Une liste de fiches, une par ligne : fiches('menu', [{ nom: 'Thé', prix: 3 }]).
export const val = (v) => (typeof v === 'string' ? `"${v}"` : Array.isArray(v) ? liste(v) : v && typeof v === 'object' ? fiche(v) : String(v))
export const fiche = (o) => `{ ${Object.entries(o).map(([k, v]) => `${k}: ${val(v)}`).join(', ')} }`
export const fiches = (nom, l, type = '') => `const ${nom}${type} = [\n${l.map((x) => `  ${fiche(x)},`).join('\n')}\n]`
