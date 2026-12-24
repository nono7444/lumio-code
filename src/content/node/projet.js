import { L, N, S, SA, Q, F, B, O, E, R, X, M, rep, APP } from './outils.js'
// Chapitre « API des demandes ».
export default [
  L('node-6e', 'Router', 'Ranger les adresses', ['express.Router', 'brancher un Router'], [
    N('Un dossier d’adresses', 'express.Router( ) crée un dossier d’adresses.', 'Au lieu d’une pile de papiers, des classeurs : un pour les films, un pour les demandes.', "import express from 'express'\nconst films = express.Router()\nfilms.get('/', (req, res) => res.json([]))\nconsole.log('Classeur prêt')", 'Classeur prêt', '`express.Router()` : un classeur vide.', '`films.get(\'/\', …)` : on y range une adresse. Dans le classeur, elle commence à /.'),
    S('Brancher le dossier', 'app.use("/api/films", films) range tout le classeur sous cette adresse.', 'Tu colles une étiquette sur le classeur. Toutes ses adresses commencent maintenant par /api/films.', 'const films = express.Router()\nfilms.get("/", (req, res) => res.json("Tous les films"))\nfilms.get("/:id", (req, res) => res.json(`Film ${req.params.id}`))\n\napp.use("/api/films", films)', ['GET /api/films', 'GET /api/films/3'], 'GET /api/films\n"Tous les films"\nGET /api/films/3\n"Film 3"', '`"/"` devient `/api/films`.', '`"/:id"` devient `/api/films/3`.'),
    Q('Le classeur est branché sur /api/amis. Il contient amis.get("/nombre", …). Quelle adresse demander ?', ['/nombre', '/api/amis/nombre', '/amis'], 1, 'L’étiquette d’abord, puis l’adresse dans le classeur.'),
    F('Complète pour brancher le classeur des séries.', 'const series = express.[[Router]]()\nseries.get("/", (req, res) => res.json([]))\napp.[[use]]("/api/series", series)', ['json', 'get'], 'On crée le classeur, puis on le branche avec app.use.'),
    E('Crée un classeur jeux, branché sur /api/jeux. Son adresse / répond avec la liste.', ['Crée-le avec `express.Router()`.', 'Range la route `/` dedans.', 'Branche-le avec `app.use`.'], 'const liste = ["Échecs", "Go"]', 'const jeux = express.Router()\njeux.get("/", (req, res) => res.json(liste))\napp.use("/api/jeux", jeux)', 'app.use("/api/jeux", jeux)', [['/api/jeux répond', `${rep('GET', '/api/jeux')}.body.length === 2`], ['Avec un Router', /express\.Router\(/]]),
  ]),
  L('node-7', 'projet', 'Projet final : API des demandes', [], [
    S('Ce que tu vas construire', 'Le cœur de Lumio : la famille demande un film, tu l’acceptes ou tu le refuses.', 'Quatre étapes : ranger les demandes, changer leur état, réserver la suppression à l’admin, prévoir les pannes.\n\nTu connais déjà tous les mots.', 'const liste = [{ id: 1, titre: "Sintel", etat: "attente" }]\napp.get("/api/demandes", (req, res) => res.json(liste))', ['GET /api/demandes'], 'GET /api/demandes\n[{"id":1,"titre":"Sintel","etat":"attente"}]', 'Une demande a un numéro, un titre et un état.', 'Voilà ce que verra l’appli.'),
    'node-7#1', 'node-7#2', 'node-7#3', 'node-7#4',
  ]),
]
