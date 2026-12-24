import { L, N, NA, Q, F, B, O, T, R, X, M, la, dans, fichier, photo, depot, projet, H } from './outils.js'
// Chapitre « S’occuper des fichiers ».
export default [
  L('term-2', 'cat', 'Lire et parler', ['cat', 'echo'], [
    N('Lire un fichier', 'cat montre ce qui est écrit dans un fichier.', 'Tu ouvres une lettre et tu la lis. La lettre ne change pas.', [['notes.txt', 'Acheter du lait\nAppeler Ana\n']], 'cat notes.txt', 'Acheter du lait\nAppeler Ana', '`cat notes.txt` : montre le texte de notes.txt.'),
    T('Lis le fichier porte.txt.', ['Écris `cat`, un espace, puis le nom.'], [['porte.txt', 'Le code est 4521\n']], ['cat porte.txt'], 'cat porte.txt', [['Le texte est affiché', (s) => /4521/.test(s.out)]]),
    N('Répéter un texte', 'echo affiche le texte que tu lui donnes.', 'Tu cries dans la montagne, et la montagne répète. Tout seul, ça ne sert pas à grand-chose. La leçon suivante va s’en servir pour écrire dans un fichier.', [], 'echo "Bonjour Lumio"', 'Bonjour Lumio', '`echo` : répète.', '`"Bonjour Lumio"` : le texte, entre guillemets.'),
    Q('Quelle commande montre le contenu de menu.txt ?', ['echo menu.txt', 'cat menu.txt', 'ls menu.txt'], 1, 'echo répète seulement le mot. cat ouvre le fichier.'),
    T('Fais répéter « Prêt » au terminal, puis lis suite.txt.', ['Répète avec `echo`.', 'Lis avec `cat`.'], [['suite.txt', 'On continue\n']], ['echo "Prêt"', 'cat suite.txt'], 'echo "Prêt"', [['Prêt est affiché', (s) => /(^|\n)Prêt/.test(s.out)], ['suite.txt est lu', (s) => /On continue/.test(s.out)]]),
  ]),
  L('term-2b', '>', 'Écrire dans un fichier', ['>', '>>'], [
    N('Envoyer dans un fichier', '> écrit le résultat dans un fichier, au lieu de l’afficher.', 'Tu détournes un tuyau : l’eau ne coule plus sur l’écran, mais dans un seau.\n\nAttention : le seau est vidé avant. L’ancien contenu disparaît.', [], 'echo "Lait" > courses.txt\ncat courses.txt', 'Lait', '`> courses.txt` : range le texte dans courses.txt.', 'Si le fichier n’existe pas, il est créé.'),
    'term-2#y5',
    N('Ajouter à la suite', '>> ajoute à la fin, sans rien effacer.', 'Un carnet : avec `>`, tu arraches tout et tu recommences. Avec `>>`, tu écris sur la ligne suivante.', [['courses.txt', 'Lait\n']], 'echo "Pain" >> courses.txt\ncat courses.txt', 'Lait\nPain', '`>>` : à la suite.', 'Lait est toujours là.'),
    'term-2#3',
    Q('Le fichier a 3 lignes. Tu fais echo "Fin" > fichier.txt. Combien en reste-t-il ?', ['4', '3', '1'], 2, 'Un seul > efface tout avant d’écrire.'),
    'term-2#4',
  ], ['term-2#y1']),
  L('term-2c', 'cp', 'Copier et renommer', ['cp', 'mv'], [
    N('Faire une copie', 'cp ancien nouveau fait un double.', 'Une photocopieuse : l’original reste, et tu as une copie en plus.\n\nAvant de changer un réglage, on fait toujours une copie.', [['notes.txt', 'x']], 'cp notes.txt copie.txt\nls', 'copie.txt   notes.txt', '`notes.txt` : l’original.', '`copie.txt` : le nom du double. Les deux sont là.'),
    'term-2#2', 'term-2#y4',
    N('Renommer ou déplacer', 'mv change le nom, ou l’endroit.', 'Tu changes l’étiquette d’une boîte, ou tu la portes dans une autre pièce. Il n’y a toujours qu’une seule boîte.', ['films/', 'v1.txt'], 'mv v1.txt fini.txt\nls\nmv fini.txt films\nls', 'films/   fini.txt\nfilms/', '`mv v1.txt fini.txt` : change de nom.', '`mv fini.txt films` : films est un dossier, donc le fichier va dedans.'),
    F('Complète : fais un double, puis renomme-le.', '[[cp]] a.txt b.txt\n[[mv]] b.txt c.txt', ['cat', 'cd'], 'cp garde l’original, mv change le nom.'),
    'term-2#1', 'term-2#y2',
  ]),
  L('term-2d', 'rm', 'Supprimer', ['rm', 'rm -r'], [
    NA('Supprimer un fichier', 'rm supprime. Il n’y a pas de corbeille.', 'Une déchiqueteuse à papier : on ne recolle pas les morceaux. Relis toujours avant d’appuyer sur Entrée.', ['temp.txt', 'notes.txt'], ['ls', 'notes.txt   temp.txt'], 'rm temp.txt\nls', 'notes.txt', '`rm temp.txt` : supprimé pour toujours.'),
    'term-2#y0', 'term-2#x0',
    N('Supprimer un dossier', 'rm -r supprime un dossier et tout ce qu’il contient.', 'Tu jettes le tiroir entier, avec tout ce qu’il y a dedans. Le `-r` est là pour être sûr que c’est bien voulu.', ['vieux/', 'vieux/a.txt', 'notes.txt'], 'rm -r vieux\nls', 'notes.txt', '`-r` : avec tout le contenu.', '`vieux` : le dossier à supprimer.'),
    Q('Tu écris rm photos, et photos est un dossier. Que se passe-t-il ?', ['Il est supprimé', 'Le terminal refuse', 'Il va à la corbeille'], 1, 'Sans -r, rm refuse de supprimer un dossier.'),
    'term-2#y3',
  ]),
]
