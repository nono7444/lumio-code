import { L, N, NA, Q, F, B, O, E, X, M, RAD, PRO } from './outils.js'
const SON = 'const SONARR = "http://sonarr:8989/api/v3"\nconst headers = { "X-Api-Key": process.env.SONARR_KEY }\n\n'
// Chapitre « Radarr, Sonarr, Prowlarr ».
export default [
  L('api-5', 'X-Api-Key', 'Parler à Radarr', ['X-Api-Key', '/movie'], [
    N('Sa clé à lui', 'Radarr veut sa clé dans une note nommée X-Api-Key.', 'Chaque guichet a ses habitudes. Jellyfin lit Authorization, Radarr lit X-Api-Key. La clé se trouve dans ses Réglages, puis Général.\n\nC’est ton serveur qui lui parle, jamais l’appli.', RAD + 'const r = await fetch(`${RADARR}/movie`, { headers })\nconsole.log(r.status)', '200', '`"X-Api-Key"` : entre guillemets, à cause des tirets.', '`/api/v3` : toutes ses routes commencent comme ça.'),
    N('Les films suivis', '/movie donne les films que Radarr surveille.', '`hasFile` dit si le fichier est déjà arrivé.', RAD + 'const r = await fetch(`${RADARR}/movie`, { headers })\nconst l = await r.json()\nfor (const f of l) console.log(f.title, f.hasFile)', 'Sintel true', '`f.title` : le titre, sans majuscule cette fois.', '`true` : le film est prêt.'),
    'api-5#1',
    F('Complète pour demander les films à Radarr.', 'const headers = { "[[X-Api-Key]]": process.env.RADARR_KEY }\nconst r = await fetch(`${RADARR}[[/movie]]`, { headers })', ['Authorization', '/Items'], 'La note de Radarr, puis sa route.'),
    'api-5#y2',
  ]),
  L('api-5b', '/rootfolder', 'Où ranger, en quelle qualité', ['/rootfolder', '/qualityprofile'], [
    N('Le dossier', '/rootfolder donne le dossier où Radarr range les films.', 'Avant de commander un meuble, tu dis dans quelle pièce le mettre. Tu apprends aussi la place libre, `freeSpace`.', RAD + 'const r = await fetch(`${RADARR}/rootfolder`, { headers })\nconst l = await r.json()\nconsole.log(l[0].path)', '/films', '`l[0]` : le premier dossier.', '`path` : son chemin.'),
    N('La qualité', '/qualityprofile donne les qualités possibles.', 'Chaque profil a un numéro, `id`. C’est ce numéro que Radarr veut, pas le nom.', RAD + 'const r = await fetch(`${RADARR}/qualityprofile`, { headers })\nconst l = await r.json()\nfor (const p of l) console.log(p.id, p.name)', '4 HD-1080p\n5 Ultra-HD', '4 est le numéro du profil HD-1080p.'),
    'api-5#3',
    X('api-5#y0', { plan: ['Demande la liste des dossiers.', 'Prends `freeSpace` du premier.', 'Divise trois fois par 1024 et arrondis.'], hint: 'freeSpace / 1024 / 1024 / 1024', sol: RAD + 'async function place() {\n  const r = await fetch(`${RADARR}/rootfolder`, { headers })\n  const [dossier] = await r.json()\n  return `${Math.round(dossier.freeSpace / 1024 / 1024 / 1024)} Go`\n}\nplace().then(t => console.log(t))' }),
    'api-5#y1',
  ]),
  L('api-5c', '/queue', 'Où en est le téléchargement ?', ['/queue', 'le pourcentage'], [
    N('Ce qui arrive', '/queue donne les fichiers en train d’arriver.', '`size` est la taille du fichier, `sizeleft` ce qu’il reste à prendre. La liste est dans `records`.', RAD + 'const r = await fetch(`${RADARR}/queue`, { headers })\nconst d = await r.json()\nconst f = d.records[0]\nconsole.log(f.size, f.sizeleft)', '1000 250', '1000 en tout, 250 encore à prendre.'),
    N('Calculer le pourcentage', 'Ce qui est arrivé, divisé par le total, fois 100.', 'Tu as mangé 6 parts sur 8 : 6 / 8 * 100, ça fait 75 %.', 'const size = 1000\nconst sizeleft = 250\nconst recu = size - sizeleft\nconsole.log(`${Math.round(recu / size * 100)} %`)', '75 %', '`size - sizeleft` : ce qui est déjà là.', '`Math.round` : un nombre rond.'),
    Q('size vaut 200, sizeleft vaut 100. Quel pourcentage ?', ['100 %', '50 %', '200 %'], 1, 'La moitié est arrivée.'),
    'api-10#y0',
    E('Écris avance() : elle demande /queue et rend un texte comme « Sintel.2010.1080p : 75 % ».', ['Prends le premier de `records`.', 'Calcule ce qui est reçu.', 'Rends le titre et le pourcentage.'], RAD, 'async function avance() {\n  const r = await fetch(`${RADARR}/queue`, { headers })\n  const d = await r.json()\n  const f = d.records[0]\n  return `${f.title} : ${Math.round((f.size - f.sizeleft) / f.size * 100)} %`\n}\navance().then(t => console.log(t))', '(f.size - f.sizeleft) / f.size * 100', 'Sintel.2010.1080p : 75 %'),
  ]),
  L('api-5d', 'POST /movie', 'Demander un film', ['/movie/lookup', 'monitored'], [
    N('Trouver le film', '/movie/lookup cherche un film, même si tu ne l’as pas.', '`term=tmdb:133701` : tmdb est un grand catalogue de films. Chaque film y a un numéro.', RAD + 'const r = await fetch(`${RADARR}/movie/lookup?term=tmdb:133701`, { headers })\nconst l = await r.json()\nconsole.log(l[0].title, l[0].tmdbId)', 'Tears of Steel 133701', '`l[0]` : le premier résultat.'),
    N('Surveiller et chercher', 'monitored: true demande à Radarr de surveiller le film.', '`addOptions: { searchForMovie: true }` ajoute : « et cherche-le tout de suite ».\n\nAvec le profil et le dossier, voilà la fiche complète à envoyer.', 'const fiche = {\n  title: "Tears of Steel",\n  tmdbId: 133701,\n  qualityProfileId: 4,\n  rootFolderPath: "/films",\n  monitored: true,\n  addOptions: { searchForMovie: true }\n}\nconsole.log(Object.entries(fiche).length, "informations")', '6 informations', 'Les quatre premières sont obligatoires.', 'Les deux dernières lancent la recherche.'),
    M('Associe chaque information à son rôle.', ['tmdbId', 'Quel film'], ['qualityProfileId', 'Quelle qualité'], ['rootFolderPath', 'Quel dossier'], ['monitored', 'À surveiller']),
    X('api-5#4', { plan: ['Avec `Promise.all`, cherche le film, les profils et les dossiers.', 'Prends le premier de chaque.', 'Envoie la fiche en POST à /movie.', 'Rends le titre.'] }),
  ]),
  L('api-5e', 'Sonarr', 'Les séries', ['Sonarr', '/calendar'], [
    N('Le frère de Radarr', 'Sonarr fait pour les séries ce que Radarr fait pour les films.', 'Mêmes routes, même note X-Api-Key. Seules la machine, la porte et la clé changent.', SON + 'const r = await fetch(`${SONARR}/calendar`, { headers })\nconsole.log(r.status)', '200', '`sonarr:8989` : une autre machine, une autre porte.'),
    N('Le calendrier', '/calendar donne les épisodes qui sortent bientôt.', 'Le programme télé de tes séries.', SON + 'const r = await fetch(`${SONARR}/calendar`, { headers })\nconst l = await r.json()\nfor (const e of l) console.log(e.series.title, e.episodeNumber, e.hasFile)', 'Pioneer One 1 false\nPioneer One 2 true', '`e.series.title` : le nom de la série.', '`e.hasFile` : l’épisode est-il arrivé ?'),
    Q('Que faut-il changer pour passer de Radarr à Sonarr ?', ['La machine, la porte et la clé', 'Tout', 'Rien'], 0, 'La façon de demander reste la même.'),
    'api-5#x0',
  ]),
  L('api-6', 'Prowlarr', 'Chercher un fichier', ['/indexer', '/search'], [
    N('L’interprète', 'Prowlarr parle à beaucoup de sites et te répond toujours pareil.', 'Il y a beaucoup de sites, et chacun répond à sa façon. Prowlarr traduit. `/api/v1/indexer` donne la liste de ces sites.\n\nN’y branche que ce que tu as le droit de télécharger.', PRO + 'const r = await fetch(`${PROWLARR}/api/v1/indexer`, { headers })\nconst l = await r.json()\nfor (const s of l) console.log(s.name, s.enable)', 'Films libres true\nArchives false', '`enable` : le site est-il activé ?'),
    N('Chercher partout', '/search cherche sur tous les sites d’un coup.', 'Une seule question, et Prowlarr interroge tout le monde. `seeders` est le nombre de gens qui partagent le fichier.', PRO + 'const q = new URLSearchParams({ query: "sintel" })\nconst r = await fetch(`${PROWLARR}/api/v1/search?${q}`, { headers })\nconst l = await r.json()\nconsole.log(l[0].title, l[0].seeders)', 'Sintel.2010.2160p.WEB.mkv 12', '`query` : le texte cherché.'),
    F('Complète pour chercher un film avec Prowlarr.', 'const q = new URLSearchParams({ [[query]]: "spring" })\nconst r = await fetch(`${PROWLARR}/api/v1/[[search]]?${q}`, { headers })', ['searchTerm', 'indexer'], 'Chaque API a ses mots : ici, query et search.'),
    'api-6#x0', 'api-6#y1',
  ], ['api-6#y2']),
  L('api-6b', '.toFixed', 'Écrire une taille', ['.toFixed', '1e9'], [
    N('Un chiffre après la virgule', '.toFixed(1) garde un chiffre après la virgule.', '1.3981 Go est difficile à lire. 1.4 Go suffit. Le résultat est un texte.', 'const taille = 1.3981\nconsole.log(taille.toFixed(1))', '1.4', '`.toFixed(1)` : un chiffre. `.toFixed(2)` : deux.'),
    N('Un milliard, en court', '1e9 veut dire 1 suivi de 9 zéros : un milliard.', 'C’est une abréviation. Un milliard d’octets fait 1 Go. Un million, `1e6`, fait 1 Mo.', 'const octets = 5200000000\nconsole.log(octets / 1e9)', '5.2', '`octets / 1e9` : la taille en Go.'),
    Q('Que vaut 1e3 ?', ['13', '1000', '3'], 1, '1 suivi de 3 zéros.'),
    F('Complète pour afficher « 2.35 Go ».', 'const octets = 2354000000\nconsole.log((octets / [[1e9]]).[[toFixed]](2), "Go")', ['1e6', 'round'], 'On divise par un milliard, puis on garde deux chiffres.'),
    'api-6#y0',
  ]),
  L('api-6c', '429', 'Garder le meilleur', ['trop de demandes', 'plusieurs conditions dans .filter'], [
    N('Doucement', '429 veut dire « trop de demandes ». Il faut attendre.', 'Tu sonnes vingt fois à la porte : on finit par ne plus t’ouvrir. Insister peut faire bloquer ton compte.', 'const status = 429\nif (status === 429) {\n  console.log("J’attends avant de redemander")\n}', 'J’attends avant de redemander', 'On regarde le numéro, puis on ralentit.'),
    N('Trier le bon grain', 'Dans .filter, && demande plusieurs choses à la fois.', 'Un bon fichier a des sources, il est en 1080p, et ce n’est pas une copie filmée au cinéma (CAM).', 'const l = [\n  { title: "Sintel.1080p.CAM", seeders: 90 },\n  { title: "Sintel.1080p.WEB", seeders: 48 },\n  { title: "Sintel.720p.WEB", seeders: 0 }\n]\nconst bons = l.filter(x => x.seeders > 0 && !x.title.includes("CAM"))\nconsole.log(bons.map(x => x.title))', '["Sintel.1080p.WEB"]', '`seeders > 0` : quelqu’un le partage.', '`!…includes("CAM")` : pas une copie filmée.'),
    'api-6#3',
    Q('Quel fichier passe : seeders > 0 && title.includes("1080p") ?', ['1080p, 0 source', '1080p, 12 sources', '720p, 50 sources'], 1, 'Il faut les deux conditions.'),
    X('api-6#4', { plan: ['Cherche avec `/api/v1/search`.', 'Garde : des sources, 1080p, pas CAM.', 'Trie du plus de sources au moins.', 'Rends les titres.'] }),
  ]),
  L('api-6d', 'Torznab', 'Une réponse en XML', ['Torznab', 'r.text( )'], [
    N('Une autre langue', 'Torznab est la langue que Prowlarr, Radarr et Sonarr parlent entre eux.', '`t` dit ce que tu veux faire, `q` est le texte cherché, `cat` la catégorie (2000 pour les films, 5000 pour les séries), `apikey` ta clé.', 'const q = new URLSearchParams({ t: "movie", q: "sintel", cat: 2000 })\nconsole.log(`/1/api?${q}`)', '/1/api?t=movie&q=sintel&cat=2000', '`t: "movie"` : je cherche un film.', '`cat: 2000` : dans la catégorie des films.'),
    N('Lire un simple texte', 'r.text() ouvre l’enveloppe sans la transformer en fiche.', 'Torznab répond en XML : ça ressemble au HTML, avec des balises. Ce n’est pas du JSON, donc r.json() planterait.', 'const cle = process.env.PROWLARR_KEY\nconst r = await fetch(`http://prowlarr:9696/1/api?t=caps&apikey=${cle}`)\nconst xml = await r.text()\nconsole.log(xml.match(/name="([a-zA-Z]+)"/)[1])', 'Movies', '`await r.text()` : la réponse, en texte.', '`.match` : on y cherche un nom entre guillemets.'),
    'api-6#2',
    Q('La réponse commence par <caps>. Comment l’ouvrir ?', ['r.json()', 'r.text()'], 1, 'Des balises : ce n’est pas du JSON.'),
    E('Écris premier(texte) : cherche avec t=search et q, et rends le titre du premier résultat (entre <title> et </title>).', ['Prépare `t`, `q` et `apikey`.', 'Ouvre avec `r.text()`.', 'Attrape le titre avec `.match`.'], 'const PROWLARR = "http://prowlarr:9696"\nconst CLE = process.env.PROWLARR_KEY\n\n', 'async function premier(texte) {\n  const q = new URLSearchParams({ t: "search", q: texte, apikey: CLE })\n  const r = await fetch(`${PROWLARR}/1/api?${q}`)\n  const xml = await r.text()\n  return xml.match(/<title>([^<]*)</)[1]\n}\npremier("sintel").then(t => console.log(t))', 'xml.match(/<title>([^<]*)</)[1]', 'Sintel.2010.2160p.WEB.mkv'),
  ]),
]
