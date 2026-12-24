import { L, N, NA, Q, F, B, O, E, R, X, M } from './outils.js'
// Chapitre « Listes et boucles ».
export default [
  L('py-2', '[ ]', 'Une liste', ['[ ]', 'films[0]'], [
    N('Plusieurs choses dans une boîte', 'Une liste s’écrit entre crochets, avec des virgules.', 'Une étagère : une seule étagère, mais plusieurs films dessus, bien rangés l’un après l’autre.', 'films = ["Sintel", "Cosmos", "Pioneer One"]\nprint(films)', "['Sintel', 'Cosmos', 'Pioneer One']", '`[ ]` : l’étagère.', 'Une virgule entre chaque film.'),
    B('Python refuse cette liste. Quelle ligne corriger ?', 'fruits = ["pomme", "poire"]\nlegumes = ["radis", "chou"]\nprint(fruits)', 'legumes = ["radis", "chou"]', 'legumes = ["radis", "chou"', 'Il manque le crochet de la fin.'),
    N('Prendre une chose dans la liste', 'films[0] prend la première chose. On compte à partir de 0.', 'Dans un immeuble, on commence au rez-de-chaussée : étage 0, puis 1, puis 2.', 'films = ["Sintel", "Cosmos", "Pioneer One"]\nprint(films[0])\nprint(films[2])', 'Sintel\nPioneer One', '`films[0]` : la première.', '`films[2]` : la troisième.'),
    'py-2#1',
    E('Affiche le deuxième jour de la liste.', ['On compte 0, puis 1.', 'Affiche avec `print`.'], 'jours = ["lundi", "mardi", "mercredi"]\n', 'print(jours[1])', 'jours[1]', ['mardi']),
  ], [
    E('Crée la liste couleurs avec "rouge" et "bleu", puis affiche la première.', ['Écris les deux textes entre crochets.', 'La première a le numéro 0.'], '', 'couleurs = ["rouge", "bleu"]\nprint(couleurs[0])', 'couleurs = ["rouge", "bleu"]', ['rouge', ['Deux couleurs', 'couleurs == ["rouge", "bleu"]']]),
  ]),
  L('py-2b', 'len', 'Compter et ajouter', ['len', '.append'], [
    N('Combien il y en a', 'len( ) compte ce qu’il y a dedans.', 'Tu passes le doigt sur l’étagère et tu comptes. `len` marche aussi avec un texte : il compte les lettres.', 'films = ["Sintel", "Cosmos"]\nprint(len(films))\nprint(len("chat"))', '2\n4', 'Deux films dans la liste.', 'Quatre lettres dans « chat ».'),
    F('Complète pour afficher 3.', 'notes = [12, 9, 15]\nprint([[len]](notes))', ['print', 'notes'], 'len compte les choses de la liste.'),
    N('Ajouter à la fin', '.append( ) pose une chose de plus au bout de la liste.', 'Tu arrives à la boulangerie : tu te mets au bout de la file.', 'films = ["Sintel"]\nfilms.append("Cosmos")\nprint(films)', "['Sintel', 'Cosmos']", '`films.append("Cosmos")` : Cosmos se met à la fin.'),
    Q('Que vaut len(sac) à la fin ?', ['1', '2', '3'], 2, 'Une chose au départ, et deux ajoutées.', 'sac = ["livre"]\nsac.append("gourde")\nsac.append("carte")'),
    'py-2#y1',
  ], [
    E('Ajoute "lait" puis "pain" à la liste, puis affiche-la.', ['Un `.append( )` par chose.'], 'courses = ["œufs"]\n', 'courses.append("lait")\ncourses.append("pain")\nprint(courses)', 'courses.append("lait")', [['Trois choses, dans l’ordre', 'courses == ["œufs", "lait", "pain"]'], ['Avec append', /\.append\(/]]),
  ]),
  L('py-2c', 'for', 'Répéter', ['for … in'], [
    N('Faire la même chose pour chacun', 'for veut dire « pour chaque chose de la liste, fais ceci ».', 'Un facteur : pour chaque maison de la rue, il dépose une lettre.\n\nCe qui se répète est décalé de 4 espaces. N’oublie pas les deux-points à la fin de la ligne.', 'films = ["Sintel", "Cosmos"]\nfor film in films:\n    print("Je range", film)\nprint("Fini")', 'Je range Sintel\nJe range Cosmos\nFini', '`for film in films:` : prends chaque film, l’un après l’autre.', 'La ligne décalée est faite une fois par film.', '`print("Fini")` n’est pas décalé : une seule fois, après.'),
    'py-2#3', 'py-2#4', 'py-2#y0', 'py-2#y4', 'py-2#5',
  ], ['py-2#x0']),
  L('py-2d', 'range', 'Compter tout seul', ['range'], [
    NA('Une suite de nombres', 'range(1, 4) donne 1, 2, 3. Le dernier n’est pas compris.', 'Un ascenseur qui part du 1 et s’arrête juste avant le 4.', ['for n in [1, 2, 3]:\n    print(n)', '1\n2\n3'], 'for n in range(1, 4):\n    print(n)', '1\n2\n3', 'On obtient la même chose, sans écrire la liste.', 'Avec `range(3)`, on part de 0 : 0, 1, 2.'),
    Q('Quels nombres donne range(2, 5) ?', ['2, 3, 4, 5', '2, 3, 4', '2, 5'], 1, 'On s’arrête juste avant 5.'),
    F('Complète pour afficher 0, 1, 2, 3.', 'for n [[in]] range([[4]]):\n    print(n)', ['3', 'for'], 'range(4) part de 0 et s’arrête avant 4.'),
    'py-2#x1', 'py-2#y3',
  ], [
    E('Calcule 1 + 2 + 3 + … + 10 avec une boucle, puis affiche le total.', ['Pars d’un total à 0.', 'Parcours `range(1, 11)`.', 'Ajoute chaque nombre.'], 'total = 0\n', 'for n in range(1, 11):\n    total += n\nprint(total)', 'range(1, 11)', ['55', ['Avec range', /range\(/]]),
  ]),
  L('py-2e', 'if', 'Choisir', ['if', 'else'], [
    N('Seulement si…', 'if veut dire « si ». La suite décalée est faite seulement si c’est vrai.', 'S’il pleut, tu prends ton parapluie. Sinon, il reste à la maison.\n\n`>` : plus grand que. `<` : plus petit que. `>=` : plus grand ou égal.', 'note = 14\nif note > 10:\n    print("Bravo")\nif note > 18:\n    print("Parfait")', 'Bravo', '14 est plus grand que 10 : on affiche Bravo.', '14 n’est pas plus grand que 18 : rien.'),
    'py-2#y2',
    N('Sinon…', 'else veut dire « sinon ».', 'À la barrière du manège : assez grand, tu passes. Sinon, tu attends à côté.', 'taille = 95\nif taille >= 110:\n    print("Monte")\nelse:\n    print("Trop petit")', 'Trop petit', '95 n’arrive pas à 110.', 'On va donc dans `else`.'),
    F('Complète pour afficher « Nuit ».', 'heure = 23\nif heure [[<]] 21:\n    print("Jour")\n[[else]]:\n    print("Nuit")', ['>', 'if'], '23 n’est pas plus petit que 21, donc on passe dans else.'),
    E('Affiche « Majeur » si age vaut 18 ou plus, sinon « Mineur ».', ['Teste avec `>=`.', 'Ajoute `else:`.'], 'age = 16\n', 'if age >= 18:\n    print("Majeur")\nelse:\n    print("Mineur")', 'if age >= 18:', ['Mineur', ['Avec if et else', /if[\s\S]*else/]]),
  ], ['py-2#y5']),
  L('py-2f', 'elif', 'Plusieurs cas', ['==', 'elif'], [
    N('Est-ce pareil ?', '== demande « est-ce égal ? ».', 'Un seul = range dans une boîte. Deux == posent une question. `!=` pose la question inverse : « est-ce différent ? ».', 'code = 1234\nif code == 1234:\n    print("Ouvert")\nif code != 0:\n    print("Code rempli")', 'Ouvert\nCode rempli', '`code == 1234` : est-ce le bon code ? Oui.', '`code != 0` : est-ce autre chose que 0 ? Oui.'),
    B('Python refuse ce test. Quelle ligne corriger ?', 'jour = "lundi"\nif jour == "lundi":\n    print("Courage")', 'if jour == "lundi":', 'if jour = "lundi":', 'Pour poser une question, il faut deux signes =.'),
    N('Et sinon, si…', 'elif ajoute une question de plus.', 'Un feu : s’il est vert, passe. Sinon, s’il est orange, ralentis. Sinon, arrête-toi. On s’arrête au premier « oui ».', 'feu = "orange"\nif feu == "vert":\n    print("Passe")\nelif feu == "orange":\n    print("Ralentis")\nelse:\n    print("Stop")', 'Ralentis', 'Vert ? Non.', '`elif` : orange ? Oui, on affiche Ralentis.', 'Le `else` est ignoré.'),
    O('Range le code pour afficher « Tiède ».', 'degres = 20\nif degres > 30:\n    print("Chaud")\nelif degres > 15:\n    print("Tiède")\nelse:\n    print("Froid")', 'On commence par if, puis elif, et else en dernier.', 'Tiède'),
    E('Affiche « Gagné » si score vaut 10, « Presque » s’il vaut 9, sinon « Perdu ».', ['Un `if`, un `elif`, un `else`.', 'Compare avec `==`.'], 'score = 9\n', 'if score == 10:\n    print("Gagné")\nelif score == 9:\n    print("Presque")\nelse:\n    print("Perdu")', 'elif score == 9:', ['Presque', ['Avec elif', /elif/]]),
  ]),
]
