import { EX, STEPS, MORE } from './exemples.js'
import mdn from './mdn.json' with { type: 'json' }
// Lexique : une définition simple par mot. Les clés sont écrites comme dans le code.
const web = {
  '<h1>': 'Le grand titre de la page. Un seul par page.', '<h2>': 'Un sous-titre, plus petit que h1.', '<p>': 'Un paragraphe de texte.', '<ul>': 'Une liste à puces. Elle contient des <li>.', '<li>': 'Un élément d’une liste.',
  '<a>': 'Un lien vers une autre page.', '<img>': 'Une image.', '<div>': 'Une boîte vide : tu mets ce que tu veux dedans.', '<span>': 'Une petite boîte dans une ligne de texte.', '<button>': 'Un bouton sur lequel on appuie.', '<b>': 'Du texte en gras.',
  '<style>': 'La zone de la page où l’on écrit le CSS.', '<script>': 'La zone de la page où l’on écrit le JavaScript.', '<form>': 'Un formulaire : il regroupe des champs et un bouton.', '<label>': 'L’étiquette d’un champ, le texte qui dit quoi remplir.', '<input>': 'Un champ à remplir.',
  '<!doctype html>': 'La toute première ligne d’une page. Elle demande les règles d’aujourd’hui.', '<html>': 'Entoure toute la page.', '<head>': 'La tête de la page : ses réglages, que l’on ne voit pas à l’écran.', '<body>': 'Le corps de la page : tout ce que l’on voit.', '<title>': 'Le nom écrit sur l’onglet.', '<meta>': 'Un réglage de la page, écrit dans la tête. Il ne se ferme pas.', '<link>': 'Relie la page à un autre fichier, comme style.css. Il ne se ferme pas.',
  lang: 'La langue de la page : fr pour le français, en pour l’anglais.', charset: 'La façon de lire les lettres. utf-8 connaît tous les accents.', rel: 'Dit à quoi sert le fichier relié. stylesheet veut dire « feuille de style ».',
  placeholder: 'L’exemple gris affiché dans une case vide.', body: 'La page entière.',
  '<main>': 'Le contenu principal de la page.', '<header>': 'Le haut de la page.', '<footer>': 'Le bas de la page.', '<nav>': 'La zone des liens du menu.', '<section>': 'Une partie de la page, avec son propre sujet.', '<article>': 'Un contenu qui se suffit à lui-même, comme une carte de film.',
  href: 'L’adresse vers laquelle un lien emmène.', src: 'L’adresse du fichier à afficher (source).', alt: 'La description d’une image, pour ceux qui ne la voient pas.', class: 'Un nom que tu donnes à une boîte. Pour la décorer, reprends-le avec un point : .carte', id: 'Un nom unique dans la page, repris avec un dièse : #demander', for: 'Dit à quel champ appartient l’étiquette. Il reprend l’id du champ.', type: 'Le genre de champ : texte, mot de passe, case à cocher…',
  color: 'La couleur du texte.', background: 'Le fond : une couleur, une image ou un dégradé.', padding: 'L’espace à l’intérieur, entre le bord et le contenu.', margin: 'L’espace à l’extérieur, entre cette boîte et les autres.', 'border-radius': 'L’arrondi des coins.', border: 'Le trait autour d’une boîte.', 'font-size': 'La taille du texte.',
  display: 'La façon dont une boîte range ce qu’elle contient : block (l’un sous l’autre), flex (côte à côte), grid (en quadrillage).', flex: 'Met ce qu’il y a dans la boîte côte à côte.', grid: 'Range ce qu’il y a dans la boîte en quadrillage, comme des cases.', gap: 'La place laissée entre les choses rangées dans la boîte.', 'justify-content': 'Place les choses de gauche à droite : au début, au milieu, à la fin.', 'align-items': 'Place les choses de haut en bas, quand elles sont côte à côte.', 'flex-direction': 'Le sens de rangement : row pour une ligne, column pour une colonne.', 'space-between': 'Met toute la place libre entre les choses : une à chaque bout.',
  'grid-template-columns': 'Le nombre de colonnes et leur largeur.', repeat: 'Répète une valeur : repeat(3, 1fr) équivaut à 1fr 1fr 1fr.', fr: 'Une part de la place libre.', 'aspect-ratio': 'La forme d’une boîte, largeur / hauteur. 2 / 3 est le format d’une affiche.', minmax: 'Une largeur minimale et une largeur maximale.', 'auto-fit': 'Met autant de colonnes que la place le permet.',
  '@media': 'Des règles appliquées seulement si l’écran remplit une condition.', 'min-width': 'Largeur minimale.', 'min-height': 'Hauteur minimale.', clamp: 'Une taille avec un minimum, une valeur idéale et un maximum.', vw: 'Un centième de la largeur de l’écran.', vh: 'Un centième de la hauteur de l’écran.', px: 'Pixel, l’unité de taille à l’écran.', '@container': 'Des règles appliquées selon la taille d’une boîte, pas de l’écran.', 'container-type': 'Dit quelle boîte mesurer, pour adapter ce qu’elle contient.',
  ':root': 'La page entière. On y range les variables CSS.', 'var(': 'Relit une variable CSS.', transition: 'Étale un changement dans le temps, pour qu’il soit doux.', transform: 'Déplace, agrandit ou tourne un élément sans bouger les autres.', animation: 'Joue une animation décrite avec @keyframes.', '@keyframes': 'Les étapes d’une animation.', opacity: 'La transparence : 0 invisible, 1 opaque.', ':active': 'Pendant l’appui sur l’élément.', ':hover': 'Pendant que la souris est dessus.', ':not(': 'Vise tout, sauf ce qui est entre les parenthèses.', 'max-width': 'Largeur maximale : « jusqu’à ».', 'scale(': 'Agrandit ou rétrécit : 1 est la taille normale, 0.5 la moitié.', 'rotate(': 'Fait tourner. Un tour complet fait 360deg.', infinite: 'Rejoue l’animation sans fin.', solid: 'Un trait plein.', none: 'Aucun : rien n’est affiché, ou rien n’est joué.', ':checked': 'Quand la case est cochée.', ':has(': 'Vise un élément selon ce qu’il contient.', 'prefers-reduced-motion': 'Vrai si la personne a demandé moins d’animations sur son appareil.', 'linear-gradient': 'Un dégradé d’une couleur à une autre.', 'backdrop-filter': 'Un effet appliqué à ce qui se trouve derrière, comme un flou.',
}
const js = {
  const: 'Crée une étiquette sur une valeur qui ne changera pas.', let: 'Crée une étiquette sur une valeur qui pourra changer.', 'console.log': 'Affiche un message dans la console.', 'console.error': 'Affiche un message d’erreur dans la console.', '=': 'Range la valeur de droite dans le nom de gauche. Ne veut pas dire « égal à ».', '===': 'Est-ce égal ? Répond vrai ou faux.', '!==': 'Est-ce différent ? Répond vrai ou faux.', '>=': 'Plus grand ou égal.', '<=': 'Plus petit ou égal.', '+=': 'Ajoute à la valeur actuelle : total += 5 ajoute 5 à total.', '++': 'Ajoute 1.', '%': 'Le reste d’une division : 125 % 60 donne 5.',
  if: 'Exécute le bloc seulement si la condition est vraie.', else: 'Le bloc exécuté quand la condition du if est fausse.', '&&': '« Et » : vrai si les deux côtés sont vrais.', '||': '« Ou » : vrai si au moins un côté est vrai.', '!': '« Non » : inverse vrai et faux.', '??': 'Donne une valeur de secours si la première est vide (null ou undefined).', '?.': 'Lit une info seulement si l’objet existe, sans planter sinon.', '...': 'Recopie tout le contenu d’un tableau ou d’un objet.', '${': 'Insère une valeur dans un texte entouré d’accents graves.',
  true: 'Vrai.', false: 'Faux.', null: 'Vide, exprès : il n’y a rien ici.', undefined: 'Pas encore de valeur, ou info qui n’existe pas.', function: 'Crée une fonction, un bout de code réutilisable.', return: 'Termine la fonction et rend un résultat.', '=>': 'Écriture courte d’une fonction : à gauche ce qu’elle reçoit, à droite ce qu’elle fait.',
  for: 'Répète un bloc de code.', of: 'Dans for (… of liste) : prend chaque élément, l’un après l’autre.', typeof: 'Donne le type d’une valeur, en texte : "string", "number"…', new: 'Fabrique un objet à partir d’un moule (une classe).', class: 'Un moule pour fabriquer des objets.', this: 'L’objet en cours, à l’intérieur d’une classe.', get: 'Dans une classe : une info calculée, lue sans parenthèses.', delete: 'Supprime une info d’un objet.', switch: 'Choisit un bloc selon une valeur, comme plusieurs if à la suite.', case: 'Un des choix d’un switch.', default: 'Le choix pris quand aucun autre ne convient. Dans « export default » : ce que le fichier donne en premier.',
  'Math.round': 'Arrondit au plus proche.', 'Math.floor': 'Arrondit vers le bas.', 'Math.min': 'Garde le plus petit nombre.', 'Math.max': 'Garde le plus grand nombre.', Number: 'Transforme un texte en nombre.', String: 'Transforme une valeur en texte.', '.length': 'Le nombre d’éléments d’un tableau, ou de lettres d’un texte.', '.push': 'Ajoute un élément à la fin d’un tableau.', '.map': 'Crée un nouveau tableau en transformant chaque élément.', '.filter': 'Crée un nouveau tableau avec les éléments qui passent le test.', '.find': 'Rend le premier élément qui passe le test, ou undefined.', '.some': 'Vrai si au moins un élément passe le test.', '.includes': 'Vrai si le texte ou le tableau contient cette valeur.', '.reduce': 'Résume un tableau en une seule valeur, tour après tour.', '.sort': 'Trie un tableau. La fonction compare deux éléments.', '.join': 'Colle les éléments d’un tableau en un texte.', '.split': 'Coupe un texte en tableau.', '.flat': 'Enlève un étage de tableau.', '.flatMap': 'Fait map, puis enlève un étage de tableau.', '.concat': 'Rend un nouveau tableau avec des éléments en plus.', '.replace': 'Remplace un morceau de texte par un autre.', '.trim': 'Enlève les espaces au début et à la fin.', '.toLowerCase': 'Met tout en minuscules.', '.toUpperCase': 'Met tout en majuscules.', '.normalize': 'Sépare les lettres de leurs accents, pour pouvoir les enlever.', '.matchAll': 'Trouve toutes les correspondances d’un motif dans un texte.', 'Object.entries': 'Transforme un objet en liste de paires nom / valeur.', 'Object.assign': 'Ajoute des infos à un objet.', 'Array.isArray': 'Vrai si la valeur est un tableau.', 'Date.now': 'L’heure actuelle, en millisecondes.', Map: 'Un carnet de paires clé / valeur : set pour écrire, get pour lire, has pour vérifier.', '.set': 'Note une valeur à côté d’une clé, dans un carnet (Map).', '.get': 'Relit ce qui est noté à côté d’une clé, dans un carnet (Map).', '.has': 'Vrai si la clé est déjà notée dans le carnet.', '.size': 'Le nombre de lignes d’un carnet (Map).', constructor: 'Lancé tout seul quand on fabrique un objet avec new : il remplit ses infos.', extends: 'Part d’un autre moule, et n’écrit que ce qui change.', '-=': 'Enlève de la valeur actuelle : vies -= 1 enlève 1 à vies.', 'crypto.randomUUID': 'Fabrique un identifiant unique au hasard.',
  async: 'Marque une fonction qui contient des attentes.', await: 'Attend le résultat d’une opération lente avant de continuer.', Promise: 'Une promesse : une valeur qui arrivera plus tard.', 'Promise.all': 'Attend plusieurs opérations en même temps. Échoue si une seule échoue.', 'Promise.allSettled': 'Attend plusieurs opérations et dit lesquelles ont réussi.', '.then': 'Ce qu’il faut faire quand la promesse est tenue.', '.catch': 'Ce qu’il faut faire quand la promesse échoue.', try: 'Essaie ce bloc. En cas d’erreur, passe à catch.', catch: 'Le bloc exécuté quand le try a échoué.', finally: 'Le bloc exécuté dans tous les cas.', throw: 'Lance une erreur et arrête la fonction.', Error: 'Un objet erreur, avec un message.', '.message': 'Le texte d’une erreur.', setTimeout: 'Lance une fonction après un délai, en millisecondes.', clearTimeout: 'Annule un setTimeout.', setInterval: 'Répète une fonction à intervalle régulier.', clearInterval: 'Arrête un setInterval.',
  fetch: 'Envoie une requête à une adresse et attend la réponse.', '.ok': 'Vrai si la réponse est bonne (code 200 à 299).', '.status': 'Le code de réponse : 200 bon, 404 introuvable, 500 panne…', '.json': 'Lit ou envoie des données au format JSON.', '.text': 'Lit la réponse comme un simple texte.', 'JSON.stringify': 'Transforme un objet en texte JSON, pour l’envoyer.', 'JSON.parse': 'Transforme un texte JSON en objet.', headers: 'Les en-têtes : des infos jointes à la requête, comme la clé d’accès.', method: 'L’action demandée : GET, POST, PATCH, DELETE.', body: 'Le contenu envoyé avec la requête.', Authorization: 'L’en-tête qui porte la clé ou le jeton d’accès.', Bearer: 'Mot placé devant un jeton : « porteur de ce jeton ».', URLSearchParams: 'Fabrique la partie ?nom=valeur d’une adresse, sans faute.', encodeURIComponent: 'Rend un texte utilisable dans une adresse (espaces, accents…).',
  import: 'Charge du code venant d’un autre fichier ou d’un paquet.', from: 'Dit d’où vient ce que l’on importe.', export: 'Rend ce code utilisable par d’autres fichiers.', express: 'Le paquet qui sert à écrire un serveur en JavaScript.', 'express.json': 'Apprend au serveur à lire le JSON reçu.', 'express.Router': 'Un petit groupe de routes, à brancher dans l’appli.', 'app.get': 'Répond à une demande de lecture (GET).', 'app.post': 'Répond à une demande de création (POST).', 'app.patch': 'Répond à une demande de modification.', 'app.delete': 'Répond à une demande de suppression.', 'app.use': 'Ajoute une étape commune à plusieurs routes.', 'app.listen': 'Démarre le serveur sur un port.', req: 'La requête : tout ce que l’appli a envoyé.', res: 'La réponse que tu prépares.', next: 'Passe à l’étape suivante.', 'req.params': 'Les morceaux variables de l’adresse, comme :id.', 'req.query': 'Ce qui suit le ? dans l’adresse.', 'req.body': 'Les données envoyées par l’appli.', 'req.headers': 'Les en-têtes de la requête.', '.sendStatus': 'Envoie seulement un code de réponse.', 'process.env': 'Les réglages secrets du serveur, écrits dans le fichier .env.',
  'document.querySelector': 'Retrouve un élément de la page.', '.addEventListener': 'Dit quoi faire quand il se passe quelque chose, comme un clic.', '.textContent': 'Le texte d’un élément de la page.', '.classList': 'La liste des classes d’un élément : add ajoute, remove enlève.', 'document.createElement': 'Fabrique un nouvel élément, pas encore posé dans la page.', '.preventDefault': 'Empêche le comportement habituel, comme recharger la page.', '.append': 'Ajoute à la fin.', MediaBrowser: 'Le nom du système de connexion de Jellyfin, placé en tête de l’en-tête.', RunTimeTicks: 'La durée d’un film chez Jellyfin, en ticks (10 millions par seconde).', PlaybackInfo: 'La route Jellyfin qui dit comment lire un film.', TranscodingUrl: 'L’adresse du film converti par Jellyfin.', SupportsDirectPlay: 'Vrai si l’appareil peut lire le fichier tel quel.',
}
const ts = {
  string: 'Du texte.', number: 'Un nombre.', boolean: 'Vrai ou faux.', type: 'Donne un nom à une forme de données.', ':': 'Annonce le type de ce qui précède.', '?:': 'L’info est facultative.', '|': '« Ou » entre deux types.', any: 'N’importe quoi, sans vérification. À éviter.', unknown: 'On ne sait pas encore : il faut vérifier avant d’utiliser.', never: 'Un cas qui ne doit jamais arriver.', void: 'La fonction ne rend rien.', as: 'Force TypeScript à croire que la valeur a ce type, sans vérifier.', 'as const': 'Fige les valeurs exactes.', satisfies: 'Vérifie un objet sans perdre ses types précis.', is: 'Dans une fonction de test : si elle rend vrai, la valeur a ce type.', extends: 'Doit au moins ressembler à ce type.', keyof: 'La liste des noms d’infos d’un type.', infer: 'Attrape un type au passage.', in: 'Parcourt les noms d’un type, ou vérifie qu’une info existe.', readonly: 'Interdit de modifier l’info.', '<T>': 'Un type laissé en blanc, rempli à l’usage.', Record: 'Un objet : le type des noms, puis le type des valeurs.', Partial: 'Rend toutes les infos facultatives.', Omit: 'Retire des infos d’un type.', Pick: 'Garde seulement certaines infos d’un type.', instanceof: 'Vrai si l’objet vient de cette classe.',
}
const py = {
  print: 'Affiche un message.', '=': 'Range la valeur de droite dans le nom de gauche.', '==': 'Est-ce égal ?', '+=': 'Ajoute à la valeur actuelle.', 'f"': 'Un texte où l’on peut insérer des variables entre accolades.', len: 'Le nombre d’éléments, ou de lettres.', for: 'Répète le bloc pour chaque élément.', in: 'Dans une boucle : « parmi ». Dans un test : « est-ce présent dans ».', if: 'Exécute le bloc si la condition est vraie.', else: 'Le bloc exécuté sinon.', while: 'Répète tant que la condition est vraie.', def: 'Crée une fonction.', return: 'Rend un résultat et termine la fonction.', yield: 'Rend un élément, puis attend qu’on demande le suivant.', True: 'Vrai.', False: 'Faux.', None: 'Rien, valeur vide.', not: '« Non » : inverse vrai et faux.', and: '« Et ».', or: '« Ou ».', import: 'Charge un module, une boîte à outils toute prête.', range: 'Une suite de nombres : range(3) donne 0, 1, 2.', int: 'Transforme en nombre entier.', str: 'Transforme en texte.', list: 'Transforme en liste.', sorted: 'Rend une nouvelle liste triée.', lambda: 'Une petite fonction sans nom, sur une ligne.', 'key=': 'La règle de tri.', 'reverse=': 'Vrai pour trier à l’envers.', with: 'Ouvre quelque chose et le referme tout seul à la fin du bloc.', open: 'Ouvre un fichier.', as: 'Donne un nom court à ce qui précède.', try: 'Essaie ce bloc.', except: 'Rattrape l’erreur indiquée.', finally: 'Exécuté dans tous les cas.', raise: 'Lance une erreur.', class: 'Un moule pour fabriquer des objets.', self: 'L’objet lui-même, à l’intérieur d’une classe.', __init__: 'La fonction qui prépare un nouvel objet.', __str__: 'La façon d’afficher l’objet.', '@property': 'Transforme une méthode en info lue sans parenthèses.', global: 'Utilise la variable créée hors de la fonction.', '*a': 'Reçoit tous les arguments en plus.', '**k': 'Reçoit tous les arguments nommés en plus.',
  ValueError: 'Erreur : la valeur ne convient pas.', KeyError: 'Erreur : la clé n’existe pas.', OSError: 'Erreur du système : fichier ou réseau.', '.append': 'Ajoute à la fin d’une liste.', '.items': 'Donne les paires clé, valeur.', '.get': 'Lit une clé, avec une valeur de secours.', '.replace': 'Remplace un morceau de texte.', '.lower': 'Met en minuscules.', '.strip': 'Enlève les espaces et retours à la ligne au bord.', '.split': 'Coupe un texte en liste.', '.join': 'Colle une liste en un texte.', '.endswith': 'Vrai si le texte finit par ce morceau.', '.write': 'Écrit dans le fichier.', '.pop': 'Retire un élément et le rend.', 'json.loads': 'Transforme un texte JSON en données Python.', 're.match': 'Cherche un motif au début du texte.', 're.search': 'Cherche un motif n’importe où dans le texte.', '.group': 'Rend un morceau trouvé par le motif.', '\\d': 'Dans un motif : un chiffre.',
}
const sql = {
  SELECT: 'Choisit les colonnes à afficher.', FROM: 'Dit dans quelle table chercher.', WHERE: 'Garde seulement les lignes qui remplissent la condition.', 'ORDER BY': 'Trie le résultat.', DESC: 'Du plus grand au plus petit.', LIMIT: 'Nombre maximum de lignes.', 'GROUP BY': 'Fait le calcul pour chaque groupe.', 'INSERT INTO': 'Ajoute une ligne.', VALUES: 'Les valeurs de la nouvelle ligne.', UPDATE: 'Modifie des lignes existantes.', SET: 'Dit quelle colonne prend quelle valeur.', DELETE: 'Supprime des lignes.', 'LEFT JOIN': 'Relie deux tables en gardant toutes les lignes de la première.', JOIN: 'Relie deux tables.', ON: 'La condition qui relie les deux tables.', AS: 'Donne un autre nom à une colonne.', count: 'Compte les lignes.', 'CREATE TABLE': 'Crée une table.', 'CREATE INDEX': 'Prépare un sommaire pour chercher plus vite.', 'PRIMARY KEY': 'Identifie chaque ligne, sans doublon.', 'NOT NULL': 'Interdit de laisser vide.', UNIQUE: 'Interdit les doublons.', REFERENCES: 'La valeur doit exister dans l’autre table.', DEFAULT: 'La valeur prise si on n’en donne pas.', CHECK: 'Une condition que la valeur doit respecter.', BETWEEN: 'Entre deux valeurs, comprises.', INTEGER: 'Un nombre entier.', TEXT: 'Du texte.', BEGIN: 'Commence une transaction.', COMMIT: 'Valide la transaction.',
}
const sh = {
  pwd: 'Affiche le dossier où tu es.', ls: 'Liste les fichiers du dossier.', cd: 'Change de dossier.', mkdir: 'Crée un dossier.', touch: 'Crée un fichier vide.', cat: 'Affiche un fichier.', cp: 'Copie.', mv: 'Déplace ou renomme.', rm: 'Supprime, sans corbeille.', echo: 'Affiche un texte, ou l’écrit dans un fichier avec >.', '>>': 'Ajoute le résultat à la fin d’un fichier.', '>': 'Écrit le résultat dans un fichier, en effaçant l’ancien contenu.', '|': 'Donne le résultat de la commande à la suivante.', '&&': 'Lance la suite seulement si la première commande a réussi.', grep: 'Garde les lignes qui contiennent un mot.', tail: 'Affiche les dernières lignes.', head: 'Affiche les premières lignes.', 'wc -l': 'Compte les lignes.', 'df -h': 'Montre la place sur les disques.', chmod: 'Change les droits d’un fichier. +x autorise à le lancer.', sudo: 'Lance la commande avec les droits d’administrateur.', ssh: 'Ouvre un terminal sur une autre machine.', exit: 'Ferme la connexion.', curl: 'Envoie une requête à une adresse.', './': '« Dans ce dossier » : sert à lancer un script.', '#!/bin/bash': 'Dit quel programme doit lire ce script.',
  'git init': 'Commence à suivre ce dossier avec git.', 'git add': 'Choisit les fichiers à mettre dans le prochain commit.', 'git commit': 'Enregistre une photo du projet.', '-m': 'Le message qui décrit le commit.', 'git status': 'Montre ce qui a changé.', 'git log': 'Montre l’historique des commits.', 'git diff': 'Montre les lignes modifiées.', 'git push': 'Envoie les commits sur GitHub.', 'git switch': 'Change de branche. Avec -c, en crée une nouvelle.', 'git merge': 'Ramène le travail d’une autre branche.', 'git restore': 'Annule les changements d’un fichier.', 'git clone': 'Récupère une copie d’un projet.', '.gitignore': 'La liste des fichiers que git doit ignorer.',
  'docker compose': 'Gère tous les services décrits dans compose.yaml.', 'docker ps': 'Liste les conteneurs qui tournent.', 'docker logs': 'Affiche le journal d’un conteneur.', 'up -d': 'Démarre tout, en arrière-plan.', restart: 'Redémarre.', npm: 'L’outil qui installe les paquets JavaScript.',
}
const conf = {
  'services:': 'La liste des programmes à faire tourner.', 'image:': 'La recette toute prête à utiliser.', 'build:': 'Le dossier où fabriquer sa propre image.', 'ports:': 'Relie un port de ta machine à un port du conteneur.', 'volumes:': 'Garde des dossiers hors du conteneur, sur ton disque.', 'restart:': 'Quand redémarrer le conteneur tout seul.', 'unless-stopped': 'Redémarre toujours, sauf si tu l’as arrêté toi-même.', 'environment:': 'Des réglages donnés au programme.', 'env_file:': 'Le fichier qui contient les réglages secrets.', 'depends_on:': 'Les services à démarrer avant celui-ci.', 'on:': 'Ce qui déclenche le travail, comme push.', 'jobs:': 'Les travaux à faire.', 'steps:': 'Les étapes d’un travail, dans l’ordre.', 'runs-on:': 'La machine utilisée.', 'run:': 'Une commande à lancer.', 'uses:': 'Une étape toute prête, écrite par quelqu’un d’autre.', 'npm ci': 'Installe exactement les paquets prévus.', 'npm test': 'Lance les vérifications du projet.',
  FROM: 'L’image de départ.', WORKDIR: 'Le dossier de travail dans le conteneur.', COPY: 'Copie des fichiers dans l’image.', RUN: 'Une commande lancée pendant la fabrication.', CMD: 'La commande lancée au démarrage.', USER: 'L’utilisateur qui fait tourner le programme.',
}
const react = {
  useState: 'Garde une valeur. La changer redessine l’écran.', useEffect: 'Lance du code après l’affichage, par exemple pour charger des données.', useRef: 'Garde une valeur sans redessiner l’écran.', useContext: 'Lit une valeur partagée avec tout l’écran.', createContext: 'Crée une valeur partagée entre plusieurs écrans.', 'key=': 'L’identifiant unique d’un élément de liste.', className: 'Le nom repris en CSS (class s’écrit comme ça dans React).', onClick: 'Ce qui se passe quand on clique.', onChange: 'Ce qui se passe quand le champ change.', onSubmit: 'Ce qui se passe quand on envoie le formulaire.', 'e.target.value': 'Ce qui est écrit dans le champ.', 'value=': 'Ce que le champ affiche.', 'disabled=': 'Vrai pour bloquer le bouton.', 'style=': 'L’apparence, sous forme d’objet.', '.Provider': 'Donne la valeur partagée à tous les composants qu’il contient.',
  '<View>': 'Une boîte, l’équivalent de div sur téléphone.', '<Text>': 'Du texte. Obligatoire autour de chaque texte sur téléphone.', '<Pressable>': 'Une zone qui réagit au toucher.', '<FlatList>': 'Une longue liste qui défile sans ralentir.', '<TextInput>': 'Un champ de saisie sur téléphone.', '<Image>': 'Une image. Elle a besoin d’une taille.', '<ActivityIndicator>': 'La petite roue de chargement.', '<VideoView>': 'La zone où la vidéo s’affiche.', onPress: 'Ce qui se passe quand on touche.', onChangeText: 'Reçoit le nouveau texte du champ.', secureTextEntry: 'Masque ce qu’on tape.', renderItem: 'La fonction qui dessine chaque élément.', keyExtractor: 'Donne l’identifiant de chaque élément.', numColumns: 'Le nombre de colonnes.', extraData: 'Demande à la liste de se redessiner si cette valeur change.', onEndReached: 'Ce qui se passe en arrivant à la fin de la liste.', refreshing: 'Vrai pendant l’actualisation.', onRefresh: 'Ce qui se passe quand on tire vers le bas.', flexDirection: 'Le sens de rangement : row en ligne, column en colonne.', useVideoPlayer: 'Crée un lecteur vidéo.', currentTime: 'La position dans la vidéo, en secondes.', contentType: 'Le format de la vidéo, par exemple hls.', SecureStore: 'Le coffre du téléphone, pour garder un jeton.', hasTVPreferredFocus: 'L’élément choisi au départ sur la télé.', focused: 'Vrai quand la télécommande est sur cet élément.', 'Platform.isTV': 'Vrai si l’appli tourne sur une télé.', EXPO_TV: 'Réglage pour fabriquer la version télé.',
}
// Mots français des cours : [nom affiché, formes reconnues, définition]
export const WORDS = [
  ['balise', 'balises?', 'Une marque comme <p>, mise avant et après un texte. Elle dit comment l’afficher.'],
  ['attribut', 'attributs?', 'Une précision écrite dans une balise : nom="valeur".'],
  ['variable', 'variables?', 'Une boîte avec un nom dessus. Tu ranges une valeur dedans.'],
  ['constante', 'constantes?', 'Une variable dont la valeur ne change pas.'],
  ['chaîne', 'chaînes?(?: de caractères)?|« chaîne »', 'Le mot des développeurs pour un texte.'],
  ['console', 'console', 'La zone où le code affiche ses messages.'],
  ['fonction', 'mini-fonctions?|fonctions?', 'Une petite machine : tu lui donnes quelque chose, elle te rend un résultat.'],
  ['paramètre', 'paramètres?', 'Un nom écrit entre les parenthèses d’une fonction. Il reçoit la valeur donnée quand on l’appelle.'],
  ['argument', 'arguments?', 'La valeur donnée à une fonction quand on l’appelle : dans double(4), l’argument est 4.'],
  ['élément', 'éléments?', 'Une chose parmi d’autres : un morceau de la page, ou une ligne d’une liste.'],
  ['navigateur', 'navigateurs?', 'Le programme qui affiche les pages web, comme Safari ou Chrome.'],
  ['serveur', 'serveurs?', 'Un ordinateur, ou un programme, qui attend des demandes et y répond.'],
  ['paquet', 'paquets?', 'Du code écrit par d’autres, prêt à être ajouté à ton projet.'],
  ['documentation', 'documentations?|docs?', 'Le mode d’emploi officiel d’un langage ou d’une API.'],
  ['tableau', 'tableaux?', 'Une liste entre crochets. La première chose porte le numéro 0.'],
  ['objet', 'objets?', 'Une fiche : un nom à gauche, une valeur à droite, entre accolades. { titre: "Dune" }'],
  ['dictionnaire', 'dictionnaires?', 'En Python, des paires clé : valeur entre accolades.'],
  ['condition', 'conditions?', 'Une question dont la réponse est vrai ou faux.'],
  ['boucle', 'boucles?', 'Un bloc de code qui se répète.'],
  ['classe', 'classes?', 'En CSS : un nom donné à des éléments. En JavaScript ou Python : un moule pour fabriquer des objets.'],
  ['méthode', 'méthodes?', 'Une fonction qui appartient à un objet, appelée avec un point. Pour une API : l’action demandée (GET, POST…).'],
  ['API', 'API', 'Le guichet d’un programme : tu demandes, il répond.'],
  ['route', 'routes?', 'Une adresse à laquelle un serveur sait répondre, comme /api/films.'],
  ['requête', 'requêtes?', 'Une question envoyée à un serveur ou à une base de données.'],
  ['réponse JSON', 'JSON', 'Un texte qui range des données, avec des accolades et des crochets. Toutes les API modernes l’utilisent.'],
  ['en-tête', 'en-têtes?', 'Une info jointe à une requête, comme la clé d’accès.'],
  ['jeton', 'jetons?', 'Un long texte au hasard, reçu après la connexion. Il prouve qui tu es sans renvoyer le mot de passe.'],
  ['clé d’API', 'clés? d’API', 'Un mot de passe pour programme. Il se garde sur le serveur.'],
  ['middleware', 'middlewares?', 'Une étape que toutes les requêtes traversent avant d’arriver à la route.'],
  ['statut', 'codes? de réponse|statuts?', 'Un nombre qui résume la réponse : 200 bon, 400 mauvaise demande, 401 pas connecté, 404 introuvable, 500 panne.'],
  ['promesse', 'promesses?', 'Une valeur qui arrivera plus tard. On l’attend avec await.'],
  ['type', 'types?', 'Le genre d’une valeur : texte, nombre, vrai ou faux…'],
  ['générique', 'génériques?', 'Du code qui marche avec plusieurs types, écrit avec <T>.'],
  ['union', 'unions?', 'Un type qui accepte plusieurs possibilités, séparées par |.'],
  ['garde de type', 'gardes? de type', 'Une vérification qui dit à TypeScript quel est le vrai type.'],
  ['composant', 'composants?', 'Un morceau d’écran réutilisable, écrit comme une fonction.'],
  ['props', 'props?', 'Les réglages donnés à un composant.'],
  ['état', 'l’état\\b(?! demandé| suivant| prêt)', 'Une valeur gardée par l’écran. Quand elle change, l’écran se redessine.'],
  ['hook', 'hooks?', 'Une fonction de React qui commence par use, comme useState.'],
  ['focus', 'focus', 'L’élément choisi par la télécommande ou le clavier.'],
  ['table', 'tables?(?= |,|\\.)', 'Un tableau de la base de données, avec des colonnes et des lignes.'],
  ['index', 'index(?!\\.)', 'Un sommaire qui permet de chercher plus vite.'],
  ['transaction', 'transactions?', 'Un groupe de changements : tout passe, ou rien.'],
  ['conteneur', 'conteneurs?', 'Avec Docker : un programme qui tourne, isolé du reste. En CSS : la boîte dont les règles suivent la taille.'],
  ['image Docker', 'images? (?:Docker|existante)', 'La recette figée d’un programme, à partir de laquelle on crée des conteneurs.'],
  ['volume', 'volumes?', 'Un dossier de ton disque relié au conteneur. Il garde les données.'],
  ['port', 'ports?(?= |,|\\.|$)', 'Un numéro de porte sur une machine. Chaque service écoute à la sienne.'],
  ['dépôt', 'dépôts?', 'Un dossier de projet suivi par git.'],
  ['commit', 'commits?', 'Une photo du projet à un moment donné.'],
  ['branche', 'branches?', 'Une version parallèle du projet, pour essayer sans casser.'],
  ['script', 'scripts?', 'Un fichier de commandes ou de code qu’on lance d’un coup.'],
  ['indexeur', 'indexeurs?', 'Un catalogue de fichiers que l’on peut interroger.'],
  ['tracker', 'trackers?', 'L’annuaire de BitTorrent : il dit quels appareils partagent un fichier, sans avoir le fichier.'],
  ['seeder', 'seeders?', 'Un appareil qui a le fichier complet et le partage.'],
  ['leecher', 'leechers?', 'Un appareil qui n’a pas encore tout le fichier.'],
  ['pair', '(?<=des |les |autres |un )pairs?', 'Un appareil qui participe au partage d’un torrent. En anglais : peer.'],
  ['torrent', '\\.?torrents?', 'Une petite fiche qui décrit un fichier partagé et donne l’adresse du tracker.'],
  ['passkey', 'passkeys?', 'Ta clé personnelle dans l’adresse d’un tracker privé. À garder secrète.'],
  ['ratio', 'ratio', 'Ce que tu as envoyé divisé par ce que tu as reçu.'],
  ['bencode', 'bencode', 'Le format de texte utilisé par BitTorrent, à la place du JSON.'],
  ['info_hash', 'info_hash', 'L’empreinte unique qui identifie un torrent.'],
  ['magnet', 'magnets?', 'Une adresse qui identifie un fichier à télécharger.'],
  ['tick', 'ticks?', 'L’unité de temps de Jellyfin : 10 millions de ticks font une seconde.'],
  ['HLS', 'HLS', 'Une vidéo coupée en petits morceaux, que les téléphones et les télés savent lire.'],
  ['transcodage', 'transcodages?|conversion', 'La conversion d’une vidéo dans un format que l’appareil sait lire.'],
  ['formulaire', 'formulaires?', 'Un groupe de champs à remplir, envoyés ensemble.'],
  ['récursion', 'récursion', 'Une fonction qui s’appelle elle-même.'],
  ['générateur', 'générateurs?', 'Une fonction Python qui donne ses résultats un par un, avec yield.'],
  ['décorateur', 'décorateurs?', 'En Python, une fonction qui en emballe une autre, écrite avec @.'],
  ['injection SQL', 'injections? SQL', 'Une attaque où quelqu’un écrit du SQL dans un champ pour lire ou détruire ta base.'],
  ['arrondir', 'arrondi[ers]*|arrondit', 'Donner un nombre sans virgule, le plus proche ou celui du dessous.'],
]
const NAMES = { web, js, ts, py, sql, sh, conf, react }
for (const [n, more] of Object.entries(MORE)) Object.assign(NAMES[n], more)
const domOf = new Map(Object.entries(NAMES).map(([n, s]) => [s, n]))
// Page officielle du mot, quand elle existe.
const PYF = new Set(['print', 'len', 'range', 'int', 'sorted', 'open'])
const TSP = { Record: 'utility-types.html', Partial: 'utility-types.html', Omit: 'utility-types.html', Pick: 'utility-types.html', '<T>': '2/generics.html', extends: '2/generics.html', keyof: '2/keyof-types.html', infer: '2/conditional-types.html', is: '2/narrowing.html', '|': '2/everyday-types.html', type: '2/everyday-types.html' }
const RNP = { '<View>': 'view', '<Text>': 'text', '<Pressable>': 'pressable', '<FlatList>': 'flatlist', '<TextInput>': 'textinput', '<Image>': 'image', '<ActivityIndicator>': 'activityindicator', 'Platform.isTV': 'platform' }
function link(n, k) {
  const m = own(mdn[n], k); if (m) return `https://developer.mozilla.org/fr/docs/${m}`
  if (n === 'react' && /^(use(State|Effect|Ref|Context)|createContext)$/.test(k)) return `https://fr.react.dev/reference/react/${k}`
  if (n === 'react' && own(RNP, k)) return `https://reactnative.dev/docs/${RNP[k]}`
  if (n === 'ts' && own(TSP, k)) return `https://www.typescriptlang.org/docs/handbook/${TSP[k]}`
  if (n === 'py' && PYF.has(k)) return `https://docs.python.org/fr/3/library/functions.html#${k}`
  if (n === 'sh' && /^git \w+$/.test(k)) return `https://git-scm.com/docs/${k.replace(' ', '-')}/fr`
}
const own = (o, k) => (o && Object.hasOwn(o, k) ? o[k] : undefined)
export const entry = (set, k) => { const n = domOf.get(set), ex = own(EX[n], k); return { k: k.replace(/\($/, ''), d: set[k], ex: ex && [...ex.split(/ [⇒→] (?=[^⇒→]*$)/), ex.includes(' ⇒ ')], steps: own(STEPS[n], k), url: link(n, k), dom: n, code: true } }
// Tous les mots d'un domaine, ou de tous.
const DW = new Map()
export const domWords = (n) => { if (!DW.has(n)) DW.set(n, Object.entries(NAMES).filter(([m]) => !n || m === n).flatMap(([, s]) => Object.keys(s).map((k) => entry(s, k)))); return DW.get(n) }
// Position des mots dans un code, hors textes entre guillemets.
export function spans(code, lang) {
  const hid = ['js', 'ts', 'react', 'py', 'sql'].includes(lang) ? code.replace(/(["'])(?:\\.|(?!\1)[^\\\n])*\1/g, (m) => m[0] + ' '.repeat(m.length - 2) + m[0]) : code
  return SETS[lang].flatMap((set) => [...hid.matchAll(find(set))].map((m) => ({ i: m.index, w: m[0], dom: domOf.get(set) })))
}
const tags = Object.fromEntries(Object.entries(web).filter(([k]) => k[0] === '<')); domOf.set(tags, 'web')
const SETS = { html: [web, js], css: [web], js: [js], ts: [ts, js], react: [react, js, tags], py: [py], sql: [sql], sh: [sh], yaml: [conf], docker: [conf] }
const SECTION = [['HTML et CSS', web], ['JavaScript et serveur', js], ['TypeScript', ts], ['Python', py], ['SQL', sql], ['Terminal et git', sh], ['Docker et réglages', conf], ['React et mobile', react]]
const esc = (x) => x.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')
const finder = (set) => {
  // « for » n'est pas dans « forêt », et « fr » est une unité (1fr), pas la langue de la page.
  const keys = Object.keys(set).sort((a, b) => b.length - a.length)
  return new RegExp(keys.map((k) => { const tag = k.match(/^<([\w]+)>$/); if (tag && k !== '<T>') return `<${tag[1]}(?![\\w])`; if (k === 'fr') return '(?<=\\d)fr(?![\\w-])'; return `${/^[\w$]/.test(k) ? '(?<![\\wÀ-ÿ$-])' : ''}${esc(k)}${/\w$/.test(k) ? '(?![\\wÀ-ÿ$-])' : ''}` }).join('|'), 'g')
}
const cache = new Map()
const find = (set) => { if (!cache.has(set)) cache.set(set, finder(set)); return cache.get(set) }
// Mots du code présents dans un exercice, dans leur ordre d'apparition.
export function codeWords(code, lang) {
  if (!code) return []
  const clean = ['js', 'ts', 'react', 'py', 'sql'].includes(lang) ? code.replace(/(["'])(?:\\.|(?!\1)[^\\\n])*\1/g, (m, q, i) => (lang === 'py' && code[i - 1] === 'f' ? m : `${q}${q}`)) : code
  const out = []
  const scan = (text, sets) => { for (const m of sets.flatMap((set) => [...text.matchAll(find(set))].map((x) => [x.index, x[0], set])).sort((a, b) => a[0] - b[0] || b[1].length - a[1].length)) { const k = m[1] in m[2] ? m[1] : m[1] + '>'; if (!out.some((o) => o.k === k.replace(/\($/, ''))) out.push(entry(m[2], k)) } }
  if (lang === 'html') { const js_ = [...clean.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join('\n'); scan(clean.replace(/<script>[\s\S]*?<\/script>/g, '<script></script>'), [web]); if (js_) scan(js_, [js]) } else scan(clean, SETS[lang] || [])
  return out.filter((o) => o.d)
}
const ALL = new RegExp(`(?<![\\wÀ-ÿ/.-])(?:${WORDS.map((w) => `(${w[1]})`).join('|')})(?![\\wÀ-ÿ])`, 'g')
// Coupe une phrase en morceaux : texte simple, ou mot du lexique (une seule fois par bloc).
export function splitWords(text, seen = new Set()) {
  const out = []; let last = 0
  for (const m of text.matchAll(ALL)) {
    const i = m.slice(1).findIndex((x) => x !== undefined), w = WORDS[i]
    if (seen.has(w[0])) continue
    seen.add(w[0]); out.push(text.slice(last, m.index), { k: w[0], d: w[2], url: link('words', w[0]), shown: m[0] }); last = m.index + m[0].length
  }
  out.push(text.slice(last)); return out.filter((x) => x !== '')
}
export const allWords = () => [['Mots des cours', WORDS.map((w) => ({ k: w[0], d: w[2], url: link('words', w[0]) }))], ...SECTION.map(([t, s]) => [t, Object.keys(s).map((k) => entry(s, k))])]

// Noms choisis dans le code (variables, fonctions, paramètres), avec la ligne où ils naissent.
export function names(code, lang) {
  const N = new Map(), put = (k, o) => { if (k && /^[\p{L}_$][\p{L}\w$]*$/u.test(k) && !N.has(k)) N.set(k, o) }
  const split = (x) => x.split(',').map((p) => p.trim().replace(/^\.\.\./, '').replace(/^\*+/, '').split(/[:=]/)[0].replace('?', '').trim())
  code.split('\n').forEach((l, i) => {
    const n = i + 1, all = (re, f) => { for (const m of l.matchAll(re)) f(m) }
    if (['js', 'ts', 'react', 'html'].includes(lang)) {
      all(/\bfor\s*\((?:const|let)\s+(\w+)\s+of/g, (m) => put(m[1], { n, t: 'loop' }))
      all(/(?:const|let)\s+\[\s*(\w+)\s*,\s*(\w+)\s*\]\s*=\s*(useState|\w+)/g, (m) => { put(m[1], { n, t: 'state' }); put(m[2], { n, t: 'setter', of: m[1] }) })
      all(/(?:const|let|var)\s+\{([^}]*)\}\s*=/g, (m) => m[1].split(',').forEach((p) => put(p.split(':').pop().trim(), { n, t: 'pick' })))
      all(/(?:const|let|var)\s+([\p{L}\w$]+)\s*(?::[^=]+)?=\s*(?:async\s*)?(?:\([^)]*\)|\w+)\s*=>/gu, (m) => put(m[1], { n, t: 'fn' }))
      all(/(?:const|let|var)\s+([\p{L}\w$]+)\s*(?::[^=]+)?(?:=\s*("[^"]*"|'[^']*'|\d[\d._]*|true|false|null)?)?/gu, (m) => put(m[1], { n, t: 'var', v: m[2] }))
      all(/function\s+(\w+)[^(]*\(([^)]*)\)/g, (m) => { put(m[1], { n, t: 'fn' }); split(m[2].replace(/[{}]/g, '')).forEach((p) => put(p, { n, t: 'param' })) })
      all(/\(([^()]*)\)\s*(?::[^=]+)?=>/g, (m) => split(m[1].replace(/[{}]/g, '')).forEach((p) => put(p, { n, t: 'param' })))
      all(/([\p{L}\w$]+)\s*=>/gu, (m) => put(m[1], { n, t: 'param' }))
      all(/\b(?:type|interface)\s+(\w+)/g, (m) => put(m[1], { n, t: 'type' })); all(/\bclass\s+(\w+)/g, (m) => put(m[1], { n, t: 'class' }))
    }
    if (lang === 'py') {
      all(/^\s*def\s+(\w+)\s*\(([^)]*)\)/g, (m) => { put(m[1], { n, t: 'fn' }); split(m[2]).filter((p) => p !== 'self').forEach((p) => put(p, { n, t: 'param' })) })
      all(/\bfor\s+([\w, ]+?)\s+in\b/g, (m) => split(m[1]).forEach((p) => put(p, { n, t: 'loop' }))); all(/\bas\s+(\w+)/g, (m) => put(m[1], { n, t: 'var' }))
      all(/^\s*([\p{L}\w]+)\s*=\s*("[^"]*"|\d[\d._]*|True|False|None)?/gu, (m) => put(m[1], { n, t: 'var', v: m[2] })); all(/^\s*class\s+(\w+)/g, (m) => put(m[1], { n, t: 'class' }))
    }
  })
  return N
}
const say = (o) => ({ loop: 'À chaque tour de boucle, ce nom contient l’élément suivant.', state: 'La valeur gardée par l’écran.', setter: `La fonction qui change ${o.of} et redessine l’écran.`, pick: 'Une info sortie d’un objet, rangée sous ce nom.', fn: 'Une fonction écrite dans ce code.', param: 'Un paramètre : il reçoit la valeur donnée à la fonction.', type: 'Un type décrit dans ce code.', class: 'Une classe écrite dans ce code.', var: o.v ? `Une variable. Au départ, elle vaut ${o.v}.` : 'Une variable : un nom choisi dans ce code pour garder une valeur.' }[o.t])
// Tout ce qu'il faut savoir pour lire une ligne.
export function explainLine(code, i, lang, N = names(code, lang)) {
  const line = code.split('\n')[i] ?? '', t = line.trim()
  if (!t) return []
  if (t === '/>' || /^\)\}? ?\/>$/.test(t)) return [{ k: t, d: 'Ferme la balise ouverte plus haut.', code: true }]
  const deps = t.match(/^\}, \[(.*)\]\);?$/); if (deps && lang === 'react') return [{ k: t, d: deps[1] ? `Ferme l’effet. Il recommencera quand ${deps[1]} change.` : 'Ferme l’effet. La liste vide [] veut dire : une seule fois, à l’ouverture.', code: true }]
  const last = t.match(/^\}, (.+)\)[;)]*$/); if (last) return [{ k: t, d: `Ferme la fonction. ${last[1]} est l’argument suivant${/^(\{\}|\[\]|0)$/.test(last[1]) ? ' : la valeur de départ' : /^\d+$/.test(last[1]) ? ' : un délai en millisecondes' : ''}.`, code: true }]
  if (/^[})\];,>\/<]+$/.test(t)) return [{ k: t, d: 'Ferme le bloc ouvert plus haut.', code: true }]
  const close = t.match(/^<\/(\w*)>;?$/); if (close) return [{ k: t, d: close[1] ? `Ferme la balise ${close[1]} ouverte plus haut.` : 'Ferme le groupe ouvert plus haut.', code: true }]
  if (/^(\/\/|#(?!!)|--|\/\*|<!--)/.test(t)) return [{ k: 'commentaire', d: 'Une note pour les humains. La machine l’ignore.' }]
  const inStyle = lang === 'html' && code.split('\n').slice(0, i).join('\n').match(/<(\/?)(style|script)>(?![\s\S]*<\/?(?:style|script)>)/), sub_ = inStyle && !inStyle[1] ? { style: 'css', script: 'js' }[inStyle[2]] : lang
  const words = codeWords(line, sub_), known = new Set(words.map((w) => w.k)), bare = line.replace(/(["'])(?:\\.|(?!\1)[^\\\n])*\1/g, (m) => (lang === 'py' ? m : '""')).replace(/`[^`]*`/g, (m) => [...m.matchAll(/\$\{([^}]*)\}/g)].map((x) => x[1]).join(' '))
  const extra = []
  if (sub_ === 'css' || sub_ === 'html') { const s = t.match(/^([.#])([\w-]+)/); if (s && !/^[.#]\d/.test(t)) extra.push({ k: s[0], d: s[1] === '.' ? `Vise tous les éléments qui ont la classe ${s[2]}.` : `Vise l’élément dont l’id est ${s[2]}.`, code: true }); const tag = t.match(/^([a-z][\w]*)\s*(?::[\w-]+)?\s*\{/); if (tag) extra.push({ k: tag[1], d: `Vise toutes les balises ${tag[1]} de la page.`, code: true }) }
  if (['js', 'ts', 'react', 'py'].includes(sub_)) {
    const seen = new Set()
    for (const m of bare.matchAll(/(\.)?([\p{L}_$][\p{L}\w$]*)(\s*\()?/gu)) {
      const w = m[2]; if (seen.has(m[1] ? '.' + w : w) || [...known].some((k) => k === w || k === '.' + w || k.endsWith('.' + w) || k.startsWith(w + '.') || k === `<${w}>` || k === w + '=')) continue
      if (!m[1] && N.has(w)) { const o = N.get(w); extra.push({ k: w, d: say(o) + (o.n !== i + 1 ? ` Voir la ligne ${o.n}.` : ''), code: true }); seen.add(w) }
      else if (!m[1] && m[3] && /^[a-zà-ÿ]/.test(w) && !['if', 'for', 'while', 'switch', 'return', 'function', 'of', 'in'].includes(w)) { extra.push({ k: w, d: `Appelle la fonction ${w}, écrite ailleurs dans le projet.`, code: true }); seen.add(w) }
      else if (m[1]) { extra.push({ k: '.' + w, d: m[3] ? `Une action de l’objet placé avant le point, nommée ${w}.` : `L’info « ${w} » de l’objet placé avant le point.`, code: true }); seen.add('.' + w) }
      else if (new RegExp(`(^|[{,]\\s*)${w.replace(/\$/g, '\\$')}\\s*:`).test(bare)) { extra.push({ k: w + ' :', d: `Le nom d’une info de l’objet. Sa valeur vient après les deux-points.`, code: true }); seen.add(w) }
    }
  }
  if (lang === 'yaml') {
    const p = t.match(/^- "?(\d+):(\d+)"?$/), v = t.match(/^- (\.?\/[^:]*):([^:]+)(:ro)?$/), k = t.match(/^([\w-]+):\s*(.*)$/), item = t.match(/^- ([\w./-]+)$/)
    if (p) extra.push({ k: t, d: `Le port ${p[1]} de ta machine mène au port ${p[2]} du conteneur.`, code: true })
    else if (v) extra.push({ k: t, d: `Le dossier ${v[1]} de ta machine apparaît sous ${v[2]} dans le conteneur.${v[3] ? ' « ro » veut dire lecture seule.' : ''}`, code: true })
    else if (item) extra.push({ k: item[1], d: 'Un élément de la liste ouverte au-dessus.', code: true })
    else if (k && !words.length) extra.push({ k: k[1] + ':', d: k[2] ? `Le réglage « ${k[1]} ». Sa valeur est ${k[2]}.` : `Un nom choisi par toi. Les lignes décalées en dessous le décrivent.`, code: true })
  }
  return [...words, ...extra]
}
