import { L, N, NA, Q, F, B, O, E, R, X, M } from './outils.js'
// Chapitre « Raccourcis et tris ».
export default [
  L('py-8', '[… for …]', 'Une liste en une ligne', ['[… for …]', '[… if …]'], [
    NA('Fabriquer une liste en une ligne', '[n * 2 for n in nombres] : le double, pour chaque nombre.', 'Tu dis à un ami « doublez-les tous », au lieu d’expliquer chaque geste. Lis de gauche à droite : ce que je veux, puis d’où ça vient.', ['nombres = [1, 5]\ndoubles = []\nfor n in nombres:\n    doubles.append(n * 2)\nprint(doubles)', '[2, 10]'], 'nombres = [1, 5]\ndoubles = [n * 2 for n in nombres]\nprint(doubles)', '[2, 10]', '`n * 2` : ce que je veux.', '`for n in nombres` : pour chaque nombre.'),
    'py-8#y0',
    N('Garder seulement certains', 'Un if à la fin choisit lesquels garder.', 'Au tri du linge : tu prends chaque habit, mais tu ne gardes que les blancs.', 'notes = [8, 14, 17]\nbonnes = [n for n in notes if n > 10]\nprint(bonnes)', '[14, 17]', '`n` : je garde la note telle quelle.', '`if n > 10` : seulement si elle dépasse 10.'),
    'py-8#1', 'py-8#x0',
  ], [
    E('En une ligne, crée videos : les noms qui finissent par ".mkv".', ['Garde `n` tel quel.', 'Filtre avec `if n.endswith(".mkv")`.'], 'noms = ["sintel.mkv", "notes.txt", "cosmos.mkv"]\n', 'videos = [n for n in noms if n.endswith(".mkv")]\nprint(videos)', '[n for n in noms if …]', [['Deux vidéos', 'videos == ["sintel.mkv", "cosmos.mkv"]']]),
  ]),
  L('py-8b', 'x if … else', 'Deux autres raccourcis', ['{… for …}', 'x if … else y'], [
    N('Une fiche en une ligne', '{m: len(m) for m in mots} fabrique une fiche.', 'Tu écris une étiquette pour chaque bocal : à gauche le nom, à droite la quantité.', 'mots = ["mer", "sable"]\ntailles = {m: len(m) for m in mots}\nprint(tailles["sable"])', '5', 'Accolades et deux-points : c’est une fiche.', '`m: len(m)` : le mot, puis sa longueur.'),
    'py-8#3', 'py-8#y1',
    N('Choisir en une ligne', '"oui" if test else "non" donne l’un ou l’autre.', 'C’est la phrase « du thé s’il fait froid, sinon une limonade ».', 'degres = 5\nboisson = "thé" if degres < 15 else "limonade"\nprint(boisson)', 'thé', '`degres < 15` : vrai.', 'On prend ce qui est à gauche : thé.'),
    F('Complète pour afficher « Ouvert ».', 'heure = 10\nprint("Ouvert" [[if]] heure > 8 [[else]] "Fermé")', ['for', 'and'], 'La valeur, puis la question, puis l’autre valeur.'),
    'py-8#y3',
  ]),
  L('py-8c', '( , )', 'Des paires', ['(a, b)', 'enumerate'], [
    N('Deux choses ensemble', 'Des parenthèses gardent deux choses ensemble : c’est une paire.', 'Une paire de chaussures : la gauche, la droite, toujours dans le même ordre. Tu peux la défaire en deux boîtes d’un coup.', 'film = ("Sintel", 8)\nprint(film[0])\ntitre, note = film\nprint(note)', 'Sintel\n8', '`("Sintel", 8)` : une paire.', '`film[0]` : la première des deux.', '`titre, note = film` : chacune dans sa boîte.'),
    F('Complète : chaque ville a son nom et son âge.', 'villes = [("Lyon", 2000), ("Brasilia", 65)]\nfor nom, [[age]] in [[villes]]:\n    print(nom, age)', ['nom', '2000'], 'À chaque tour, la paire remplit deux boîtes.'),
    N('Numéroter', 'enumerate(liste, 1) ajoute un numéro devant chaque chose.', 'À l’arrivée d’une course, on donne une place à chaque coureur : 1, 2, 3.', 'for place, nom in enumerate(["Ana", "Tom"], 1):\n    print(place, nom)', '1 Ana\n2 Tom', '`enumerate(…, 1)` : on commence à 1.', 'Chaque tour donne le numéro et le nom.'),
    Q('Et sans le 1 à la fin ?', ['On commence à 0', 'On commence à 1', 'Il n’y a plus de numéro'], 0, 'Python compte à partir de 0 si on ne précise rien.'),
    'py-8#y4',
  ]),
  L('py-8d', 'sorted', 'Trier', ['sorted', 'reverse=True'], [
    N('Mettre dans l’ordre', 'sorted( ) rend la liste triée.', 'Du plus petit au plus grand, ou de A à Z. Comme des livres remis dans l’ordre sur l’étagère.', 'print(sorted([8, 3, 5]))\nprint(sorted(["Tom", "Ana"]))', "[3, 5, 8]\n['Ana', 'Tom']", 'Les nombres, du plus petit au plus grand.', 'Les textes, dans l’ordre de l’alphabet.'),
    E('Affiche le plus petit prix, en triant la liste.', ['Trie avec `sorted( )`.', 'Prends le premier.'], 'prix = [12, 4, 9]\n', 'print(sorted(prix)[0])', 'sorted(prix)[0]', ['4', ['Avec sorted', /sorted\(/]]),
    N('À l’envers', 'reverse=True met les plus grands d’abord.', 'Un podium : on veut le meilleur en premier.', 'scores = [8, 3, 5]\nprint(sorted(scores, reverse=True))', '[8, 5, 3]', '`reverse=True` : du plus grand au plus petit.'),
    F('Complète pour afficher les notes, la meilleure d’abord.', 'notes = [11, 18, 6]\nprint([[sorted]](notes, [[reverse]]=True))', ['len', 'lambda'], 'sorted trie, reverse=True renverse l’ordre.'),
    E('Range dans podium les trois scores triés, le meilleur d’abord, puis affiche le premier.', ['Trie avec `sorted( )`.', 'Ajoute `reverse=True`.'], 'scores = [40, 95, 70]\n', 'podium = sorted(scores, reverse=True)\nprint(podium[0])', 'sorted(scores, reverse=True)', ['95', ['Le podium est dans l’ordre', 'podium == [95, 70, 40]']]),
  ]),
  L('py-8e', 'lambda', 'Trier selon ta règle', ['lambda', 'key='], [
    N('Une toute petite machine', 'lambda fabrique une machine en une ligne, sans nom.', 'Un post-it au lieu d’une vraie fiche de recette. À gauche ce qui entre, à droite ce qui sort.', 'double = lambda n: n * 2\nprint(double(4))', '8', '`n` : ce qui entre.', '`n * 2` : ce qui sort. Pas besoin d’écrire return.'),
    Q('Que rend (lambda t: t.upper())("ok") ?', ['"ok"', '"OK"', 'Rien'], 1, 'Le texte entre, et ressort en majuscules.'),
    N('Dire quoi regarder', 'key= dit à sorted ce qu’il faut regarder.', 'Pour ranger des élèves, tu peux regarder leur taille ou leur âge. Il faut le dire. Ici, on regarde la note.', 'films = [("Sintel", 7), ("Cosmos", 9)]\ntries = sorted(films, key=lambda f: f[1], reverse=True)\nprint(tries[0])', "('Cosmos', 9)", '`lambda f: f[1]` : pour chaque film, regarde la note.', '`reverse=True` : la meilleure d’abord.'),
    F('Complète pour trier du mot le plus court au plus long.', 'mots = ["girafe", "ver", "chat"]\nprint(sorted(mots, [[key]]=[[lambda]] m: len(m)))', ['reverse', 'def'], 'key reçoit une petite machine, qui donne la longueur.'),
    'py-8#y2', 'py-8#4',
  ]),
]
