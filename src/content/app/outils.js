import banque from './banque.js'
import { cours } from '../outils.js'
export { V, VA, N, Q, M, F, B, O, US, UE, HD, VIDE, app, ui, voit } from '../react/outils.js'
export const { R, E, X, L } = cours(banque)
// Les briques du téléphone à prendre : rn('View', 'Text').
export const rn = (...l) => `import { ${l.join(', ')} } from 'react-native'\n\n`
export const RS = "import { useState } from 'react'\n"
export const RE = "import { useState, useEffect } from 'react'\n"
export const COFFRE = "import * as SecureStore from 'expo-secure-store'\n"
export const VIDEO = "import { useVideoPlayer, VideoView } from 'expo-video'\n"
export const API = "const api = async (route, options = {}) => {\n  const r = await fetch('http://lumio:3456' + route, {\n    ...options,\n    headers: { Authorization: 'Bearer jeton-lumio', 'Content-Type': 'application/json' },\n  })\n  if (!r.ok) throw new Error(`HTTP ${r.status}`)\n  return r.status === 204 ? null : r.json()\n}\n\n"
const pousse = (t, n) => t.split('\n').map((x) => (x ? ' '.repeat(n) + x : x)).join('\n')
// App avec plusieurs éléments dans une View, et ce qu'il faut préparer avant.
export const vue = (jsx, avant = '', style = '') => `export default function App() {\n${avant && pousse(avant, 2) + '\n'}  return (\n    <View${style && ` style={{ ${style} }}`}>\n${pousse(jsx, 6)}\n    </View>\n  )\n}`
// Vérifications : un texte a tel style, une boîte a tels styles.
const css = (s) => Object.entries(s).map(([k, v]) => `getComputedStyle(e).${k} === ${JSON.stringify(v)}`).join(' && ')
export const texte = (say, x, s) => ({ say, ui: `t.all("#root *").some(e => e.children.length === 0 && e.textContent === ${JSON.stringify(x)} && ${css(s)})` })
export const boite = (say, s) => ({ say, ui: `t.all("#root *").some(e => ${css(s)})` })
export const appui = (x, y) => ({ say: `Après un appui sur « ${x} », on voit « ${y} »`, ui: `(await t.click(${JSON.stringify(x)}), await t.until(() => t.has(${JSON.stringify(y)})))` })
export const absent = (say, x) => ({ say, ui: `!t.has(${JSON.stringify(x)})` })
