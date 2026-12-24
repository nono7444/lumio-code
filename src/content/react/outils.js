import banque from './banque.js'
import { cours, N } from '../outils.js'
export * from '../outils.js'
export const { R, E, X, L } = cours(banque)
// Une explication avec l'écran qu'elle donne. VA montre aussi l'écran d'avant, sans la nouveauté.
export const V = (title, simple, text, code, ...pas) => ({ ...N(title, simple, text, code, undefined, ...pas), view: true })
export const VA = (title, simple, text, avant, code, ...pas) => ({ ...V(title, simple, text, code, ...pas), avant })
// Les bouts de code qui reviennent dans chaque exercice.
export const US = "import { useState } from 'react'\n\n"
export const UE = "import { useState, useEffect } from 'react'\n\n"
export const HD = "const headers = { Authorization: 'Bearer jeton-lumio' }\n\n"
export const VIDE = 'export default function App() {\n  \n}'
const pousse = (t, n) => t.split('\n').map((x) => (x ? ' '.repeat(n) + x : x)).join('\n')
// App avec plusieurs éléments dans un main, et ce qu'il faut préparer avant (les états).
export const main = (jsx, avant = '') => `export default function App() {\n${avant && pousse(avant, 2) + '\n'}  return (\n    <main>\n${pousse(jsx, 6)}\n    </main>\n  )\n}`
// App qui rend une seule ligne.
export const app = (jsx, avant = '') => `export default function App() {\n${avant && pousse(avant, 2) + '\n'}  return ${jsx}\n}`
// Vérifications faites dans l'écran affiché.
export const ui = (say, js) => ({ say, ui: js })
export const voit = (...l) => l.map((x) => ui(`On voit « ${x} »`, `await t.until(() => t.has(${JSON.stringify(x)}))`))
export const dans = (sel, ...l) => ui(`Dans ${l.length > 1 ? 'les' : 'le'} \`${sel}\` : ${l.join(', ')}`, `await t.until(() => t.all("#root ${sel}").map(e => e.textContent).join("|") === ${JSON.stringify(l.join('|'))})`)
export const clic = (bouton, sel, texte) => ui(`Après un appui sur « ${bouton} » : ${texte}`, `(await t.click(${JSON.stringify(bouton)}), await t.until(() => t.q("#root ${sel}")?.textContent === ${JSON.stringify(texte)}))`)
