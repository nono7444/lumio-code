import { L, N, NA, Q, F, B, O, T, R, X, M, la, dans, fichier, photo, depot, projet, H } from './outils.js'
// Chapitre « Git : des photos du projet ».
export default [
  L('term-5', 'git init', 'Commencer l’album', ['git init', 'git status'], [
    N('Prendre ton projet en photo', 'git init commence un album photo pour ce dossier.', 'Comme dans un jeu vidéo : tu sauvegardes avant un passage difficile. Si ça casse, tu recharges.\n\nGit garde ces sauvegardes. Il faut d’abord lui dire : « commence ici ».', projet(['page.html']), 'git init', 'Dépôt git créé (branche main)', '`git init` : l’album est ouvert. Aucune photo pour l’instant.'),
    T('Commence un album Git dans ce dossier.', ['Une seule commande : `git init`.'], projet(['page.html']), ['git init'], 'git init', [['Le dépôt existe', (s) => !!s.repo]]),
    N('Où en est-on ?', 'git status montre ce qui a changé depuis la dernière photo.', 'Tu jettes un œil avant de partir : qu’est-ce qui n’est pas encore rangé ?', depot([], ['touch menu.js']), 'git status', 'Sur la branche main\nNon suivis :\n  menu.js', '`main` : le nom du projet principal.', '`Non suivis` : menu.js est nouveau, Git ne le connaît pas encore.'),
    F('Complète : commence l’album, puis regarde où tu en es.', 'git [[init]]\ngit [[status]]', ['ls', 'pwd'], 'init commence, status regarde.'),
    T('Commence l’album, puis demande à Git ce qui a changé.', ['`git init`', '`git status`'], projet(['a.js', 'b.js']), ['git init', 'git status'], 'git init, puis git status', [['Le dépôt existe', (s) => !!s.repo], ['Tu as regardé', (s) => /git status/.test(s.hist) && /a\.js/.test(s.out)]]),
  ]),
  L('term-5b', 'commit', 'Prendre la photo', ['git add', 'git commit -m'], [
    N('Qui est sur la photo ?', 'git add choisit les fichiers à photographier.', '« Toi et toi, venez devant l’appareil ! » La photo n’est pas encore prise.', depot(['menu.js']), 'git add menu.js\ngit status', 'Sur la branche main\nPrêts pour le commit :\n  nouveau : menu.js', '`git add menu.js` : menu.js vient devant l’appareil.', '`Prêts pour le commit` : il est prêt pour la photo.'),
    Q('Après git add, la photo est-elle prise ?', ['Oui', 'Non, il manque git commit'], 1, 'add choisit, commit photographie.'),
    N('Clic !', 'git commit -m "légende" prend la photo.', 'La légende t’aidera à retrouver le bon moment. Écris ce que tu as fait : « Ajoute le menu ».\n\nUne photo s’appelle un commit.', null, 'git add menu.js\ngit commit -m "Ajoute le menu"', '[main 3f2a1bc] Ajoute le menu\n 1 fichier changé', '`-m` : la légende arrive.', '`3f2a1bc` : le numéro de la photo.'),
    'term-5#2', 'term-5#x0', 'term-5#y3',
  ]),
  L('term-5c', 'git log', 'Tout l’album', ['git add .', 'git log'], [
    N('Tout le monde sur la photo', 'git add . choisit tous les fichiers d’un coup.', 'Le point veut dire « tout ce qui est ici ». Pratique quand tu as changé dix fichiers.', depot(['a.js', 'b.js']), 'git add .\ngit status', 'Sur la branche main\nPrêts pour le commit :\n  nouveau : a.js\n  nouveau : b.js', '`.` : tout le dossier.', 'Les deux fichiers sont prêts.'),
    Q('Tu veux photographier seulement menu.js. Que faire ?', ['git add .', 'git add menu.js'], 1, 'Le point prendrait aussi tous les autres.'),
    N('Feuilleter l’album', 'git log montre toutes les photos déjà prises.', 'La plus récente est en haut, avec sa légende. C’est là que de bonnes légendes sont utiles.', null, 'git log', 'a91c0de Ajoute le menu\n3f2a1bc Départ', 'Une ligne par photo : son numéro, puis sa légende.'),
    'term-5#y0',
    T('Ajoute les deux nouveaux fichiers d’un coup, avec la légende « Deux pages », puis feuillette l’album.', ['Choisis tout avec le point.', 'Prends la photo.', 'Regarde avec `git log`.'], depot(['un.html', 'deux.html']), ['git add .', 'git commit -m "Deux pages"', 'git log'], 'git add . puis git commit -m "Deux pages"', [['Les deux sont enregistrés', (s) => 'un.html' in photo(s) && 'deux.html' in photo(s)], ['L’album est affiché', (s) => /git log/.test(s.hist) && /Deux pages/.test(s.out)]]),
  ]),
  L('term-5d', '.gitignore', 'Ce qu’on ne montre jamais', ['.gitignore', '*.log'], [
    NA('La liste des oubliés', '.gitignore est la liste de ce que Git laisse de côté.', 'Tes mots de passe sont dans le fichier `.env`. S’il part sur GitHub, d’autres peuvent le lire, même si tu l’effaces ensuite.\n\nTu écris donc son nom dans `.gitignore`.', depot(['.env']), ['git status', 'Sur la branche main\nNon suivis :\n  .env'], 'echo ".env" > .gitignore\ngit status', 'Sur la branche main\nNon suivis :\n  .gitignore', '`echo ".env" > .gitignore` : écris .env dans la liste.', 'Git ne parle plus de .env.'),
    'term-5#4',
    Q('Un mot de passe est parti sur GitHub par erreur. Que faire ?', ['L’effacer du fichier suffit', 'Changer le mot de passe', 'Rien'], 1, 'Il reste visible dans les anciennes photos. Il faut le changer.'),
    N('N’importe quel nom', '*.log veut dire « tous les fichiers qui finissent par .log ».', 'L’étoile est un joker aux cartes : elle remplace n’importe quel nom.', depot(['a.log', 'b.log']), 'echo "*.log" > .gitignore\ngit status', 'Sur la branche main\nNon suivis :\n  .gitignore', '`*` : n’importe quoi.', 'a.log et b.log sont laissés de côté tous les deux.'),
    'term-5#y2',
  ]),
  L('term-5e', 'git restore', 'Revenir et envoyer', ['git restore', 'git push'], [
    N('Oups, on annule', 'git restore remet un fichier comme sur la dernière photo.', 'Tu as renversé de la peinture sur ton dessin. Tu reprends la photo et tout redevient propre.\n\nCe que tu avais changé depuis est perdu.', depot([], ['echo "oups" > index.js']), 'cat index.js\ngit restore index.js\ncat index.js', 'oups\nx', '`git restore index.js` : retour à la dernière photo.', 'Le « oups » a disparu.'),
    'term-5#y1',
    N('Envoyer sur GitHub', 'git push envoie tes photos sur internet.', 'L’album était seulement chez toi. Tu en envoies un double en lieu sûr : si ton ordinateur tombe en panne, rien n’est perdu.', null, 'git commit -m "Corrige le titre"\ngit push', 'Envoyé vers GitHub', 'On prend la photo d’abord.', '`git push` : on l’envoie.'),
    F('Complète : annule les changements de menu.js, puis envoie l’album.', 'git [[restore]] menu.js\ngit [[push]]', ['log', 'init'], 'restore annule, push envoie.'),
    'term-5#1',
  ]),
  L('term-5f', 'git diff', 'Comparer et récupérer', ['git diff', 'git clone'], [
    N('Qu’est-ce que j’ai changé ?', 'git diff montre les lignes changées depuis la dernière photo.', 'Le jeu des sept différences : à gauche avant, à droite maintenant.', depot([['prix.txt', 'pain 2\n']], ['git add .', 'git commit -m "Prix"', 'echo "pain 3" > prix.txt']), 'git diff', 'prix.txt\n- pain 2\n+ pain 3', '`-` : la ligne d’avant.', '`+` : la ligne de maintenant.'),
    T('titre.txt a changé. Demande à Git de te montrer la différence.', ['Une seule commande : `git diff`.'], depot([['titre.txt', 'Mon site\n']], ['git add .', 'git commit -m "Titre"', 'echo "Notre site" > titre.txt']), ['git diff'], 'git diff', [['La différence est affichée', (s) => /- Mon site/.test(s.out) && /\+ Notre site/.test(s.out)]]),
    N('Récupérer un projet', 'git clone adresse copie un projet entier chez toi.', 'Tu demandes un double de l’album d’un ami. Tu reçois les fichiers, et toutes les anciennes photos.', [], 'git clone https://github.com/lumio/site.git\nls', 'Clonage dans \'site\'… terminé\nsite/', 'L’adresse du projet sur GitHub.', 'Un dossier site est apparu.'),
    'term-6#2',
    T('Récupère le projet https://github.com/lumio/jeu.git, puis entre dans son dossier.', ['Copie avec `git clone`.', 'Entre avec `cd jeu`.'], [], ['git clone https://github.com/lumio/jeu.git', 'cd jeu'], 'git clone, puis l’adresse', [['Le projet est chez toi', la('jeu')], ['Tu es dedans', dans('jeu')]]),
  ]),
]
