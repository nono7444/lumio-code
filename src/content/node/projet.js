import { L, N, S, SA, Q, F, B, O, E, R, X, M, rep, APP } from './outils.js'
// Chapitre « API des demandes ».
export default [
  L('node-7', 'projet', 'Projet final : API des demandes', [], [
    S('Ce que tu vas construire', 'Le cœur de Lumio : la famille demande un film, tu l’acceptes ou tu le refuses.', 'Quatre étapes : ranger les demandes, changer leur état, réserver la suppression à l’admin, prévoir les pannes.\n\nTu connais déjà tous les mots.', 'const liste = [{ id: 1, titre: "Sintel", etat: "attente" }]\napp.get("/api/demandes", (req, res) => res.json(liste))', ['GET /api/demandes'], 'GET /api/demandes\n[{"id":1,"titre":"Sintel","etat":"attente"}]', 'Une demande a un numéro, un titre et un état.', 'Voilà ce que verra l’appli.'),
    'node-7#1', 'node-7#2', 'node-7#3', 'node-7#4',
  ]),
]
