import { L, N, NA, Q, F, B, O, E, R, X, M, JF } from './outils.js'
const LOGIN = 'const adresse = "http://lumio:3456/api/login"\nconst moi = { nom: "lumio", motDePasse: "demo" }\n'
const APP = 'const URL_JF = "http://jellyfin:8096"\nconst APPAREIL = \'MediaBrowser Client="Lumio", Device="iPhone", DeviceId="abc123", Version="1.0.0"\'\n\n'
// Chapitre « Se connecter à Jellyfin ».
export default [
  L('api-1', 'URLSearchParams', 'Une adresse sans faute', ['{itemId}', 'URLSearchParams'], [
    N('Un trou à remplir', 'Dans un mode d’emploi, {itemId} veut dire « mets ici le numéro du film ».', 'Comme sur un formulaire : « Nom : ____ ». Tu n’écris pas la ligne vide, tu la remplis.', 'const itemId = "sintel"\nconsole.log(`/Items/${itemId}`)', '/Items/sintel', 'Le mode d’emploi dit : /Items/{itemId}', 'Toi, tu écris le vrai numéro à la place.'),
    NA('Écrire une adresse sans faute', 'URLSearchParams fabrique les précisions pour toi, sans faute.', 'Un titre peut contenir des espaces, un « & » ou un « ? ». Écrits à la main, ils cassent l’adresse.', ['const titre = "tom & jerry"\nconsole.log(`/Items?searchTerm=${titre}`)', '/Items?searchTerm=tom & jerry'], 'const titre = "tom & jerry"\nconst q = new URLSearchParams({ searchTerm: titre })\nconsole.log(`/Items?${q}`)', '/Items?searchTerm=tom+%26+jerry', 'Avant : le & coupe le titre en deux.', '`new URLSearchParams({ … })` : une fiche de précisions.', '`${q}` : elles sont écrites proprement.'),
    'api-1#1', 'api-1#2',
    F('Complète pour chercher « big buck », 3 films au plus.', 'const q = new [[URLSearchParams]]({ searchTerm: "big buck", [[limit]]: 3 })', ['Items', 'headers'], 'Une fiche : le nom de la précision, puis sa valeur.'),
    'api-1#x0',
  ], ['api-1#y1']),
  L('api-1b', 'lire( )', 'Une seule fonction pour tout', ['une fonction pour demander'], [
    N('Ne plus répéter', 'On range les trois lignes de toujours dans une fonction.', 'Demander, ouvrir, rendre la fiche : tu l’écris une fois, tu t’en sers partout.', 'async function info(url) {\n  const r = await fetch(url)\n  return r.json()\n}\nconst fiche = await info("http://jellyfin:8096/System/Info/Public")\nconsole.log(fiche.Version)', '12.4.0', '`async function` : une fonction qui attend.', '`return r.json()` : rend la fiche.', '`await info(…)` : on s’en sert en une ligne.'),
    Q('Si la demande est refusée, que doit faire une bonne fonction ?', ['Rendre une fiche vide', 'Lancer une erreur claire', 'Ne rien dire'], 1, 'Celui qui s’en sert doit savoir que ça a raté.'),
    O('Range cette fonction.', 'async function lire(url) {\n  const r = await fetch(url)\n  if (!r.ok) throw new Error(`HTTP ${r.status}`)\n  return r.json()\n}', 'Demander, vérifier, puis ouvrir.'),
    'api-1#4',
  ]),
  L('api-2', 'Token', 'Se présenter', ['l’appareil', 'le jeton de Jellyfin'], [
    N('Dire qui tu es', 'Jellyfin veut connaître ton appli et ton appareil.', 'À l’accueil, tu donnes ton nom et ta société. Ici : Client (l’appli), Device (l’appareil), DeviceId (son numéro) et Version.', 'const presentation = \'MediaBrowser Client="Lumio", Device="iPhone", DeviceId="abc123", Version="1.0.0"\'\nconsole.log(presentation)', 'MediaBrowser Client="Lumio", Device="iPhone", DeviceId="abc123", Version="1.0.0"', 'Tout est dans un seul texte, séparé par des virgules.', 'Ce texte ira dans la note Authorization.'),
    N('Montrer ton badge', 'Token est ton badge, une fois connecté.', 'La clé d’API ouvre tout : elle reste sur ton serveur. Le jeton est lié à une personne : chacun a le sien.', 'const jeton = "jeton-demo"\nconst headers = { Authorization: `MediaBrowser Token="${jeton}"` }\nconst r = await fetch("http://jellyfin:8096/UserViews", { headers })\nconsole.log(r.status)', '200', '`Token="…"` : le badge, entre guillemets.', '200 : Jellyfin reconnaît le badge.'),
    'api-2#1', 'api-2#x0', 'api-2#y0', 'api-2#y2',
  ]),
  L('api-2b', 'body', 'Envoyer une fiche', ['body', 'JSON.stringify'], [
    N('Le contenu de l’envoi', 'body est ce que tu mets dans le colis.', 'Avec POST, tu envoies quelque chose. `method` dit le verbe, `body` contient ce que tu envoies.\n\nLa note Content-Type dit ce qu’il y a dans le colis : du JSON.', 'const adresse = "http://lumio:3456/api/login"\nconst r = await fetch(adresse, {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: \'{ "nom": "lumio", "motDePasse": "demo" }\'\n})\nconsole.log(r.status)', '200', '`method: "POST"` : j’envoie.', '`body` : le contenu, en texte.'),
    N('Une fiche devient un texte', 'JSON.stringify transforme une fiche en texte, prêt à voyager.', 'Un colis ne transporte que du texte. Tu plies la fiche pour qu’elle rentre dans l’enveloppe. r.json() fait l’inverse, à l’arrivée.', 'const moi = { nom: "lumio", age: 3 }\nconsole.log(JSON.stringify(moi))', '{"nom":"lumio","age":3}', '`moi` : une fiche.', '`JSON.stringify(moi)` : la même chose, en texte.'),
    F('Complète pour envoyer la fiche moi.', 'const r = await fetch(adresse, {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  [[body]]: [[JSON.stringify]](moi)\n})', ['headers', 'r.json'], 'Le contenu, plié en texte.'),
    B('Le serveur ne comprend pas ce qu’il reçoit. Quelle ligne corriger ?', 'const r = await fetch(adresse, {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify(moi)\n})', 'body: JSON.stringify(moi)', 'body: moi', 'Une fiche doit être changée en texte avant de partir.'),
    E('Connecte-toi : envoie moi en POST à l’adresse, puis affiche le nom reçu dans la réponse.', ['`method`, `headers` et `body`.', 'Ouvre la réponse.', 'Affiche `nom`.'], LOGIN, 'const r = await fetch(adresse, {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify(moi)\n})\nconst d = await r.json()\nconsole.log(d.nom)', 'body: JSON.stringify(moi)', ['lumio', ['C’est un POST', '__calls[0].method === "POST" && __calls[0].body.nom === "lumio"']]),
  ]),
  L('api-2c', 'connexion', 'Nom et mot de passe', ['/Users/AuthenticateByName', 'AccessToken'], [
    N('La route de connexion', 'POST /Users/AuthenticateByName : voici mon nom et mon mot de passe.', 'Les noms sont imposés par Jellyfin : `Username` et `Pw`, avec les majuscules.', APP + 'const r = await fetch(`${URL_JF}/Users/AuthenticateByName`, {\n  method: "POST",\n  headers: { Authorization: APPAREIL, "Content-Type": "application/json" },\n  body: JSON.stringify({ Username: "lumio", Pw: "demo" })\n})\nconsole.log(r.status)', '200', '`APPAREIL` : on se présente.', '`Username` et `Pw` : le nom et le mot de passe.'),
    N('Recevoir ton badge', 'La réponse contient AccessToken, ton badge, et User.Id, ton numéro.', 'À l’accueil, on vérifie ton nom, puis on te tend un badge. Garde-le : il sert pour toutes les demandes suivantes.', 'const reponse = {\n  User: { Id: "u1", Name: "lumio" },\n  AccessToken: "jeton-demo"\n}\nconsole.log(reponse.AccessToken)\nconsole.log(reponse.User.Id)', 'jeton-demo\nu1', '`AccessToken` : le jeton.', '`User.Id` : deux étages, deux points.'),
    'api-2#2', 'api-2#3', 'api-2#4',
  ]),
  L('api-2d', '.match', 'Trouver un morceau de texte', ['.match', '( )'], [
    N('Chercher une forme', '.match cherche une forme dans un texte.', 'Entre les barres / /, tu décris ce que tu cherches. `[0-9]+` veut dire « un ou plusieurs chiffres ».\n\nS’il ne trouve rien, il rend null, c’est-à-dire « rien ».', 'const texte = "Saison 2"\nconst m = texte.match(/[0-9]+/)\nconsole.log(m[0])', '2', '`/[0-9]+/` : des chiffres à la suite.', '`m[0]` : ce qui a été trouvé.'),
    N('Garder un seul bout', 'Les parenthèses attrapent le bout qui t’intéresse. Il arrive dans m[1].', 'Tu cherches « Token= » suivi de quelque chose, mais tu ne veux garder que le quelque chose.\n\n`[^"]*` : tout, jusqu’au prochain guillemet.', 'const note = \'MediaBrowser Token="abc"\'\nconst m = note.match(/Token="([^"]*)"/)\nconsole.log(m[0])\nconsole.log(m[1])', 'Token="abc"\nabc', '`m[0]` : tout le morceau trouvé.', '`m[1]` : seulement ce qui est entre parenthèses.'),
    Q('"Film 7".match(/Film ([0-9]+)/)[1] donne quoi ?', ['"Film 7"', '"7"', 'null'], 1, 'Le numéro 1 : ce qui est entre parenthèses.'),
    F('Complète pour attraper l’année.', 'const m = "Sintel (2010)".[[match]](/([0-9]+)/)\nconsole.log(m[ [[1]] ])', ['slice', '2'], '.match cherche, m[1] est le bout attrapé.'),
    'api-2#y1',
  ]),
]
