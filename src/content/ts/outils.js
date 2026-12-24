import banque from './banque.js'
import { cours } from '../outils.js'
export * from '../outils.js'
export const { R, E, X, L } = cours(banque)
// Ce code en plus doit être accepté, ou refusé, par TypeScript.
export const ok = (say, ts) => ({ say, ts })
export const non = (say, tsErr) => ({ say, tsErr })
