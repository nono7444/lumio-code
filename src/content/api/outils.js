import banque from './banque.js'
import { cours, N } from '../outils.js'
export * from '../outils.js'
export { S, APP, FIN, rep } from '../node/outils.js'
export const { R, E, X, L } = cours(banque)
// Une petite conversation, ou une adresse découpée en morceaux.
export const P = (title, simple, text, talk) => ({ t: 'info', title, simple, text, talk })
export const A = (title, simple, text, parts) => ({ t: 'info', title, simple, text, parts })
// Lire un résultat et l'écrire.
export const T = (code, ans, why, q = 'Qu’affiche ce code ? Écris le résultat.') => ({ t: 'type', q, code, ans, why })
// Les lignes de départ, données dans les exercices : l'adresse et la clé de chaque service.
export const JF = 'const URL_JF = "http://jellyfin:8096"\nconst headers = { Authorization: `MediaBrowser Token="${process.env.JELLYFIN_KEY}"` }\n\n'
export const RAD = 'const RADARR = "http://radarr:7878/api/v3"\nconst headers = { "X-Api-Key": process.env.RADARR_KEY, "Content-Type": "application/json" }\n\n'
export const PRO = 'const PROWLARR = "http://prowlarr:9696"\nconst headers = { "X-Api-Key": process.env.PROWLARR_KEY }\n\n'
export const IA = 'const IA = "https://archive.org"\n\n'
export const UN = 'const SITE = "https://tracker.exemple"\nconst headers = { Authorization: `Bearer ${process.env.TRACKER_KEY}`, Accept: "application/json" }\n\n'
export const AD = 'const AD = "https://api.alldebrid.com"\nconst headers = { Authorization: `Bearer ${process.env.ALLDEBRID_KEY}` }\n\n'
export const MAG = 'magnet:?xt=urn:btih:08ada5a7a6183aae1e09d831df6748d566095a10&dn=Sintel'
export const JFN = (...a) => { a[3] = JF + a[3]; return N(...a) }
