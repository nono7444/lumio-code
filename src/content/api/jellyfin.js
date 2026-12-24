import { L, N, NA, Q, F, B, O, E, X, M, JF, JFN } from './outils.js'
const LISTE = 'const r = await fetch(`${URL_JF}/Items?${q}`, { headers })\nconst d = await r.json()\nconsole.log(d.Items.map(f => f.Name))'
const PROFIL = 'const profil = { DirectPlayProfiles: [{ Container: "mp4", Type: "Video" }] }\n'
// Chapitre « Jellyfin ».
export default [
  L('api-3', 'sortBy', 'Choisir et trier', ['includeItemTypes', 'sortBy'], [
    JFN('Seulement les films', 'includeItemTypes: "Movie" garde seulement les films.', 'Ta bibliothèque a aussi des séries et de la musique. Tu dis ce que tu veux, comme un rayon dans un magasin.', 'const q = new URLSearchParams({ recursive: true, includeItemTypes: "Movie" })\n' + LISTE, '["Big Buck Bunny","Sintel","Tears of Steel","Cosmos Laundromat"]', '`"Movie"` : film. Pour les séries, ce serait `"Series"`.'),
    JFN('Rangés par Jellyfin', 'sortBy demande à Jellyfin de trier.', '`SortName` : par titre. `ProductionYear` : par année. Ajoute `sortOrder: "Descending"` pour l’ordre inverse.\n\nC’est Jellyfin qui travaille, pas ton téléphone.', 'const q = new URLSearchParams({ recursive: true, includeItemTypes: "Movie", sortBy: "SortName" })\n' + LISTE, '["Big Buck Bunny","Cosmos Laundromat","Sintel","Tears of Steel"]', 'Les titres arrivent déjà de A à Z.'),
    F('Complète : seulement les films, triés par année.', 'const q = new URLSearchParams({\n  recursive: true,\n  includeItemTypes: "[[Movie]]",\n  sortBy: "[[ProductionYear]]"\n})', ['Items', 'Descending'], 'Le genre de contenu, puis la colonne du tri.'),
    'api-3#y1', 'api-3#y2',
  ]),
  L('api-3b', 'ticks', 'Les durées de Jellyfin', ['les ticks', 'UserData'], [
    N('D’énormes nombres', 'Une seconde vaut 10 millions de ticks.', 'Jellyfin compte le temps avec une règle minuscule. Divise par 10 millions, et tu retrouves des secondes.\n\n`10_000_000` : les petits traits aident juste à lire.', 'const ticks = 8880000000\nconst secondes = ticks / 10_000_000\nconsole.log(secondes)\nconsole.log(Math.round(secondes / 60), "min")', '888\n15 min', '`/ 10_000_000` : des ticks aux secondes.', '`/ 60` : des secondes aux minutes.'),
    N('Où tu t’es arrêté', 'UserData.PlaybackPositionTicks est l’endroit où tu t’es arrêté.', 'Le marque-page de ton film. Il est écrit en ticks, lui aussi.', 'const film = {\n  Name: "Sintel",\n  UserData: { PlaybackPositionTicks: 3000000000 }\n}\nconst s = film.UserData.PlaybackPositionTicks / 10_000_000\nconsole.log(`${film.Name} : reprendre à ${s} secondes`)', 'Sintel : reprendre à 300 secondes', '`UserData` : ce qui te concerne, toi.'),
    'api-3#2', 'api-3#y0', 'api-3#x0',
  ]),
  L('api-3c', 'affiche', 'Affiches et pages', ['/Images/Primary', 'startIndex'], [
    N('L’affiche d’un film', '/Items/{id}/Images/Primary est l’adresse de l’affiche.', 'Primary est l’affiche, Backdrop le fond, Logo le titre dessiné.\n\n`maxWidth=400` : 400 pixels de large, pour que l’image arrive vite.', 'const URL_JF = "http://jellyfin:8096"\nconst id = "sintel"\nconsole.log(`${URL_JF}/Items/${id}/Images/Primary?maxWidth=400`)', 'http://jellyfin:8096/Items/sintel/Images/Primary?maxWidth=400', 'Tu n’as qu’à donner cette adresse à une image de ta page.'),
    JFN('Page par page', 'startIndex dit à partir de quel film commencer.', 'Un catalogue se lit page par page. Avec 2 films par page, la page 1 commence au film numéro 2 : on compte à partir de zéro.', 'const q = new URLSearchParams({ recursive: true, sortBy: "SortName", limit: 2, startIndex: 2 })\n' + LISTE, '["Sintel","Tears of Steel"]', '`limit: 2` : deux films.', '`startIndex: 2` : on saute les deux premiers.'),
    'api-3#3',
    Q('10 films par page. startIndex de la page 3, si la première est la page 0 ?', ['3', '30', '13'], 1, 'On saute 3 pages de 10 films.'),
    X('api-3#4', { plan: ['Prépare les précisions, avec `limit: 2` et `startIndex: page * 2`.', 'Demande, vérifie, ouvre.', 'Transforme chaque film avec `map`.', 'Une minute fait 600 millions de ticks.'] }),
  ]),
  L('api-4', 'PlaybackInfo', 'Lancer un film', ['PlaybackInfo', 'TranscodingUrl'], [
    JFN('Est-ce que je sais le lire ?', 'Tu dis à Jellyfin ce que ton appareil sait lire. Il te répond oui ou non.', 'Un iPhone ne sait pas lire tous les fichiers. Tu envoies la liste de ce qu’il connaît, ici mp4.', PROFIL + 'const r = await fetch(`${URL_JF}/Items/bbb/PlaybackInfo`, {\n  method: "POST",\n  headers: { ...headers, "Content-Type": "application/json" },\n  body: JSON.stringify({ DeviceProfile: profil })\n})\nconst d = await r.json()\nconsole.log(d.MediaSources[0].SupportsDirectPlay)', 'true', '`profil` : « je sais lire le mp4 ».', '`SupportsDirectPlay` : vrai, l’appareil peut le lire directement.'),
    JFN('Sinon, une version convertie', 'TranscodingUrl est l’adresse d’une version convertie, faite pour ton appareil.', 'Le livre est en chinois ? Jellyfin te le traduit pendant que tu lis. Ça fait travailler ton serveur.', PROFIL + 'const r = await fetch(`${URL_JF}/Items/sintel/PlaybackInfo`, {\n  method: "POST",\n  headers: { ...headers, "Content-Type": "application/json" },\n  body: JSON.stringify({ DeviceProfile: profil })\n})\nconst s = (await r.json()).MediaSources[0]\nconsole.log(s.Container, s.SupportsDirectPlay)\nconsole.log(s.TranscodingUrl.split("?")[0])', 'mkv false\n/videos/sintel/master.m3u8', 'Sintel est en mkv : l’appareil ne sait pas le lire.', 'L’adresse commence par / : il faut mettre celle de Jellyfin devant.'),
    'api-4#1',
    F('Complète : lecture directe si possible, sinon la version convertie.', 'const url = s.[[SupportsDirectPlay]]\n  ? `${URL_JF}/Videos/${id}/stream?static=true`\n  : URL_JF + s.[[TranscodingUrl]]', ['Container', 'MediaSources'], 'La question, puis l’adresse de secours.'),
    X('api-4#4', { plan: ['Envoie `profil` à PlaybackInfo, en POST.', 'Vérifie `r.ok`.', 'Prends la première source.', 'Rends l’adresse directe, ou la version convertie.'] }),
  ]),
  L('api-4b', '/Sessions', 'Une télécommande', ['/Sessions', 'PlayNow'], [
    JFN('Qui est allumé ?', '/Sessions donne la liste des appareils connectés.', 'Tu regardes quelles télés sont allumées dans la maison. `SupportsRemoteControl` dit si on peut la commander.', 'const r = await fetch(`${URL_JF}/Sessions`, { headers })\nconst l = await r.json()\nfor (const s of l) console.log(s.DeviceName, s.SupportsRemoteControl)', 'TV du salon true\nFirefox false', '`true` : on peut lui envoyer un film.'),
    JFN('Lancer sur la télé', 'playCommand=PlayNow lance un film sur l’appareil choisi.', 'Ton téléphone devient la télécommande. La télé doit avoir une appli Jellyfin ouverte.', 'const r = await fetch(`${URL_JF}/Sessions/tv1/Playing?playCommand=PlayNow&itemIds=sintel`, { method: "POST", headers })\nconsole.log(r.status)', '204', '`tv1` : le numéro de la télé.', '`itemIds=sintel` : le film.', '204 : c’est fait, rien à ajouter.'),
    M('Associe chaque morceau à son rôle.', ['/Sessions', 'Les appareils allumés'], ['PlayNow', 'Lance maintenant'], ['itemIds', 'Le film à lancer']),
    'api-4#y2', 'api-4#x0', 'api-4#y0',
  ]),
  L('api-4c', 'Progress', 'Garder le marque-page', ['/Sessions/Playing', '/Progress'], [
    N('La lecture commence', 'POST /Sessions/Playing : je commence ce film.', 'Tu préviens Jellyfin. Il peut alors montrer « en cours de lecture ».\n\nÀ la fin, on envoie la même chose à `/Sessions/Playing/Stopped`.', 'const message = { ItemId: "sintel" }\nconsole.log("POST /Sessions/Playing", JSON.stringify(message))', 'POST /Sessions/Playing {"ItemId":"sintel"}', '`ItemId` : le film que tu lances.'),
    JFN('Où en es-tu ?', 'POST /Sessions/Playing/Progress : j’en suis là.', 'Toutes les 10 secondes, l’appli déplace le marque-page. Comme ça, tu reprends sur la télé là où tu t’es arrêté sur le téléphone.', 'const r = await fetch(`${URL_JF}/Sessions/Playing/Progress`, {\n  method: "POST",\n  headers: { ...headers, "Content-Type": "application/json" },\n  body: JSON.stringify({ ItemId: "bbb", PositionTicks: 420_000_000 })\n})\nconsole.log(r.status)', '204', '`PositionTicks` : 42 secondes, en ticks.'),
    'api-4#2',
    F('Complète : on en est à 60 secondes.', 'const message = {\n  ItemId: "sintel",\n  [[PositionTicks]]: 60 * [[10_000_000]]\n}', ['RunTimeTicks', '1000'], 'Des secondes aux ticks : on multiplie par 10 millions.'),
    'api-4#y1',
  ]),
]
