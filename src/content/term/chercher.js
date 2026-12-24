import { L, N, NA, Q, F, B, O, T, R, X, M, la, dans, fichier, photo, depot, projet, H } from './outils.js'
// Chapitre « Chercher et trier ».
const LOG = ['serveur.log', 'ok démarrage\nERREUR disque\nok lecture\nERREUR réseau\n']
export default [
  L('term-3', 'grep', 'Chercher un mot', ['grep', 'grep -v'], [
    NA('Garder les bonnes lignes', 'grep mot fichier montre les lignes qui contiennent ce mot.', 'Une passoire : tout le fichier passe dedans, seules les lignes avec le mot restent.', [LOG], ['cat serveur.log', 'ok démarrage\nERREUR disque\nok lecture\nERREUR réseau'], 'grep ERREUR serveur.log', 'ERREUR disque\nERREUR réseau', '`ERREUR` : le mot cherché.', '`serveur.log` : où chercher.'),
    F('Complète pour trouver les lignes avec « film ».', '[[grep]] [[film]] liste.txt', ['cat', 'liste'], 'La commande, puis le mot, puis le fichier.'),
    'term-3#y5',
    N('Garder les autres', 'grep -v fait l’inverse : les lignes qui ne contiennent pas le mot.', 'Tu enlèves les cailloux des lentilles : ce qui t’intéresse, c’est le reste.', [LOG], 'grep -v ERREUR serveur.log', 'ok démarrage\nok lecture', '`-v` : tout, sauf ERREUR.'),
    'term-3#y3',
  ], [
    T('Affiche les lignes de amis.txt qui contiennent Lyon.', ['`grep`, le mot, le fichier.'], [['amis.txt', 'Ana Lyon\nTom Lille\nLou Lyon\n']], ['grep Lyon amis.txt'], 'grep Lyon amis.txt', [['Ana et Lou', (s) => /Ana Lyon\nLou Lyon/.test(s.out)], ['Pas Tom', (s) => !/Tom/.test(s.out)]]),
  ]),
  L('term-3b', '|', 'Enchaîner', ['wc -l', '|'], [
    N('Compter les lignes', 'wc -l compte les lignes d’un fichier.', 'Tu comptes les noms sur une liste d’invités, au lieu de les lire.', [LOG], 'wc -l serveur.log', '4', '`-l` : les lignes.', 'Il y en a 4.'),
    'term-3#y7',
    N('Passer au suivant', '| envoie le résultat d’une commande à la suivante.', 'Une chaîne d’usine : le premier ouvrier trie, il passe au deuxième, qui compte.\n\nLe signe | s’appelle un tuyau.', [LOG], 'grep ERREUR serveur.log | wc -l', '2', '`grep ERREUR serveur.log` : garde deux lignes.', '`| wc -l` : compte ce qu’on lui passe.'),
    Q('Pourquoi n’écrit-on pas le nom du fichier après wc -l ?', ['C’est un oubli', 'Il reçoit déjà les lignes par le tuyau', 'wc devine'], 1, 'Le tuyau lui apporte ce qu’il faut compter.'),
    'term-3#2', 'term-3#y0',
  ]),
  L('term-3c', 'head', 'Le début et la fin', ['head', 'tail'], [
    N('Les premières lignes', 'head -2 montre les 2 premières lignes.', '« Head » veut dire tête. Pour un podium, le début suffit.', [['course.txt', 'Inès\nMax\nLéa\nSam\n']], 'head -2 course.txt', 'Inès\nMax', '`-2` : combien de lignes.', '`course.txt` : le fichier.'),
    'term-3#y1',
    N('Les dernières lignes', 'tail -2 montre les 2 dernières lignes.', '« Tail » veut dire queue. Dans un journal, le plus récent est toujours en bas.', [['course.txt', 'Inès\nMax\nLéa\nSam\n']], 'tail -2 course.txt', 'Léa\nSam', '`tail` : la fin.', 'Parfait pour voir ce qui vient de se passer.'),
    F('Complète : la dernière erreur seulement.', 'grep ERREUR serveur.log [[|]] [[tail]] -1', ['>', 'head'], 'On filtre, on passe au suivant, on garde la fin.'),
    'term-3#y4', 'term-3#x0',
  ]),
  L('term-3d', 'sort', 'Trier, et voir la place', ['sort', 'df -h'], [
    N('Mettre dans l’ordre', 'sort trie les lignes, de A à Z.', 'Tu ranges des livres sur une étagère. Le fichier, lui, ne change pas : seul l’affichage est trié.', [['noms.txt', 'Zoé\nAna\nMax\n']], 'sort noms.txt', 'Ana\nMax\nZoé', '`sort noms.txt` : affiche les lignes dans l’ordre.'),
    'term-3#y2', 'term-3#y6',
    N('La place sur les disques', 'df -h montre la place qu’il reste.', 'La jauge d’essence de ton serveur. Quand elle est vide, plus rien ne marche : c’est la première chose à regarder.\n\n`-h` : des tailles faciles à lire, G pour giga, T pour tera.', [], 'df -h', 'Disque     Taille  Utilisé  Libre  Montage\n/dev/sda1    465G    120G   345G  /\n/dev/sdb1    5.5T    5.1T   400G  /films', 'Regarde la colonne « Libre ».', 'Dernière ligne : il reste 400 G pour les films.'),
    Q('Sur quel disque reste-t-il le plus de place ?', ['/', '/films'], 1, '400 G, contre 345 G.', 'Libre  Montage\n345G   /\n400G   /films'),
    'term-3#1', 'term-3#4',
  ]),
  L('term-3e', '\\', 'Le journal d’un programme', ['docker logs', '\\ en fin de ligne'], [
    N('Lire le journal', 'docker logs nom montre ce que raconte un programme du serveur.', 'Chaque programme tient un journal de bord : « démarré », « prêt », « panne ». Quand quelque chose cloche, on commence par le lire.\n\nDocker fait tourner les programmes de ton serveur. Tu le verras dans un autre cours.', { fs: { '/.docker': '{"jellyfin":{"image":"jellyfin","up":true}}' } }, 'docker logs jellyfin', 'jellyfin | démarré\njellyfin | prêt', '`jellyfin` : le nom du programme.', 'Il a démarré, il est prêt.'),
    F('Complète pour voir les erreurs du programme lumio.', 'docker [[logs]] lumio | [[grep]] ERREUR', ['ls', 'sort'], 'On lit le journal, puis on garde les erreurs.'),
    N('Une commande sur plusieurs lignes', 'Une barre \\ à la fin veut dire « ce n’est pas fini, regarde en dessous ».', 'Comme un tiret quand un mot est coupé en fin de page. C’est la même commande, juste plus facile à lire.', null, 'grep ERREUR serveur.log \\\n  | tail -2 \\\n  | wc -l', '2', '`\\` : la commande continue à la ligne suivante.', 'La dernière ligne n’en a pas : c’est fini.'),
    'term-3#3',
  ]),
]
