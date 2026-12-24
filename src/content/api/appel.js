import { L, N, NA, P, Q, F, B, O, E, X, M, JF } from './outils.js'
const PUB = 'const r = await fetch("http://jellyfin:8096/System/Info/Public")\n'
// Chapitre « Ton premier appel ».
export default [
  L('api-16', 'GET', 'Demander, envoyer', ['GET', 'POST'], [
    P('GET : donne-moi', 'GET veut dire « donne-moi ».', 'Tu veux seulement lire. Rien ne change de l’autre côté. Si tu ne précises rien, c’est GET.', [['Ton appli', 'GET /movie : donne-moi les films.'], ['Radarr', 'Les voici.']]),
    P('POST : prends ça', 'POST veut dire « prends ça ».', 'Tu envoies quelque chose : un film à ajouter, un mot de passe à vérifier.', [['Ton appli', 'POST /movie : prends ce film et ajoute-le.'], ['Radarr', 'C’est ajouté.']]),
    'api-16#1',
    Q('Tu envoies un commentaire sous une vidéo. Quel verbe ?', ['GET', 'POST'], 1, 'Tu envoies quelque chose.'),
    Q('Tu ouvres la page d’accueil de Lumio. Quel verbe ?', ['GET', 'POST'], 0, 'Tu veux seulement lire.'),
  ], ['api-16#q0', 'api-16#q1', 'api-16#q6', 'api-16#q7', 'api-16#q8', 'api-16#q9', 'api-16#q10', 'api-16#q15']),
  L('api-16b', '200', 'Le numéro de la réponse', ['200', '404 et 500'], [
    P('Tout va bien', 'Chaque réponse arrive avec un numéro. 200 veut dire « tout va bien ».', 'Tous les numéros qui commencent par 2 sont de bonnes nouvelles.', [['Ton appli', 'Donne-moi les films.'], ['Jellyfin', '200 : les voici.']]),
    P('À qui la faute ?', '4 au début : ta demande a un problème. 5 au début : le serveur a un problème.', 'Regarde seulement le premier chiffre. Il te dit où chercher.', [['401', 'Montre-moi ta clé.'], ['404', 'Je n’ai pas ça ici.'], ['500', 'J’ai une panne, ce n’est pas ta faute.']]),
    'api-16#3', 'api-16#4', 'api-16#5',
  ], ['api-1#y2', 'api-16#q2', 'api-16#q3', 'api-16#q4', 'api-16#q5', 'api-16#q11', 'api-16#q12', 'api-16#q13', 'api-16#q14', 'api-16#q16', 'api-16#q17', 'api-16#q18']),
  L('api-17', 'fetch', 'Envoyer la requête', ['fetch', 'r.status'], [
    N('Aller au guichet', 'fetch va au guichet pour toi. await attend qu’il revienne.', 'La réponse met un petit moment à arriver. Sans `await`, ton code continuerait les mains vides.', PUB + 'console.log("La réponse est arrivée")', 'La réponse est arrivée', '`fetch(…)` envoie la demande à cette adresse.', '`await` attend la réponse.', '`r` est l’enveloppe reçue.'),
    N('Lire le numéro', 'r.status est le numéro écrit sur l’enveloppe.', 'Avant d’ouvrir, tu regardes si tout s’est bien passé.', PUB + 'console.log(r.status)', '200', '200 : tout va bien.'),
    'api-17#1',
    E('Demande /Users à Jellyfin sans clé, et affiche le numéro de la réponse.', ['Envoie avec `await fetch(adresse)`.', 'Affiche `r.status`.'], 'const adresse = "http://jellyfin:8096/Users"\n', 'const r = await fetch(adresse)\nconsole.log(r.status)', '401 : il manque la clé.', '401'),
  ]),
  L('api-17b', '.json( )', 'Ouvrir la réponse', ['r.json( )'], [
    NA('Ouvrir l’enveloppe', 'r.json() ouvre l’enveloppe et te donne la fiche.', 'Il faut encore un `await`, car le contenu arrive juste après le numéro.\n\nTu connais la suite : une fiche se lit avec un point.', [PUB + 'console.log(r.ServerName)', 'undefined'], PUB + 'const fiche = await r.json()\nconsole.log(fiche.ServerName)', 'Lumio', 'Avant : on lit sur l’enveloppe fermée, il n’y a rien.', '`await r.json()` : on ouvre. `fiche` contient le JSON.', '`fiche.ServerName` : une information de la fiche.'),
    'api-17#3', 'api-17#4', 'api-17#5', 'api-17#y3',
  ], ['api-17#y0', 'api-17#y1']),
  L('api-17c', 'r.ok', 'Vérifier avant d’ouvrir', ['r.ok', 'personne ne répond'], [
    N('Est-ce que ça a marché ?', 'r.ok est vrai quand le numéro commence par 2.', 'Sinon, il est faux. Il vaut mieux prévenir que d’essayer de lire une fiche qui n’existe pas.', 'const r = await fetch("http://jellyfin:8096/nimporte-quoi")\nif (r.ok) {\n  console.log("Reçu")\n} else {\n  console.log("Refusé, code", r.status)\n}', 'Refusé, code 401', 'On demande une route sans montrer de clé.', '`r.ok` est faux, donc on passe dans `else`.'),
    N('La machine est éteinte', 'Si personne ne répond, fetch lance une erreur. On l’attrape avec try et catch.', 'Tu sonnes, mais la maison est vide. Il n’y a pas de réponse du tout, donc pas de numéro.', 'try {\n  await fetch("http://jellyfin-eteint:8096/Items")\n  console.log("Reçu")\n} catch {\n  console.log("La machine est éteinte")\n}', 'La machine est éteinte', '`try` : on essaie.', '`catch` : ce qu’on fait si personne ne répond.'),
    'api-17#7',
    Q('Le serveur répond 500. Est-ce que fetch lance une erreur ?', ['Oui', 'Non, mais r.ok est faux'], 1, 'Le serveur a répondu. fetch ne lance une erreur que si personne ne répond.'),
    'api-17#y2',
  ], ['api-1#y0']),
  L('api-18', 'headers', 'Montrer sa clé', ['la clé', '{ headers }'], [
    N('Pas de clé, pas de réponse', 'La clé est ta carte d’accès. Sans elle, le guichet répond 401.', 'N’importe qui peut demander la version de Jellyfin. Mais tes films, c’est privé.', 'const r = await fetch("http://jellyfin:8096/Items")\nconsole.log(r.status)', '401', 'On demande les films sans se présenter.', '401 : « montre-moi ta clé ».'),
    N('Où mettre la clé', 'Les headers sont des petites notes collées sur la demande. La clé en est une.', 'On donne à `fetch` une deuxième information, entre accolades : `{ headers }`.\n\n`process.env.JELLYFIN_KEY` va lire la clé dans un fichier à part. Elle n’est jamais écrite dans ton code.', JF + 'const r = await fetch(`${URL_JF}/Items`, { headers })\nconsole.log(r.status)', '200', '`const headers` : la note qui dit « voici ma clé ».', '`{ headers }` : on la joint à la demande.', '200 : Jellyfin accepte.'),
    'api-18#2', 'api-18#3', 'api-18#4', 'api-18#y2',
  ]),
  L('api-18b', '/Items', 'Tes vrais films', ['recursive=true'], [
    NA('Chercher partout', 'recursive=true dit à Jellyfin de regarder aussi dans les sous-dossiers.', 'Tes films sont rangés dans des dossiers. Sans cette précision, Jellyfin regarde seulement l’entrée.', [JF + 'const r = await fetch(`${URL_JF}/Items`, { headers })\nconst d = await r.json()\nconsole.log(d.Items.length)', '0'], JF + 'const r = await fetch(`${URL_JF}/Items?recursive=true`, { headers })\nconst d = await r.json()\nconsole.log(d.Items.length)', '4', '`?recursive=true` : une précision de plus dans l’adresse.', 'Les quatre films arrivent.'),
    F('Complète pour demander tous les films, avec la clé.', 'const r = await fetch(`${URL_JF}/Items?[[recursive]]=true`, { [[headers]] })', ['limit', 'status'], 'La précision dans l’adresse, la clé à côté.'),
    'api-18#5', 'api-18#6', 'api-18#y1',
  ], ['api-18#y0', 'api-18#y3']),
]
