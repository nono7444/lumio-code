import banque from './banque.js'
import { cours } from '../outils.js'
export * from '../outils.js'
export const { R, E, X, L } = cours(banque, 'py')
