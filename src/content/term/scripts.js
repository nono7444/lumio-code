import { L, N, NA, Q, F, B, O, T, R, X, M, la, dans, fichier, photo, depot, projet, H } from './outils.js'
// Chapitre « Scripts et droits ».
export default [
  L('term-4', '.sh', 'Une recette', ['sh', '#!/bin/bash'], [
    N('Une liste d’ordres dans un fichier', 'Un script est une recette : l’ordinateur suit chaque ligne, dans l’ordre.', 'Au lieu de retaper les mêmes ordres chaque matin, tu les écris une fois dans un fichier qui finit par `.sh`.\n\n`sh recette.sh` suit la recette.', [['matin.sh', 'echo "Bonjour"\nmkdir jour\n']], 'cat matin.sh\nsh matin.sh\nls', 'echo "Bonjour"\nmkdir jour\nBonjour\njour/   matin.sh', '`cat matin.sh` : la recette a deux lignes.', '`sh matin.sh` : on la suit. Bonjour est affiché, et le dossier jour est créé.'),
    T('Écris un script salut.sh qui contient : echo Salut. Puis lance-le.', ['Écris la ligne avec `echo "echo Salut" > salut.sh`.', 'Lance avec `sh`.'], [], ['echo "echo Salut" > salut.sh', 'sh salut.sh'], 'sh salut.sh', [['Le script affiche Salut', (s) => /(^|\n)Salut$/.test(s.out)], ['Il est dans salut.sh', (s) => /echo Salut/.test(fichier(s, 'salut.sh') || '')]]),
    N('La première ligne', '#!/bin/bash dit quel programme lit la recette.', 'En haut d’un livre de cuisine, on lit « écrit en français ». Ici, c’est « écrit pour bash », le programme qui comprend tes commandes.', [['fin.sh', '#!/bin/bash\necho "Terminé"\n']], 'cat fin.sh\nsh fin.sh', '#!/bin/bash\necho "Terminé"\nTerminé', '`#!/bin/bash` : toujours tout en haut. Rien ne s’affiche pour elle.', 'La suite est lancée.'),
    Q('Où écrit-on #!/bin/bash ?', ['À la première ligne', 'À la fin', 'Avant chaque commande'], 0, 'C’est la toute première chose que l’ordinateur lit.'),
    O('Range ce script : la première ligne spéciale, crée le dossier, puis dis que c’est fait.', '#!/bin/bash\nmkdir sauvegarde\necho "Dossier créé"', 'La ligne spéciale en haut, puis les ordres dans l’ordre.'),
  ]),
  L('term-4b', 'chmod', 'Donner la permission', ['chmod +x', './'], [
    N('Autoriser le lancement', 'chmod +x donne la permission de lancer un fichier.', 'Un tampon « autorisé » sur le document. Sans lui, l’ordinateur refuse, pour te protéger.\n\nEnsuite, `./` devant le nom veut dire « celui qui est ici ».', [['maj.sh', 'echo "À jour"\n']], 'chmod +x maj.sh\n./maj.sh', 'À jour', '`chmod +x maj.sh` : je te donne la permission.', '`./maj.sh` : vas-y.'),
    'term-4#1',
    N('Lancer celui qui est ici', './maj.sh lance le fichier maj.sh de ce dossier.', 'Le point veut dire « ici ». Il y a peut-être un autre maj.sh ailleurs : tu précises que tu veux celui-ci.', [['a.sh', 'echo "Un"\n'], ['b.sh', 'echo "Deux"\n']], 'chmod +x b.sh\n./b.sh', 'Deux', '`./b.sh` : le fichier b.sh, ici.', 'a.sh n’a pas été lancé.'),
    'term-4#2', 'term-4#x0', 'term-4#y2',
  ], ['term-4#y0', 'term-4#y1', 'term-4#y4']),
  L('term-4c', '&&', 'Seulement si ça marche', ['&&', 'cp -r'], [
    N('Et ensuite, si tout va bien', '&& lance la suite seulement si la première commande a réussi.', '« Mets le gâteau au four, et s’il est cuit, sors-le. » Si le four est en panne, on ne sort rien.', [['a.txt', 'x']], 'cp a.txt b.txt && echo "Copié"', 'Copié', '`cp a.txt b.txt` : la copie réussit.', '`&& echo "Copié"` : on peut le dire.'),
    'term-4#y3',
    N('Copier un dossier entier', 'cp -r copie un dossier et tout ce qu’il contient.', 'Comme `rm -r`, le `-r` veut dire « avec tout ce qu’il y a dedans ».', null, 'cp -r /data /sauvegarde && echo "Copie réussie"', 'Copie réussie', '`-r` : avec tout le contenu.', 'Le message n’apparaît que si la copie a marché.'),
    'term-4#5',
    F('Complète : copie le dossier photos, et préviens seulement si ça marche.', 'cp [[-r]] photos double [[&&]] echo "Fait"', ['-l', '|'], '-r pour un dossier, && pour « seulement si ça marche ».'),
  ]),
  L('term-4d', 'sudo', 'Le chef', ['sudo'], [
    N('Avec tous les droits', 'sudo devant une commande veut dire « fais-le en tant que chef ».', 'Le directeur a la clé de toutes les portes. Utile, mais s’il se trompe, il peut casser tout le bâtiment.\n\nOn s’en sert seulement quand c’est nécessaire.', [], 'sudo mkdir films\nls', 'films/', '`sudo` : avec les droits du chef.', '`mkdir films` : la commande normale, juste après.'),
    'term-4#3',
    Q('Laquelle de ces commandes est la plus dangereuse ?', ['ls', 'sudo rm -r films', 'sudo ls'], 1, 'Elle supprime un dossier entier, sans corbeille, avec tous les droits.'),
    T('En tant que chef, crée un dossier outils.', ['Écris `sudo`, puis la commande normale.'], [], ['sudo mkdir outils'], 'sudo mkdir outils', [['Le dossier existe', la('outils')], ['Avec sudo', (s) => /sudo /.test(s.hist)]]),
  ]),
  L('term-4e', 'ssh', 'Entrer dans ton serveur', ['ssh', 'exit'], [
    N('Ouvrir la porte à distance', 'ssh ouvre un terminal sur une autre machine.', 'Tu téléphones à ton serveur : à partir de là, tout ce que tu écris se passe là-bas.\n\nTu écris ton nom, un @, puis l’adresse du serveur.', null, 'ssh lumio@192.168.1.10', 'Bienvenue sur le serveur', '`lumio` : ton nom là-bas.', '`192.168.1.10` : l’adresse du serveur chez toi.'),
    F('Complète pour entrer sur le serveur 192.168.1.20 sous le nom ana.', '[[ssh]] ana[[@]]192.168.1.20', ['cd', '/'], 'ssh, puis nom@adresse.'),
    N('Raccrocher', 'exit te ramène sur ton ordinateur.', 'Tu raccroches le téléphone. Les commandes suivantes se passent de nouveau chez toi.', null, 'ssh lumio@192.168.1.10\nexit', 'Bienvenue sur le serveur\nConnexion fermée', '`exit` : je ressors.'),
    Q('Tu es connecté au serveur et tu tapes rm notes.txt. Quel fichier disparaît ?', ['Celui de ton Mac', 'Celui du serveur', 'Les deux'], 1, 'Après ssh, tout se passe sur le serveur.'),
    O('Range : entre sur le serveur, regarde la place, puis ressors.', 'ssh lumio@192.168.1.10\ndf -h\nexit', 'On entre, on regarde, on sort.'),
  ]),
]
