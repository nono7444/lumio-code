import { L, N, NA, P, Q, F, B, O, E, X, M, IA, UN } from './outils.js'
const HASH = '5301d943b64fa79bc6e1ab36fae18dec67995bfb'
// Chapitre « Les trackers » : un tracker public et légal (Archive.org), et un logiciel libre de tracker privé (UNIT3D).
export default [
  L('api-10', 'tracker', 'Un annuaire', ['tracker', 'seeder'], [
    N('Qui a ce fichier ?', 'Un tracker est un annuaire. Il dit qui a un fichier en ce moment.', 'Avec BitTorrent, un fichier est coupé en morceaux. Chacun prend des morceaux et en donne aux autres.\n\nLe tracker ne contient pas le film. Il présente les gens, puis ils se parlent directement.', 'const annuaire = { sintel: ["10.0.0.2", "10.0.0.3"] }\nconsole.log(annuaire.sintel)', '["10.0.0.2","10.0.0.3"]', '`annuaire.sintel` : les appareils qui ont Sintel.'),
    P('Celui qui partage', 'Un seeder a tout le fichier et le partage.', 'Un leecher n’a pas encore tout : il prend des morceaux, et donne ceux qu’il a déjà. Tous ensemble, on les appelle des pairs.', [['Seeder', 'J’ai tout. Sers-toi.'], ['Leecher', 'Il me manque la fin, mais j’ai le début.']]),
    'api-10#1', 'api-10#3',
    Q('Un fichier a 0 seeder. Que risques-tu ?', ['Il arrive plus vite', 'Il n’arrive peut-être jamais en entier'], 1, 'Personne n’a tout le fichier.'),
  ]),
  L('api-10b', 'info_hash', 'Le fichier .torrent', ['info_hash', 'Math.ceil'], [
    N('La carte d’identité', 'info_hash est l’empreinte du torrent. Chaque torrent a la sienne.', 'Le fichier .torrent est une petite fiche, pas le film. `announce` est l’adresse du tracker. `info` décrit le fichier.\n\nL’empreinte est calculée à partir de `info`, comme une empreinte digitale.', 'const torrent = {\n  announce: "http://tracker:6969/announce",\n  info: { name: "Sintel.mkv", length: 1048576 },\n  info_hash: "5301d943"\n}\nconsole.log(torrent.info.name, torrent.info_hash)', 'Sintel.mkv 5301d943', '`info_hash` : on l’a raccourcie ici. En vrai, elle a 40 signes.'),
    N('Arrondir vers le haut', 'Math.ceil arrondit toujours vers le haut.', '10 personnes, des voitures de 4 places : il faut 3 voitures, même si la dernière n’est pas pleine. Pareil pour les morceaux d’un fichier.', 'console.log(10 / 4)\nconsole.log(Math.ceil(10 / 4))', '2.5\n3', '`Math.ceil(2.5)` : 3.'),
    Q('Que donne Math.ceil(7.1) ?', ['7', '8'], 1, 'Toujours vers le haut.'),
    'api-10#x1',
    'api-10#8',
  ]),
  L('api-10c', 'bencode', 'La langue des trackers', ['le bencode', '.join'], [
    N('Un format très court', 'Le bencode écrit i5e pour le nombre 5, et 4:film pour le texte « film ».', 'Les trackers ne répondent pas en JSON.\n\nUn nombre va entre i et e. Un texte a sa longueur devant. Une liste va entre l et e.', 'const nombre = 1800\nconst texte = "film"\nconsole.log(`i${nombre}e`)\nconsole.log(`${texte.length}:${texte}`)', 'i1800e\n4:film', '`i1800e` : le nombre 1800.', '`4:film` : un texte de 4 lettres.'),
    N('Coller une liste', '.join colle tous les éléments d’une liste en un seul texte.', 'Des perles sur un fil. Entre les parenthèses, tu dis ce qu’on met entre chaque perle.', 'const l = ["Léa", "Max", "Zoé"]\nconsole.log(l.join(" et "))\nconsole.log(l.join(""))', 'Léa et Max et Zoé\nLéaMaxZoé', '`join(" et ")` : avec « et » entre chaque.', '`join("")` : tout collé.'),
    'api-10#6',
    F('Complète pour écrire la liste en bencode : li1ei2ee.', 'const l = ["i1e", "i2e"]\nconsole.log(`l${l.[[join]]([[""]])}e`)', ['split', '", "'], 'On colle tout, sans rien entre les deux.'),
    'api-10#x0',
  ]),
  L('api-10d', '.slice', 'Couper un texte', ['.indexOf', '.slice'], [
    N('À quelle place ?', '.indexOf donne la place d’un signe dans un texte.', 'Tu comptes les lettres à partir de zéro, jusqu’à la trouver.', 'const b = "4:silo"\nconsole.log(b.indexOf(":"))', '1', 'Le 4 est à la place 0, le « : » à la place 1.'),
    N('Garder un bout', '.slice(début, fin) garde un bout de texte.', 'Une paire de ciseaux. Le début est compris, la fin ne l’est pas. Sans fin, on garde tout le reste.', 'const mot = "Lumio"\nconsole.log(mot.slice(0, 2))\nconsole.log(mot.slice(2))', 'Lu\nmio', '`slice(0, 2)` : les places 0 et 1.', '`slice(2)` : de la place 2 jusqu’au bout.'),
    Q('"Sintel".slice(0, 3) donne…', ['"Sin"', '"Sint"', '"tel"'], 0, 'Les places 0, 1 et 2.'),
    F('Complète pour garder ce qui est avant le tiret.', 'const nom = "S1-Pilote"\nconst i = nom.[[indexOf]]("-")\nconsole.log(nom.[[slice]](0, i))', ['length', 'join'], 'On trouve la place, puis on coupe.'),
    'api-10#y1',
  ]),
  L('api-10e', 'announce', 'S’annoncer', ['s’annoncer', 'complete'], [
    N('Me voilà', 'Ton logiciel dit au tracker : je suis là, et je veux ce fichier.', '`info_hash` : quel fichier. `peer_id` : qui je suis. `port` : ma porte. `left` : ce qu’il me reste à prendre.\n\n`event` vaut started au début, completed à la fin, stopped en partant.', 'const q = new URLSearchParams({\n  info_hash: "' + HASH + '",\n  peer_id: "-LU0001-123456789012",\n  port: 6881,\n  left: 1000\n})\nconst r = await fetch(`http://tracker:6969/announce?${q}`)\nconsole.log(r.status)', '200', '`left: 1000` : je n’ai pas encore tout.'),
    N('Combien partagent ?', 'complete compte les seeders, incomplete les leechers.', 'La réponse est en bencode. On y cherche le nombre avec .match. `Number` change le texte en nombre.', 'const texte = "d8:completei4e10:incompletei7ee"\nconst m = texte.match(/8:completei([0-9]+)e/)\nconsole.log(Number(m[1]), "seeders")', '4 seeders', '`8:complete` : un mot de 8 lettres.', '`i([0-9]+)e` : le nombre qui suit, attrapé.'),
    'api-10#7', 'api-10#y2',
    X('api-10#9', { plan: ['Prépare les quatre précisions.', 'Demande au tracker, ouvre avec `r.text()`.', 'Attrape le nombre après complete.', 'Rends-le avec `Number`.'] }),
  ]),
  L('api-10f', 'Set', 'À toi d’être le tracker', ['new Set', '.add et .delete'], [
    N('Une liste sans doublon', 'Un Set est une liste où chaque chose n’est rangée qu’une fois.', 'La liste des présents : si Léa dit deux fois « présente », tu ne l’écris qu’une fois.\n\n`[...s]` le retransforme en liste ordinaire.', 'const s = new Set(["tv", "mac", "tv"])\nconsole.log([...s])', '["tv","mac"]', 'tv était là deux fois. Il n’en reste qu’un.'),
    N('Arriver et partir', '.add ajoute, .delete enlève.', 'Quelqu’un entre, quelqu’un sort.', 'const s = new Set()\ns.add("tv")\ns.add("mac")\ns.delete("tv")\nconsole.log([...s])', '["mac"]', '`s.add("tv")` : la télé arrive.', '`s.delete("tv")` : la télé s’en va.'),
    Q('On ajoute trois fois "tv" dans un Set vide. Combien d’éléments ?', ['1', '3'], 0, 'Pas de doublon.'),
    F('Complète : le Mac arrive, le téléphone s’en va.', 'const pairs = new Set(["tel"])\npairs.[[add]]("mac")\npairs.[[delete]]("tel")', ['push', 'filter'], '.add pour arriver, .delete pour partir.'),
    X('api-10#10', { plan: ['Crée un `Set` pour ce fichier s’il n’existe pas.', '« stopped » : enlève. Sinon : ajoute.', 'Rends les autres, sans toi.'] }),
  ]),
  L('api-11', '/metadata', 'Archive.org', ['Archive.org', 'une fiche vide'], [
    N('Une bibliothèque ouverte', 'Archive.org prête des films libres. Son API ne demande pas de clé.', '`/metadata/` suivi du nom donne la fiche. Elle indique la licence : lis-la avant de télécharger.', IA + 'const r = await fetch(`${IA}/metadata/Sintel`)\nconst d = await r.json()\nconsole.log(d.metadata.title)\nconsole.log(d.metadata.licenseurl)', 'Sintel\nhttp://creativecommons.org/licenses/by/3.0/', '`d.metadata` : la description du film.'),
    N('Quand il n’y a rien', 'Une fiche inconnue répond 200, avec une fiche vide.', 'Tu demandes un livre, on te rend une boîte vide avec le sourire. Il faut regarder dedans.\n\n`?.` évite de planter, `??` donne une valeur de secours.', IA + 'const r = await fetch(`${IA}/metadata/rien-du-tout`)\nconst d = await r.json()\nconsole.log(r.ok)\nconsole.log(d.metadata?.title ?? "Pas trouvé")', 'true\nPas trouvé', '`r.ok` est vrai : ça ne suffit pas.', '`d.metadata?.title` : rien, donc « Pas trouvé ».'),
    'api-11#7', 'api-11#y1', 'api-11#y0',
  ]),
  L('api-11b', 'fl[]', 'Chercher dans le catalogue', ['/advancedsearch.php', 'fl[]'], [
    N('La recherche', '/advancedsearch.php cherche dans tout le catalogue.', '`q` est la recherche. `rows` est le nombre de résultats. Il faut `output: "json"`, sinon tu reçois une page web.\n\nLes résultats sont dans `response.docs`.', IA + 'const q = new URLSearchParams({ q: "title:(sintel) AND mediatype:movies", output: "json" })\nconst r = await fetch(`${IA}/advancedsearch.php?${q}`)\nconst d = await r.json()\nconsole.log(d.response.numFound)', '1', '`title:(sintel)` : dans le titre.', '`mediatype:movies` : seulement des films.'),
    N('Seulement ce qui sert', 'fl[] dit quelle information tu veux recevoir.', 'Au lieu de toute la fiche, tu demandes juste le titre. La réponse est plus légère.', IA + 'const q = new URLSearchParams({ q: "title:(big)", "fl[]": "title", output: "json" })\nconst r = await fetch(`${IA}/advancedsearch.php?${q}`)\nconst d = await r.json()\nconsole.log(JSON.stringify(d.response.docs[0]))', '{"title":"Big Buck Bunny"}', '`"fl[]"` : entre guillemets, à cause des crochets.'),
    'api-11#2', 'api-11#3', 'api-11#x0',
    X('api-11#8', { plan: ['Prépare `q`, `fl[]`, `rows` et `output`.', 'Demande et vérifie.', 'Rends les titres de `response.docs`.'] }),
  ]),
  L('api-11c', 'magnet', 'Un lien magnet', ['btih', 'magnet'], [
    N('Trouver l’empreinte', 'btih est l’info_hash du torrent, dans la fiche d’Archive.org.', 'La fiche a une liste de fichiers. On cherche celui dont le `format` est « Archive BitTorrent ».', IA + 'const r = await fetch(`${IA}/metadata/Sintel`)\nconst d = await r.json()\nconst t = d.files.find(f => f.format === "Archive BitTorrent")\nconsole.log(t.btih)', '5301d943b64fa79bc6e1ab36fae18dec67995bfb', '`d.files.find(…)` : le bon fichier dans la liste.', '`t.btih` : son empreinte.'),
    N('Tout dans un lien', 'Un lien magnet désigne un fichier par son empreinte.', 'Au lieu d’envoyer le livre, tu donnes son numéro : n’importe quelle librairie le retrouve.\n\n`xt=urn:btih:` est suivi de l’empreinte, `dn` du nom, `tr` du tracker.', 'const btih = "abc123"\nconsole.log(`magnet:?xt=urn:btih:${btih}&dn=Sintel`)', 'magnet:?xt=urn:btih:abc123&dn=Sintel', '`?` et `&` : comme dans une adresse ordinaire.'),
    'api-11#6', 'api-11#x1',
    X('api-11#9', { plan: ['Demande la fiche.', 'Cherche le bon fichier avec `d.files?.find`.', 'Rends le lien, ou null.'] }),
  ]),
  L('api-11d', 'encode', 'Protéger une adresse', ['encodeURIComponent', '.get( )'], [
    N('Des signes spéciaux', 'encodeURIComponent remplace les signes qui gênent dans une adresse.', 'Tu veux mettre une adresse dans une adresse. Ses « : » et « / » sèment la pagaille. On les remplace par un code.', 'const tr = "http://tracker:6969/announce"\nconsole.log(encodeURIComponent(tr))', 'http%3A%2F%2Ftracker%3A6969%2Fannounce', '`%3A` remplace « : ».', '`%2F` remplace « / ».'),
    N('Relire une précision', 'URLSearchParams sait aussi lire. .get donne la valeur.', 'Tu lui donnes ce qui suit le « ? ». Il retrouve chaque précision, et remet les espaces.', 'const q = new URLSearchParams("limit=5&titre=Big+Buck")\nconsole.log(q.get("titre"))', 'Big Buck', '`q.get("titre")` : la valeur de titre.'),
    F('Complète pour ajouter le tracker au lien.', 'const lien = `magnet:?xt=urn:btih:abc&tr=${[[encodeURIComponent]](tracker)}`', ['JSON.stringify', 'Number'], 'Une adresse dans une adresse : il faut la protéger.'),
    Q('new URLSearchParams("a=1&b=2").get("b") donne…', ['"1"', '"2"', '"b=2"'], 1, 'La valeur de b, en texte.'),
    'api-11#y2',
  ]),
  L('api-12', 'ratio', 'Rendre ce qu’on a pris', ['tracker privé', 'le ratio'], [
    N('Sur invitation', 'Un tracker privé demande un compte, et note ce que chacun partage.', 'Un club, avec une carte de membre. Beaucoup utilisent un logiciel libre, UNIT3D. On s’exerce sur une copie, avec des films libres.', UN + 'const r = await fetch(`${SITE}/api/user`, { headers })\nconst moi = await r.json()\nconsole.log(moi.username)', 'lumio', '`Bearer` : ta clé, comme pour Lumio.'),
    N('Donner et prendre', 'Le ratio est ce que tu as donné, divisé par ce que tu as pris.', 'À 1, tu as rendu autant que tu as pris. Trop bas, le site peut limiter ton compte.', 'const donne = 50\nconst pris = 20\nconsole.log(donne / pris)', '2.5', '2.5 : tu as donné deux fois et demie ce que tu as pris.'),
    Q('Tu as pris 10 Go et donné 5 Go. Ton ratio ?', ['2', '0.5', '15'], 1, '5 divisé par 10.'),
    X('api-12#x1', { plan: ['Si `recu` vaut 0, rends `Infinity`, c’est-à-dire l’infini.', 'Sinon, divise.', 'Garde 2 chiffres, puis refais un nombre.'] }),
    'api-12#x0',
  ]),
  L('api-12b', 'attributes', 'Chercher sur le site', ['/torrents/filter', 'attributes'], [
    N('La recherche', '/api/torrents/filter cherche dans le site.', '`name` : le titre. `tmdbId` : le numéro du film. La liste des résultats est dans `data`.', UN + 'const q = new URLSearchParams({ name: "sintel" })\nconst r = await fetch(`${SITE}/api/torrents/filter?${q}`, { headers })\nconst d = await r.json()\nconsole.log(d.data.length, "résultats")', '3 résultats', '`d.data` : la liste.'),
    N('Un étage de plus', 'Les informations de chaque torrent sont dans attributes.', 'Une boîte dans la boîte. Si tu oublies cet étage, tu obtiens undefined.', 'const t = {\n  id: "11",\n  attributes: { name: "Sintel 2010 1080p WEB", seeders: 48 }\n}\nconsole.log(t.seeders)\nconsole.log(t.attributes.seeders)', 'undefined\n48', '`t.seeders` : rien à cet étage.', '`t.attributes.seeders` : trouvé.'),
    'api-12#5', 'api-12#6', 'api-12#y0', 'api-12#y1',
  ]),
  L('api-12c', 'passkey', 'Ce qui reste secret', ['passkey', '.lastIndexOf'], [
    N('Ton nom caché dans le lien', 'La passkey est ta clé personnelle, cachée dans l’adresse du tracker.', 'Elle dit au tracker que c’est toi. Un .torrent pris sur un site privé porte ton nom : ne le donne à personne.\n\n`download_link` contient aussi une clé. Garde-le sur ton serveur.', 'const adresse = "https://tracker.exemple/announce/ma-passkey"\nconsole.log(adresse.split("/")[4])', 'ma-passkey', 'N’importe qui peut la lire dans l’adresse.'),
    N('La dernière place', '.lastIndexOf donne la place du dernier signe trouvé.', '.indexOf part du début. .lastIndexOf part de la fin. Pratique pour une adresse pleine de points.', 'const nom = "film.2010.mkv"\nconsole.log(nom.indexOf("."))\nconsole.log(nom.lastIndexOf("."))', '4\n9', 'Le premier point est à la place 4, le dernier à la place 9.'),
    'api-12#2', 'api-12#3', 'api-12#8', 'api-12#y2',
    X('api-12#9', { plan: ['Cherche avec `tmdbId`, vérifie la réponse.', 'Sors les `attributes`.', 'Garde 1080p avec au moins un seeder.', 'Trie, et rends le premier ou null.'] }),
  ]),
]
