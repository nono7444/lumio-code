import banque from './banque.js'
import { cours, NA as Info } from '../outils.js'
export * from '../outils.js'
export const { R, X, L } = cours(banque)
export const APP = "import express from 'express'\nconst app = express()\napp.use(express.json())\n", FIN = '\n\napp.listen(3456)'
// Explication d'un bout de serveur : on montre seulement ce bout, puis ce que le serveur répond à ces demandes.
// Une demande : 'GET /salut', ou ['POST /amis', { body, headers }]. jouer.cjs pose vraiment ces questions et compare.
export const S = (title, simple, text, code, demandes, out, ...pas) => ({ t: 'info', title, simple, text, code, out, pas, demandes: demandes.map((d) => [].concat(d)) })
export const SA = (title, simple, text, avant, code, demandes, out, ...pas) => ({ ...Info(title, simple, text, avant, code, out, ...pas), demandes: demandes.map((d) => [].concat(d)) })
// Exercice : les lignes qui préparent le serveur sont déjà là. `donne` : ce qui est fourni, `sol` : ce qu'il faut écrire.
export const E = (q, plan, donne, sol, hint, t, o) => R(q, plan, `${APP}${donne}\n\n${FIN}`, `${APP}${donne}\n${sol}${FIN}`, hint, t, o)
// Dans une vérification : la réponse du serveur à une demande.
export const rep = (m, url, o) => `(await __req("${m}", "${url}"${o ? ', ' + JSON.stringify(o) : ''}))`
// Exercice qui part de quelques lignes données, sans serveur autour.
export const P = (q, plan, debut, sol, hint, t, o) => R(q, plan, debut, debut + sol, hint, t, o)
