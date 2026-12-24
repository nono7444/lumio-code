import { L, N, NA, Q, F, B, O, T, R, X, M, la, dans, fichier, photo, depot, projet, H } from './outils.js'
// Chapitre « Se déplacer ».
export default [
  L('term-1', 'ls', 'Regarder autour de soi', ['pwd', 'ls'], [
    N('Parler à ton serveur en écrivant', 'Tu écris un ordre, le serveur obéit. pwd demande : où suis-je ?', 'Imagine une maison dans le noir. Pas d’icônes, pas de souris : tu poses des questions à voix haute.\n\nLes pièces de la maison sont tes dossiers.', [], 'pwd', '/home/lumio', '`pwd` : où suis-je ?', '`/home/lumio` : dans la pièce lumio, qui est dans home.'),
    Q('Que veut dire /home/lumio ?', ['Deux fichiers', 'Le dossier lumio, dans le dossier home', 'Une adresse internet'], 1, 'Chaque barre / veut dire « dedans ».'),
    N('Qu’est-ce qu’il y a ici ?', 'ls montre ce que contient le dossier.', 'Tu allumes la lumière et tu regardes ce qu’il y a dans la pièce.\n\nUn nom qui finit par `/` est un dossier.', ['films/', 'notes.txt'], 'ls', 'films/   notes.txt', '`ls` : montre tout.', '`films/` est un dossier, `notes.txt` est un fichier.'),
    F('Complète : la commande qui montre les fichiers, puis celle qui dit où tu es.', '[[ls]]\n[[pwd]]', ['films', 'notes.txt'], 'ls montre, pwd situe.'),
    T('Affiche ce que contient ton dossier.', ['Écris les deux lettres `ls`, puis Entrée.'], ['pain.txt', 'photos/'], ['ls'], 'ls', [['Le contenu est affiché', (s) => /pain\.txt/.test(s.out)]]),
    'term-1#y5',
  ], [
    T('Demande où tu es, puis ce qu’il y a ici.', ['D’abord `pwd`.', 'Ensuite `ls`.'], ['musique/', 'liste.txt'], ['pwd', 'ls'], 'pwd, puis ls', [['L’endroit est affiché', (s) => /\/home\/lumio/.test(s.out)], ['Le contenu aussi', (s) => /liste\.txt/.test(s.out)]]),
  ]),
  L('term-1b', 'cd', 'Changer de dossier', ['cd', 'cd ..'], [
    NA('Entrer dans un dossier', 'cd films veut dire « j’entre dans films ».', 'Tu ouvres la porte et tu passes dans la pièce d’à côté. Rien ne s’affiche, mais tu as bougé.', ['films/'], ['pwd', '/home/lumio'], 'cd films\npwd', '/home/lumio/films', '`cd films` : entre dans films.', '`pwd` : on y est.'),
    T('Entre dans le dossier livres, puis regarde ce qu’il contient.', ['Entre avec `cd livres`.', 'Regarde avec `ls`.'], ['livres/', 'livres/hiver.txt'], ['cd livres', 'ls'], 'cd livres, puis ls', [['Tu es dans livres', dans('livres')], ['Le contenu est affiché', (s) => /hiver\.txt/.test(s.out)]]),
    N('Ressortir', 'cd .. remonte d’un étage.', 'Les deux points veulent dire « le dossier au-dessus ». Tu ressors de la pièce pour revenir dans le couloir.', ['films/'], 'cd films\ncd ..\npwd', '/home/lumio', '`cd films` : on entre.', '`cd ..` : on ressort. On est revenu au point de départ.'),
    'term-1#1', 'term-1#x0', 'term-1#2',
  ], ['term-1#y1']),
  L('term-1c', '~', 'Les raccourcis', ['~', '../..'], [
    N('Rentrer à la maison', '~ veut dire « mon dossier à moi ».', 'Où que tu sois, tu dis « à la maison ! », et tu y es. Le signe ~ s’appelle un tilde.', { cwd: H + '/jeux/anciens', fs: { [H + '/jeux']: null, [H + '/jeux/anciens']: null } }, 'pwd\ncd ~\npwd', '/home/lumio/jeux/anciens\n/home/lumio', 'Au départ, on est loin.', '`cd ~` : retour direct à la maison.'),
    'term-1#3', 'term-1#y6',
    N('Remonter plus loin', 'On met plusieurs .. à la suite, séparés par une barre.', 'Dans l’ascenseur, tu remontes de deux étages d’un coup.', { cwd: H + '/jeux/anciens', fs: { [H + '/jeux']: null, [H + '/jeux/anciens']: null } }, 'cd ../..\npwd', '/home/lumio', '`..` : jeux.', '`../..` : le dossier au-dessus de jeux.'),
    Q('Tu es dans photos. Où mène cd ../musique ?', ['Dans musique, à côté de photos', 'Dans musique, à l’intérieur de photos', 'À la maison'], 0, 'On remonte d’un étage, puis on entre dans musique.'),
    'term-1#y2', 'term-1#y4',
  ]),
  L('term-1d', 'mkdir', 'Créer', ['mkdir', 'touch'], [
    NA('Un nouveau dossier', 'mkdir crée un dossier.', 'Tu ajoutes un tiroir vide à la commode. Tu n’es pas encore dedans : il faudra `cd`.', ['notes.txt'], ['ls', 'notes.txt'], 'mkdir films\nls', 'films/   notes.txt', '`mkdir films` : crée le dossier films.', '`ls` : il est là.'),
    'term-1#y0',
    NA('Un nouveau fichier', 'touch crée un fichier vide.', 'Tu poses une feuille blanche sur le bureau. Elle a un nom, mais rien n’est écrit dessus.', ['films/'], ['ls', 'films/'], 'touch liste.txt\nls', 'films/   liste.txt', '`touch liste.txt` : crée un fichier vide.'),
    F('Complète : un dossier, puis un fichier vide dedans.', '[[mkdir]] recettes\n[[touch]] recettes/tarte.txt', ['ls', 'pwd'], 'mkdir pour un dossier, touch pour un fichier.'),
    'term-1#4', 'term-1#y3',
  ], ['term-1#x1']),
]
