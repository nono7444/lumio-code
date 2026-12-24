import { L, N, NA, Q, F, B, O, E, X, M, AD, MAG } from './outils.js'
// Chapitre « AllDebrid ».
export default [
  L('api-7', 'status', 'AllDebrid : se présenter', ['/v4/user', 'd.status'], [
    N('Il télécharge pour toi', 'AllDebrid va chercher le fichier, puis te donne un lien rapide.', 'Un ami avec une très bonne connexion. Ta clé va dans une note, après le mot Bearer.\n\n`/v4/user` donne ton compte.', AD + 'const r = await fetch(`${AD}/v4/user`, { headers })\nconst d = await r.json()\nconsole.log(d.data.user.username, d.data.user.isPremium)', 'lumio true', '`d.data.user` : trois étages.', '`isPremium` : l’abonnement est actif.'),
    N('200, mais raté', 'Même en cas d’erreur, le code est 200. Il faut lire d.status.', 'La lettre arrive bien, mais dedans il est écrit « refusé ». Regarde `status` : "success" ou "error".', 'const headers = { Authorization: "Bearer mauvaise-cle" }\nconst r = await fetch("https://api.alldebrid.com/v4/user", { headers })\nconst d = await r.json()\nconsole.log(r.status, d.status)\nconsole.log(d.error.message)', '200 error\nThe auth apikey is invalid', '`r.status` : 200, tout a l’air d’aller.', '`d.status` : "error". C’est lui qui dit vrai.'),
    'api-7#1', 'api-7#y1', 'api-7#x0',
  ]),
  L('api-7b', 'Math.max', 'Combien de jours restants', ['les dates en secondes', 'Math.max'], [
    N('Une date en nombre', 'Une date peut être un nombre de secondes, comptées depuis 1970.', 'Deux dates en secondes se soustraient facilement. Un jour fait 86 400 secondes.', 'const fin = 1000000\nconst maintenant = 740800\nconsole.log((fin - maintenant) / 86400, "jours")', '3 jours', '`fin - maintenant` : les secondes qui restent.', '`/ 86400` : en jours.'),
    N('Le plus grand des deux', 'Math.max garde le plus grand nombre.', 'Un abonnement fini depuis 3 jours donnerait -3 jours. Avec Math.max(0, …), on ne descend jamais sous zéro.', 'console.log(Math.max(4, 9))\nconsole.log(Math.max(0, -3))', '9\n0', '`Math.max(0, -3)` : 0 est plus grand que -3.'),
    Q('Que donne Math.max(0, 12) ?', ['0', '12'], 1, 'Le plus grand des deux.'),
    F('Complète : un score ne descend jamais sous 0.', 'const score = Math.[[max]]([[0]], points - 5)', ['min', '5'], 'Le plus grand entre 0 et le résultat.'),
    'api-7#y0',
  ]),
  L('api-7c', 'magnet/upload', 'Donner un fichier à prendre', ['un formulaire', '.append'], [
    N('Pas du JSON', 'AllDebrid veut un formulaire. On met URLSearchParams dans body.', 'Certains guichets veulent leur propre papier. Pas besoin de Content-Type : fetch le devine.', AD + 'const body = new URLSearchParams({ "magnets[]": "' + MAG + '" })\nconst r = await fetch(`${AD}/v4/magnet/upload`, { method: "POST", headers, body })\nconst d = await r.json()\nconsole.log(d.data.magnets[0].name)', 'Sintel', '`"magnets[]"` : le nom de la case, avec ses crochets.', 'Sintel est un film libre.'),
    N('Remplir case par case', '.append ajoute une case au formulaire.', 'Tu peux ajouter deux fois la même case : c’est comme ça qu’on envoie plusieurs liens.', 'const body = new URLSearchParams()\nbody.append("id", 7)\nbody.append("id", 8)\nconsole.log(`${body}`)', 'id=7&id=8', 'On part d’un formulaire vide.', 'Chaque `.append` ajoute une case.'),
    Q('Pour envoyer deux liens, que fais-tu ?', ['Deux .append avec le même nom', 'Un seul, avec une virgule'], 0, 'Une case par lien.'),
    F('Complète pour envoyer le lien.', 'const body = new URLSearchParams()\nbody.[[append]]("magnets[]", lien)\nconst r = await fetch(adresse, { method: "[[POST]]", headers, body })', ['push', 'GET'], 'On remplit la case, puis on envoie.'),
    E('Écris envoyer(lien) : elle envoie le lien à /v4/magnet/upload et rend le numéro (id) du premier magnet.', ['Remplis la case `magnets[]`.', 'Envoie en POST.', 'Rends `d.data.magnets[0].id`.'], AD, 'async function envoyer(lien) {\n  const body = new URLSearchParams()\n  body.append("magnets[]", lien)\n  const r = await fetch(`${AD}/v4/magnet/upload`, { method: "POST", headers, body })\n  const d = await r.json()\n  return d.data.magnets[0].id\n}\nenvoyer("' + MAG + '").then(n => console.log(n))', 'body.append("magnets[]", lien)', '1000'),
  ]),
  L('api-7d', '.flat', 'Une valeur, ou plusieurs', ['.flat'], [
    N('Enlever un étage', '.flat enlève un étage de crochets.', 'Une boîte qui contient des boîtes : .flat vide les petites dans la grande.\n\nAstuce : `[v].flat()` donne toujours une liste, que v soit une valeur seule ou déjà une liste.', 'console.log([["a", "b"], ["c"]].flat())\nconsole.log(["seul"].flat())', '["a","b","c"]\n["seul"]', 'Trois éléments, tous au même étage.', 'Une valeur seule reste une liste d’un élément.'),
    Q('[[1, 2]].flat() donne…', ['[1, 2]', '[[1, 2]]', '3'], 0, 'Un étage de moins.'),
    F('Complète : la boucle marche avec une valeur ou une liste.', 'for (const x of [v].[[flat]]()) {\n  body.[[append]](nom, x)\n}', ['map', 'join'], 'On met tout au même étage, puis une case par valeur.'),
    X('api-7#4', { plan: ['Pars d’un formulaire vide.', 'Parcours `champs` avec `Object.entries`.', 'Ajoute chaque valeur avec `[v].flat()`.', 'Envoie, puis vérifie `d.status`.'] }),
  ]),
  L('api-7e', 'statusCode', 'Est-ce que c’est prêt ?', ['/v4.1/magnet/status', 'statusCode'], [
    N('Prendre des nouvelles', '/v4.1/magnet/status dit où en est ton fichier.', 'Tu suis ton colis avec son numéro.', AD + 'const magnets = new URLSearchParams({ "magnets[]": "' + MAG + '" })\nawait fetch(`${AD}/v4/magnet/upload`, { method: "POST", headers, body: magnets })\n\nconst body = new URLSearchParams({ id: 1000 })\nconst r = await fetch(`${AD}/v4.1/magnet/status`, { method: "POST", headers, body })\nconst d = await r.json()\nconsole.log(d.data.magnets[0].status)', 'In Queue', 'D’abord, on envoie le lien : il reçoit le numéro 1000.', 'Puis on demande où il en est : « In Queue », dans la file.'),
    N('Un code à retenir', 'statusCode vaut 4 quand le fichier est prêt.', '0 : en attente. 1, 2 et 3 : en cours. 4 : prêt. Plus de 4 : raté.', 'const statusCode = 4\nif (statusCode === 4) console.log("Prêt !")', 'Prêt !', 'Un nombre est plus sûr à comparer qu’un texte.'),
    'api-7#3',
    Q('statusCode vaut 7. Que fais-tu ?', ['J’attends', 'Je préviens que ça a raté'], 1, 'Plus de 4 : ça ne marchera plus.'),
    'api-7#y2',
  ]),
  L('api-8', 'attendre', 'Redemander sans insister', ['attendre un peu', 'un nombre d’essais'], [
    N('Une petite pause', 'attendre(20) fait une pause de 20 millisecondes.', 'Tu demandes « c’est prêt ? », tu patientes, tu redemandes. Tu connais déjà setTimeout et Promise : ici, on les range dans une fonction.', 'const attendre = ms => new Promise(r => setTimeout(r, ms))\nconsole.log("Je demande")\nawait attendre(20)\nconsole.log("Je redemande")', 'Je demande\nJe redemande', '`await attendre(20)` : rien ne se passe pendant 20 millisecondes.', 'Dans la vraie vie, on attend plutôt 5 secondes.'),
    N('Savoir s’arrêter', 'Une boucle for limite le nombre d’essais.', 'Au bout d’un moment, tu raccroches. Sinon, tu pourrais attendre toute la vie.', 'let pret = false\nfor (let i = 1; i <= 3; i++) {\n  console.log("Essai", i)\n  if (pret) break\n}\nconsole.log("J’arrête")', 'Essai 1\nEssai 2\nEssai 3\nJ’arrête', '`i <= 3` : trois essais au plus.', '`break` : sort de la boucle tout de suite, si c’est prêt.'),
    Q('Pourquoi limiter le nombre d’essais ?', ['Pour ne pas attendre toute la vie', 'Pour aller plus vite'], 0, 'Le fichier n’arrivera peut-être jamais.'),
    O('Range : trois essais, avec une pause entre chaque.', 'for (let i = 1; i <= 3; i++) {\n  console.log("Essai", i)\n  await attendre(20)\n}\nconsole.log("Fini")', 'On essaie, on attend, on recommence. Puis on s’arrête.'),
    'api-8#y0',
  ]),
  L('api-8b', '.flatMap', 'Des dossiers dans des dossiers', ['une fonction qui s’appelle elle-même', '.flatMap'], [
    N('Des poupées russes', 'Une fonction peut s’appeler elle-même, pour ouvrir l’étage du dessous.', 'Tu ouvres une poupée. Il y en a une autre dedans ? Tu recommences. Sinon, tu t’arrêtes.\n\nIci, un dossier a une liste `e`. Un fichier n’en a pas, mais il a une taille `s`.', 'function taille(x) {\n  if (!x.e) return x.s\n  let total = 0\n  for (const y of x.e) total += taille(y)\n  return total\n}\nconst dossier = { e: [{ s: 5 }, { e: [{ s: 2 }, { s: 1 }] }] }\nconsole.log(taille(dossier))', '8', '`if (!x.e)` : c’est un fichier, on s’arrête.', '`taille(y)` : la fonction s’appelle elle-même.'),
    N('Changer et aplatir', '.flatMap fait .map, puis .flat, d’un coup.', 'Chaque dossier donne une liste. Tu veux une seule grande liste à la fin.', 'const dossiers = [{ e: ["a.mkv", "b.txt"] }, { e: ["c.mkv"] }]\nconsole.log(dossiers.flatMap(d => d.e))', '["a.mkv","b.txt","c.mkv"]', '`d => d.e` : le contenu de chaque dossier.', 'Tout arrive dans une seule liste.'),
    Q('["a b", "c"].flatMap(t => t.split(" ")) donne…', ['["a", "b", "c"]', '[["a", "b"], ["c"]]'], 0, 'On coupe, puis on aplatit.'),
    F('Complète plat : elle ouvre tous les dossiers.', 'const plat = l => l.[[flatMap]](f => (f.e ? [[plat]](f.e) : [f]))', ['filter', 'l'], 'Un dossier : la fonction s’appelle elle-même. Un fichier : on le garde.'),
    'api-8#y2', 'api-8#x0',
  ], [X('api-8#y1', { plan: ['Mets tout à plat avec `flatMap`.', 'Garde les noms avec `includes(".mkv")`.'], sol: 'const arbre = [{ n: "Saison 1", e: [{ n: "e1.mkv" }, { n: "e1.srt" }] }, { n: "bonus.mkv" }]\n\nfunction videos(arbre) {\n  const plat = l => l.flatMap(f => (f.e ? plat(f.e) : [f]))\n  return plat(arbre).map(f => f.n).filter(n => n.includes(".mkv"))\n}\nconsole.log(videos(arbre))' })]),
  L('api-8c', 'unlock', 'Le lien direct', ['/v4/magnet/files', '/v4/link/unlock'], [
    N('Les fichiers', '/v4/magnet/files donne les fichiers, rangés dans des dossiers.', '`n` est le nom, `s` la taille, `l` le lien, `e` le contenu d’un dossier.', AD + 'const body = new URLSearchParams({ "id[]": 1000 })\nconst r = await fetch(`${AD}/v4/magnet/files`, { method: "POST", headers, body })\nconst d = await r.json()\nconst dossier = d.data.magnets[0].files[0]\nfor (const f of dossier.e) console.log(f.n, f.s)', 'Sintel.mkv 1398000000\nlisezmoi.txt 1200', '`dossier.e` : ce qu’il y a dans le dossier.', 'Le film est le plus gros fichier.'),
    N('Le vrai lien', '/v4/link/unlock change le lien en lien direct.', 'Le premier lien est un ticket. Tu le donnes au guichet, on te rend la marchandise.', AD + 'const body = new URLSearchParams({ link: "https://alldebrid.com/f/abc" })\nconst r = await fetch(`${AD}/v4/link/unlock`, { method: "POST", headers, body })\nconst d = await r.json()\nconsole.log(d.data.link)', 'https://exemple.debrid.it/dl/xyz/Sintel.mkv', '`d.data.link` : l’adresse à donner au lecteur.'),
    'api-8#1', 'api-8#3',
    X('api-8#4', { plan: ['Envoie le magnet, garde son `id`.', 'Dix essais : demande l’état, attends 20 ms.', 'Code 4 : liste les fichiers, prends le plus gros.', 'Rends son lien direct avec unlock.'] }),
  ]),
]
