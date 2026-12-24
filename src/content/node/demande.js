import { L, N, S, SA, Q, F, B, O, E, R, X, M, rep, APP } from './outils.js'
// Chapitre « Comprendre la demande ».
export default [
  L('node-2', '/:id', 'Un numéro dans l’adresse', [':id', 'req.params'], [
    S('Une case à remplir', 'Dans une adresse, :nom est une case à remplir.', 'Une enveloppe où il est écrit « Chambre ___ ». Une seule route sert pour toutes les chambres.', 'app.get("/chambre/:numero", (req, res) => {\n  res.json("Toc toc")\n})', ['GET /chambre/12', 'GET /chambre/40'], 'GET /chambre/12\n"Toc toc"\nGET /chambre/40\n"Toc toc"', '`:numero` : n’importe quoi peut venir ici.', 'Les deux adresses vont dans la même route.'),
    Q('Quelle adresse va dans app.get("/films/:id", …) ?', ['/films', '/films/42', '/series/42'], 1, 'Il faut /films/, puis quelque chose dans la case.'),
    S('Lire la case', 'req.params contient ce qui est écrit dans la case.', 'Tu lis ce qui est écrit sur l’enveloppe.', 'app.get("/films/:id", (req, res) => {\n  res.json(`Tu veux le film ${req.params.id}`)\n})', ['GET /films/7'], 'GET /films/7\n"Tu veux le film 7"', '`:id` dans l’adresse, `.id` pour lire : le même nom.', 'Ici, req.params.id vaut "7".'),
    F('Complète pour répondre avec la ville demandée.', 'app.get("/meteo/[[:ville]]", (req, res) => {\n  res.json({ ville: req.[[params]].ville })\n})', ['ville', 'json'], 'La case s’écrit avec deux-points. On la lit dans req.params.'),
    'node-2#y0',
  ]),
  L('node-2b', 'Number', 'Du texte vers un nombre', ['Number', '{ nom }'], [
    S('Un vrai nombre', 'Number( ) transforme le texte "7" en nombre 7.', 'Ce qui vient d’une adresse est toujours du texte. "7" est un dessin de sept : on ne peut pas calculer avec.', 'app.get("/texte/:n", (req, res) => res.json(req.params.n + 1))\napp.get("/nombre/:n", (req, res) => res.json(Number(req.params.n) + 1))', ['GET /texte/7', 'GET /nombre/7'], 'GET /texte/7\n"71"\nGET /nombre/7\n8', 'Sans Number : "7" et 1 se collent, ça donne "71".', 'Avec Number : 7 + 1 font 8.'),
    E('Quand on demande /carre/5, réponds { resultat: 25 }. Ça marche avec tous les nombres.', ['Mets une case `:n` dans l’adresse.', 'Lis-la et change-la en nombre.', 'Réponds avec le calcul.'], '', 'app.get("/carre/:n", (req, res) => {\n  const n = Number(req.params.n)\n  res.json({ resultat: n * n })\n})', 'Number(req.params.n)', [['5 donne 25', `${rep('GET', '/carre/5')}.body.resultat === 25`], ['9 donne 81', `${rep('GET', '/carre/9')}.body.resultat === 81`]]),
    S('Un raccourci', '{ nom } veut dire { nom: nom }.', 'Quand la boîte et la case ont le même nom, tu ne l’écris qu’une fois.', 'app.get("/salut/:nom", (req, res) => {\n  const nom = req.params.nom\n  res.json({ nom })\n})', ['GET /salut/Ana'], 'GET /salut/Ana\n{"nom":"Ana"}', '`const nom` : une boîte nommée nom.', '`{ nom }` : une fiche avec la case nom, remplie avec cette boîte.'),
    Q('Si age vaut 12, que donne { age } ?', ['{ age: 12 }', '{ 12 }', '"age"'], 0, 'La case prend le nom de la boîte, et sa valeur.'),
    E('/minutes/2 répond { minutes: 120 } : le nombre d’heures, transformé en minutes.', ['Mets une case `:h`.', 'Range le calcul dans une boîte minutes.', 'Réponds avec `{ minutes }`.'], '', 'app.get("/minutes/:h", (req, res) => {\n  const minutes = Number(req.params.h) * 60\n  res.json({ minutes })\n})', 'Number(req.params.h) * 60', [['2 heures : 120', `${rep('GET', '/minutes/2')}.body.minutes === 120`]]),
  ]),
  L('node-2c', '?q=', 'Une recherche', ['req.query'], [
    S('Ce qui vient après le ?', 'req.query contient ce qui est écrit après le point d’interrogation.', 'Au magasin : « des chaussures, taille 38, rouges ». L’adresse est le rayon, la suite précise ta demande.', 'app.get("/films", (req, res) => {\n  res.json({ langue: req.query.langue })\n})', ['GET /films?langue=fr'], 'GET /films?langue=fr\n{"langue":"fr"}', '`?langue=fr` : dans l’adresse.', '`req.query.langue` : lit « fr ». C’est du texte, là aussi.'),
    Q('On demande /films?tri=note. Que vaut req.query.tri ?', ['"tri"', '"note"', 'undefined'], 1, 'À gauche du = le nom, à droite la valeur.'),
    F('Complète : /recherche?q=chat répond { cherche: "chat" }.', 'app.get("/recherche", (req, res) => {\n  res.json({ cherche: req.[[query]].[[q]] })\n})', ['params', 'chat'], 'Après le ?, on lit dans req.query.'),
    'node-2#y1', 'node-2#x0',
  ], ['node-2#y2']),
  L('node-2d', '404', 'Dire que ça n’existe pas', ['res.status', 'code 404'], [
    S('Un numéro avec la réponse', 'res.status( ) donne un numéro à ta réponse.', 'À l’école, la note en haut de la copie dit tout de suite si c’est bon. 200 veut dire « tout va bien » : c’est le numéro donné si tu ne dis rien.', 'app.get("/ok", (req, res) => {\n  res.status(200).json("Tout va bien")\n})\napp.get("/panne", (req, res) => {\n  res.status(500).json("Je suis cassé")\n})', ['GET /ok', 'GET /panne'], 'GET /ok\n"Tout va bien"\nGET /panne\n500 "Je suis cassé"', '`status(500)` : « le serveur a un problème ».', 'Ensuite, `.json( )` envoie la réponse, comme avant.'),
    S('Introuvable', '404 veut dire « ça n’existe pas ».', 'Le bibliothécaire cherche ton livre, ne le trouve pas, et te le dit. Il ne te laisse pas attendre.\n\n`return` est important : on s’arrête là, on ne répond pas deux fois.', 'const films = [{ id: 1, titre: "Sintel" }]\napp.get("/films/:id", (req, res) => {\n  const film = films.find(f => f.id === Number(req.params.id))\n  if (!film) return res.status(404).json("Introuvable")\n  res.json(film)\n})', ['GET /films/1', 'GET /films/99'], 'GET /films/1\n{"id":1,"titre":"Sintel"}\nGET /films/99\n404 "Introuvable"', '`find` : cherche le film.', 'Pas trouvé : 404, et on s’arrête.', 'Trouvé : on l’envoie.'),
    'node-2#2', 'node-2#3', 'node-2#4', 'node-2#y3',
  ]),
]
