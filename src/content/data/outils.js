import banque from './banque.js'
import { cours, N, NA, B, O, F } from '../outils.js'
import { T, projet, disque } from '../term/outils.js'
export * from '../outils.js'
export { T, projet, disque }
export const { E, R, X, L } = cours(banque)
// Vérifications SQL : ce que la requête affiche, ce que contient la base ensuite, ce que la base doit refuser.
export const lignes = (say, ...rows) => ({ say, rows })
export const base = (say, sql, ...want) => ({ say, sql, want })
export const refuse = (say, fail) => ({ say, fail })
export const yml = (say, f) => ({ say, yml: f })
// Un fichier compose.yaml, un Dockerfile, du JavaScript, des commandes : même écriture, autre langage.
export const as = (lang, f) => (...a) => ({ ...f(...a), lang })
export const YN = as('yaml', N), YNA = as('yaml', NA), YB = as('yaml', B), YO = as('yaml', O), YF = as('yaml', F), YE = as('yaml', E), YR = as('yaml', R)
export const DN = as('docker', N), DO = as('docker', O), DF = as('docker', F), DB = as('docker', B), DR = as('docker', R)
export const JN = (...a) => ({ ...N(...a), lang: 'js', demandes: [] }), JF = as('js', F), JO = as('js', O)
// `sur` : le disque de départ. jouer.cjs lance vraiment les commandes et compare avec ce qui est montré.
export const TN = (title, simple, text, sur, ...a) => ({ ...N(title, simple, text, ...a), lang: 'sh', sur })
export const compose = (texte) => projet([['compose.yaml', texte]])
