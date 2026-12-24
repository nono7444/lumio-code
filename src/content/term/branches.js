import { L, N, NA, Q, F, B, O, T, R, X, M, la, dans, fichier, photo, depot, projet, H } from './outils.js'
// Chapitre « Git : essayer sans casser ».
const Y = { lang: 'yaml' }
const y = (say, yml) => ({ say, yml })
export default [
  L('term-6', 'switch', 'Une copie de travail', ['git switch -c', 'git switch'], [
    N('Essayer sans rien casser', 'git switch -c essai crée une copie de travail et va dessus.', 'Tu fais une photocopie d’un dessin, et tu essaies des couleurs dessus. L’original ne bouge pas.\n\nLa copie s’appelle une branche. L’original s’appelle `main`.', depot(), 'git switch -c essai', 'Nouvelle branche essai', '`-c` : crée-la.', '`essai` : son nom. Tu es maintenant dessus.'),
    T('Crée une copie de travail nommée couleurs.', ['`git switch -c`, puis le nom.'], depot(), ['git switch -c couleurs'], 'git switch -c couleurs', [['Tu es sur couleurs', (s) => s.repo.branch === 'couleurs']]),
    N('Passer de l’une à l’autre', 'git switch main revient sur l’original.', 'Tu poses la photocopie et tu reprends le vrai dessin. Les fichiers du dossier changent sous tes yeux !', depot([], ['git switch -c essai', 'touch neuf.js', 'git add .', 'git commit -m "Neuf"']), 'ls\ngit switch main\nls', 'index.js   neuf.js\nTu es sur main\nindex.js', 'Sur essai, il y a neuf.js.', 'Sur main, il n’existe pas : l’original n’a pas bougé.'),
    Q('Quand écrit-on -c ?', ['À chaque fois', 'Seulement pour créer la branche'], 1, 'Pour aller sur une branche qui existe déjà, git switch suffit.'),
    'term-6#y4', 'term-6#x0',
  ]),
  L('term-6b', 'merge', 'Garder l’essai', ['git merge', 'un conflit'], [
    N('Reporter sur l’original', 'git merge essai ramène le travail d’essai.', 'Les couleurs de la photocopie te plaisent : tu les reportes sur le vrai dessin.\n\nD’abord, on revient sur `main`.', depot([], ['git switch -c essai', 'touch neuf.js', 'git add .', 'git commit -m "Neuf"']), 'git switch main\ngit merge essai\nls', 'Tu es sur main\nFusion directe de essai dans main\nindex.js   neuf.js', '`git switch main` : on se place sur l’original.', '`git merge essai` : on ramène. neuf.js est arrivé.'),
    'term-6#1',
    N('Deux avis différents', 'Il y a un conflit quand les deux branches ont changé la même chose.', 'Tu as peint le ciel en bleu, ton ami en rose. Git ne choisit pas à ta place : il s’arrête et te demande.', null, 'git merge ciel', 'Conflit dans dessin.txt : les deux branches ont changé ce fichier.', 'Ouvre le fichier, garde la bonne version, puis prends une photo.'),
    'term-6#3',
    O('Range : va sur l’original, ramène menu, puis regarde l’album.', 'git switch main\ngit merge menu\ngit log', 'On se place, on ramène, on vérifie.'),
  ], ['term-6#y2']),
  L('term-6c', 'branch', 'Faire le ménage', ['git branch', 'git branch -d'], [
    N('La liste des copies', 'git branch montre toutes les branches.', 'Tu étales tous tes dessins sur la table. L’étoile montre celui que tu as en main.', depot([], ['git switch -c menu']), 'git branch', '  main\n* menu', '`*` : tu es sur menu.'),
    'term-6#y0',
    N('Jeter une copie', 'git branch -d essai supprime une branche finie.', 'Le travail est reporté sur l’original : la photocopie peut partir à la poubelle.\n\nAvec un grand `-D`, on jette même un essai jamais reporté.', depot([], ['git branch vieux']), 'git branch -d vieux\ngit branch', 'Branche vieux supprimée\n* main', '`-d` : supprime.', 'Il ne reste que main.'),
    Q('Tu es sur essai et tu veux supprimer essai. Que faire d’abord ?', ['git switch main', 'git init', 'Rien'], 0, 'On ne peut pas jeter la feuille que l’on tient en main.'),
    'term-6#y1', 'term-6#y3',
  ]),
  L('term-6d', 'yaml', 'Des réglages bien rangés', ['clé: valeur', 'la liste -'], [
    { ...N('Un nom, une valeur', 'nom: Ana veut dire « le nom est Ana ».', 'Une fiche de renseignements. À gauche la question, à droite la réponse, et entre les deux : deux-points et un espace.\n\nCe qui est décalé de deux espaces va dans la ligne du dessus. Ces fichiers s’appellent YAML.', null, 'nom: Ana\nadresse:\n  ville: Lyon\n  numero: 12', 'Ana habite au 12, à Lyon', '`nom: Ana` : une réponse simple.', '`ville` et `numero` sont décalés : ils font partie de l’adresse.'), ...Y },
    B('Une ligne est mal écrite. Laquelle ?', 'chat:\n  nom: Moka\n  age: 3', 'age: 3', 'age 3', 'Il manque les deux-points après age.', Y),
    R('Écris une fiche : titre vaut Sintel, note vaut 8.', ['Une ligne par information.', 'Mets un espace après les deux-points.'], 'titre: \n', 'titre: Sintel\nnote: 8\n', 'note: 8', [y('Le titre est Sintel', (d) => d.titre === 'Sintel'), y('La note est 8', (d) => d.note === 8)], Y),
    { ...N('Plusieurs choses', 'Un tiret devant chaque chose fait une liste.', 'Ta liste de courses sur le frigo : un tiret, une chose, à la ligne.', null, 'courses:\n  - lait\n  - pain', 'Deux choses à acheter', '`courses:` : le nom de la liste.', '`- lait` : une chose. Un tiret, puis un espace.'), ...Y },
    F('Complète la liste des films.', 'films[[:]]\n  - Sintel\n  [[-]] Cosmos', ['=', '*'], 'Deux-points après le nom, un tiret devant chaque chose.', Y),
    R('Ajoute Lou à la liste des amis.', ['Une nouvelle ligne, décalée comme les autres.', 'Un tiret, un espace, le nom.'], 'amis:\n  - Ana\n  - Tom\n', 'amis:\n  - Ana\n  - Tom\n  - Lou\n', '  - Lou', [y('Trois amis, Lou en dernier', (d) => d.amis.join() === 'Ana,Tom,Lou')], Y),
  ]),
  L('term-6e', 'on: push', 'GitHub travaille pour toi', ['on:', 'runs-on:'], [
    { ...N('Quand ?', 'on: push veut dire « à chaque envoi sur GitHub ».', 'GitHub peut vérifier ton travail tout seul, comme un robot qui se réveille quand le courrier arrive. Ce fichier lui explique quand et quoi faire.', null, 'name: Vérifier\non: push', 'Se réveille à chaque git push', '`name:` : le nom que tu lui donnes.', '`on: push` : ce qui le réveille.'), ...Y },
    Q('Tu fais git commit, sans git push. Le robot se réveille-t-il ?', ['Oui', 'Non'], 1, 'Il attend un envoi : on: push.'),
    { ...N('Sur quelle machine ?', 'runs-on: ubuntu-latest choisit la machine qui fera le travail.', 'GitHub te prête un ordinateur quelques minutes. Ici, un ordinateur avec Ubuntu, le même genre que ton serveur.\n\n`jobs:` est la liste des travaux. Le nôtre s’appelle test.', null, 'name: Vérifier\non: push\njobs:\n  test:\n    runs-on: ubuntu-latest', 'Le travail « test » se fait sur Ubuntu', '`test:` : le nom du travail.', '`runs-on:` : sa machine.'), ...Y },
    F('Complète pour lancer le travail à chaque envoi, sur Ubuntu.', 'on: [[push]]\njobs:\n  test:\n    [[runs-on]]: ubuntu-latest', ['clone', 'name'], 'push réveille le robot, runs-on choisit la machine.', Y),
    R('Ce fichier doit se réveiller à chaque push, et tourner sur ubuntu-latest. Complète les deux lignes vides.', ['Écris push après `on:`.', 'Écris ubuntu-latest après `runs-on:`.'], 'name: Contrôle\non: \njobs:\n  controle:\n    runs-on: \n', 'name: Contrôle\non: push\njobs:\n  controle:\n    runs-on: ubuntu-latest\n', 'on: push', [y('Se réveille sur push', (d) => { const o = d.on ?? d[true]; return o === 'push' || [].concat(o).includes('push') }), y('Sur ubuntu-latest', (d) => d.jobs.controle['runs-on'] === 'ubuntu-latest')], Y),
  ]),
  L('term-6f', 'steps', 'Ce que fait le robot', ['run:', 'uses:'], [
    { ...N('Une commande à lancer', 'run: donne une commande au robot.', 'Tu connais déjà ces commandes : ce sont celles du terminal. Le robot les tape à ta place, dans l’ordre.\n\n`steps:` est la liste des étapes.', null, 'jobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - run: ls\n      - run: echo "Fini"', 'Le robot tape ls, puis echo "Fini"', '`steps:` : les étapes.', '`- run: ls` : une étape, une commande.'), ...Y },
    F('Complète : le robot lance deux commandes.', 'steps:\n  - [[run]]: npm ci\n  [[-]] run: npm test', ['on', '*'], 'Un tiret par étape, et run: pour la commande.', Y),
    { ...N('Une étape toute prête', 'uses: prend une étape déjà écrite par quelqu’un.', 'Au lieu de tout cuisiner, tu ouvres une boîte. `actions/checkout` récupère ton projet : sans elle, le robot travaille dans un dossier vide.\n\n`npm ci` installe ce qu’il faut, `npm test` lance les vérifications.', null, 'steps:\n  - uses: actions/checkout@v4\n  - run: npm ci', 'Récupère le projet, puis installe', '`uses:` : une étape toute prête.', '`@v4` : sa version.'), ...Y },
    Q('Pourquoi actions/checkout vient-il en premier ?', ['Par politesse', 'Pour que le robot ait tes fichiers', 'Pour envoyer le projet'], 1, 'Il faut récupérer le projet avant de travailler dessus.'),
    X('term-6#4', Y),
  ]),
]
