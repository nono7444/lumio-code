import { L, N, NA, Q, F, B, O, E, R, X, M, ok, non } from './outils.js'
// Chapitre « Client Radarr ».
export default [
  L('ts-11e', 'avant', 'Deux outils pour le projet', ['Math.min', 'Date.now'], [
    N('Ne pas dépasser', 'Math.min garde le plus petit des deux nombres.', 'Une jauge ne va pas au-delà de 100 %. `Math.min(120, 100)` donne 100 : le plus petit gagne.', 'const pct: number = 80\nconsole.log(Math.min(pct + 50, 100))\nconsole.log(Math.min(pct + 10, 100))', '100\n90', '80 + 50 fait 130 : trop. On garde 100.', '80 + 10 fait 90 : ça passe.'),
    F('Complète : on ne prend jamais plus de 5 billets.', 'function billets(demande: number): number {\n  return [[Math.min]](demande, [[5]])\n}\nconsole.log(billets(12))', ['Math.round', '12'], 'Le plus petit des deux gagne : 5.'),
    N('Quelle heure est-il ?', 'Date.now() donne l’heure en millièmes de seconde.', 'Un chronomètre lancé en 1970, qui n’a jamais été arrêté. Pour savoir si quelque chose est trop vieux, on compare deux lectures.', 'const debut: number = Date.now()\nconst fin: number = debut + 1000\nconsole.log(Date.now() < fin)', 'true', '`Date.now()` : maintenant.', '`debut + 1000` : une seconde plus tard.', 'On n’y est pas encore : true.'),
    Q('Comment noter « dans une minute » ?', ['Date.now() + 1', 'Date.now() + 60', 'Date.now() + 60000'], 2, 'Une minute fait 60 secondes, donc 60000 millièmes.'),
    E('Écris estFini(fin) : vrai si l’heure notée dans fin est passée.', ['Compare `fin` avec `Date.now()`.'], '', 'function estFini(fin: number): boolean {\n  return fin < Date.now()\n}\nconsole.log(estFini(Date.now() - 500))', 'fin < Date.now()', ['true', ['Plus tard : non', 'estFini(Date.now() + 5000) === false']]),
  ]),
  L('ts-12', 'projet', 'Projet final : client Radarr', [], [
    N('Ce que tu vas construire', 'Un programme qui parle à Radarr, et qui refuse les fautes de frappe.', 'Tu écris une seule fois la liste des adresses, et ce que chacune répond. TypeScript vérifie tout le reste. Tu connais déjà tous les mots.', 'type Api = {\n  "/film": { id: number; titre: string }[]\n  "/disque": { libre: number }\n}\ntype Route = keyof Api\nconst r: Route = "/film"\nconsole.log(r)', '/film', '`type Api` : à gauche l’adresse, à droite la réponse.', '`type Route = keyof Api` : une des adresses de la liste.', '« /film » est dans la liste, donc c’est accepté.'),
    'ts-12#1', 'ts-12#2', 'ts-12#3', 'ts-12#4',
  ]),
]
