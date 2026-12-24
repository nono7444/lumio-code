import { L, N, NA, Q, F, B, O, E, R, X, M } from './outils.js'
// Chapitre « Les fichiers ».
export default [
  L('py-6', 'open', 'Écrire dans un fichier', ['with open', '.write'], [
    N('Ouvrir, et refermer tout seul', 'with open( ) ouvre un fichier. Il se referme tout seul à la fin.', 'Une porte avec un ressort : tu entres, tu fais ton travail, elle se referme derrière toi.\n\nLa lettre `"w"` veut dire « pour écrire » : si le fichier existe, on repart d’une page blanche.', 'with open("notes.txt", "w") as f:\n    print("Le fichier est ouvert")\nprint("Il est refermé")', 'Le fichier est ouvert\nIl est refermé', '`"notes.txt"` : le nom du fichier.', '`"w"` : pour écrire.', '`as f` : dans le bloc, on l’appelle f.'),
    Q('Quand le fichier se referme-t-il ?', ['Quand on sort des lignes décalées', 'Jamais', 'Quand on éteint l’ordinateur'], 0, 'with s’en occupe, même s’il y a un problème.'),
    N('Écrire dedans', 'f.write( ) écrit du texte dans le fichier.', 'Le stylo se pose sur la page. `write` te répond combien de lettres il a écrites.', 'with open("notes.txt", "w") as f:\n    n = f.write("Pain")\nprint(n, "lettres écrites")', '4 lettres écrites', '`f.write("Pain")` : le mot est dans le fichier.', 'Il a écrit 4 lettres.'),
    F('Complète pour écrire « Bravo » dans score.txt.', '[[with]] open("score.txt", "w") as f:\n    f.[[write]]("Bravo")\nprint("ok")', ['for', 'append'], 'with ouvre et referme, write écrit.'),
    E('Écris « Sintel » dans films.txt, puis affiche « Enregistré » une fois le fichier refermé.', ['Ouvre avec `"w"`.', 'Écris avec `f.write( )`.', 'Le `print` n’est pas décalé.'], '', 'with open("films.txt", "w") as f:\n    f.write("Sintel")\nprint("Enregistré")', 'with open("films.txt", "w") as f:', ['Enregistré', ['Le fichier contient Sintel', { check: 'with open("films.txt") as g:\n    __ok = g.read().strip() == "Sintel"' }]]),
  ]),
  L('py-6b', '.read', 'Relire un fichier', ['.read', '\\n'], [
    N('Lire ce qu’il y a dedans', 'f.read( ) donne tout le texte du fichier.', 'Tu rouvres ton carnet pour relire. Sans lettre après le nom, on ouvre seulement pour lire.', 'with open("notes.txt", "w") as f:\n    f.write("Acheter du lait")\nwith open("notes.txt") as f:\n    print(f.read())', 'Acheter du lait', 'On écrit dans le fichier.', 'On l’ouvre à nouveau, pour lire.', '`f.read()` : tout le texte.'),
    'py-6#y0',
    N('Aller à la ligne', '\\n dans un texte veut dire « va à la ligne ».', 'C’est la touche Entrée, écrite en code. Sans elle, tout se colle.', 'with open("notes.txt", "w") as f:\n    f.write("Lait\\n")\n    f.write("Pain")\nwith open("notes.txt") as f:\n    print(f.read())', 'Lait\nPain', '`"Lait\\n"` : Lait, puis à la ligne.', 'Pain se retrouve en dessous.'),
    Q('Sans le \\n, qu’aurait-on lu ?', ['LaitPain', 'Lait Pain', 'Pain'], 0, 'write colle les textes les uns derrière les autres.'),
    'py-6#x0',
  ]),
  L('py-6c', '"a"', 'Ajouter et parcourir', ['"a"', 'for ligne in f'], [
    N('Ajouter sans effacer', '"a" ouvre un fichier pour écrire à la suite.', 'Un journal intime : tu écris après la dernière page, tu n’arraches pas les anciennes.', 'with open("carnet.txt", "w") as f:\n    f.write("lundi\\n")\nwith open("carnet.txt", "a") as f:\n    f.write("mardi")\nwith open("carnet.txt") as f:\n    print(f.read())', 'lundi\nmardi', '`"w"` : page blanche.', '`"a"` : on écrit à la suite.'),
    'py-6#1', 'py-6#2', 'py-6#y1',
    N('Ligne par ligne', 'for ligne in f donne les lignes une par une.', 'Tu lis une liste de courses avec le doigt : une ligne, puis la suivante.\n\nChaque ligne garde son retour à la ligne. `.strip()` l’enlève.', 'with open("notes.txt", "w") as f:\n    f.write("Lait\\nPain\\n")\nwith open("notes.txt") as f:\n    for ligne in f:\n        print("Prendre :", ligne.strip())', 'Prendre : Lait\nPrendre : Pain', '`for ligne in f:` : chaque ligne du fichier.', '`ligne.strip()` : sans le retour à la ligne.'),
    'py-6#y2', 'py-6#4',
  ], [
    X('py-6#y4', { sol: 'with open("brouillon.txt", "w") as f:\n    f.write("un\\n\\ndeux\\n\\n")\n\nlignes = []\nwith open("brouillon.txt") as f:\n    for l in f:\n        if l.strip():\n            lignes.append(l)\nwith open("propre.txt", "w") as f:\n    for l in lignes:\n        f.write(l)\nwith open("propre.txt") as f:\n    print(f.read().strip())' }),
  ]),
  L('py-6d', 'os', 'Ranger des fichiers', ['os.listdir', 'os.rename'], [
    N('Voir ce qu’il y a dans le dossier', 'os.listdir( ) donne la liste des fichiers.', 'Tu ouvres un tiroir et tu lis le nom de tout ce qu’il contient.\n\n`import os` sort la boîte à outils qui parle à l’ordinateur.', 'import os\nwith open("mer.txt", "w") as f:\n    f.write("bleu")\nif "mer.txt" in os.listdir():\n    print("Le fichier est là")', 'Le fichier est là', 'On crée mer.txt.', '`os.listdir()` : la liste des noms. mer.txt en fait partie.'),
    F('Complète : le fichier photo.txt est-il là ?', '[[import]] os\nif "photo.txt" in os.[[listdir]]():\n    print("Oui")\nelse:\n    print("Non")', ['with', 'open'], 'On sort l’outil, puis on demande la liste des fichiers.'),
    N('Renommer', 'os.rename(ancien, nouveau) change le nom d’un fichier.', 'Tu changes l’étiquette d’un classeur. Ce qu’il contient ne bouge pas.', 'import os\nwith open("v1.txt", "w") as f:\n    f.write("Coucou")\nos.rename("v1.txt", "v2.txt")\nwith open("v2.txt") as f:\n    print(f.read())', 'Coucou', '`os.rename("v1.txt", "v2.txt")` : v1 s’appelle maintenant v2.', 'On retrouve le même texte dedans.'),
    'py-6#3',
    E('Renomme brouillon.txt en final.txt, puis affiche ce qu’il contient.', ['Utilise `os.rename( )`.', 'Ouvre le nouveau nom, et lis.'], 'import os\nwith open("brouillon.txt", "w") as f:\n    f.write("Bravo")\n\n', 'os.rename("brouillon.txt", "final.txt")\nwith open("final.txt") as f:\n    print(f.read())', 'os.rename("brouillon.txt", "final.txt")', ['Bravo', ['Avec rename', /os\.rename\(/]]),
  ]),
  L('py-6e', 'int', 'Texte ou nombre ?', ['int', 'str'], [
    N('Du texte vers un nombre', 'int( ) transforme "12" en 12.', 'Ce qu’on lit dans un fichier est toujours du texte. "12" est un dessin de nombre : on ne peut pas calculer avec.', 'lu = "12"\nprint(lu + "3")\nprint(int(lu) + 3)', '123\n15', 'Deux textes se collent : 123.', '`int(lu)` : un vrai nombre. 12 et 3 font 15.'),
    'py-6#y3',
    N('D’un nombre vers du texte', 'str( ) transforme 12 en "12".', 'Pour écrire dans un fichier, il faut du texte. `str` met le nombre entre guillemets.', 'n = 2024\ntexte = str(n)\nprint(texte + " !")\nprint(len(texte))', '2024 !\n4', '`str(n)` : le texte "2024".', 'Il a 4 signes. Un nombre, lui, n’a pas de longueur.'),
    F('Complète pour écrire le score dans le fichier.', 'score = 42\nwith open("score.txt", "w") as f:\n    f.write([[str]](score))\nwith open("score.txt") as f:\n    print([[int]](f.read()) + 1)', ['len', 'print'], 'On écrit du texte, et on relit un nombre.'),
    E('Le fichier contient un nombre de vues. Ajoute 1, et range le nouveau nombre dans vues, puis affiche-le.', ['Lis avec `f.read( )`.', 'Transforme avec `int( )`.', 'Ajoute 1.'], 'with open("vues.txt", "w") as f:\n    f.write("99")\n\n', 'with open("vues.txt") as f:\n    vues = int(f.read()) + 1\nprint(vues)', 'int(f.read()) + 1', ['100', ['vues est un nombre', 'vues == 100']]),
  ]),
]
