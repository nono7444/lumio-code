import { L, N, NA, Q, F, B, O, E, R, X, M } from './outils.js'
// Chapitre « Premiers pas ».
export default [
  L('py-1', 'print', 'Afficher et ranger', ['print', '='], [
    N('Faire parler Python', 'print veut dire « écris ça à l’écran ».', 'Python est un autre langage, très simple à lire. Comme avec un haut-parleur : ce que tu mets entre les parenthèses, il le dit.', 'print("Salut Lumio")', 'Salut Lumio', '`print( )` : écris ce qu’il y a dedans.', '`"Salut Lumio"` : du texte, toujours entre guillemets.'),
    'py-1#1', 'py-1#y4',
    N('Ranger dans une boîte', 'Tu ranges une valeur dans une boîte avec un nom dessus.', 'Un bocal avec une étiquette « film ». Tu écris l’étiquette, le signe =, puis ce que tu mets dedans.', 'film = "Sintel"\nprint(film)\nprint("Ce soir :", film)', 'Sintel\nCe soir : Sintel', '`film = "Sintel"` : je range Sintel dans film.', '`print(film)`, sans guillemets : affiche ce qu’il y a dans la boîte.', 'Avec une virgule, tu affiches deux choses à la suite.'),
    Q('Qu’affiche print("film"), avec les guillemets ?', ['Le contenu de la boîte', 'Le mot film', 'Rien'], 1, 'Entre guillemets, c’est du texte tout simple.', 'film = "Sintel"\nprint("film")'),
    'py-1#y0',
  ], [
    E('Range 12 dans une boîte age, puis affiche-la.', ['Écris le nom, `=`, puis 12 sans guillemets.', 'Affiche avec `print`.'], '', 'age = 12\nprint(age)', 'age = 12', ['12', ['La boîte vaut 12', 'age == 12']]),
    O('Range le code pour afficher Rouge.', 'couleur = "Rouge"\nprint(couleur)', 'On remplit la boîte avant de la lire.', 'Rouge'),
  ]),
  L('py-1b', 'f" "', 'Du texte et des calculs', ['f" "', 'calculer'], [
    NA('Mettre une boîte dans une phrase', 'Un f devant les guillemets, et la boîte entre accolades.', 'Une carte à trous : « Bonjour ___ ». Python remplit le trou avec ce qu’il y a dans la boîte.', ['nom = "Ana"\nprint("Bonjour {nom}")', 'Bonjour {nom}'], 'nom = "Ana"\nprint(f"Bonjour {nom}")', 'Bonjour Ana', 'Le `f` se colle juste devant les guillemets.', '`{nom}` : remplacé par Ana.'),
    'py-1#3', 'py-1#y3', 'py-1#x0',
    N('Calculer', 'Python est aussi une calculatrice : + - * /', 'L’étoile veut dire « multiplié par ». La barre veut dire « divisé par ».', 'prix = 4\nprint(prix + 1)\nprint(prix - 1)\nprint(prix * 3)\nprint(prix / 2)', '5\n3\n12\n2.0', 'La boîte prix vaut 4.', 'On ajoute, on enlève, on multiplie, on divise.', 'Une division donne toujours un nombre à virgule : 2.0.'),
    Q('Que s’affiche-t-il ?', ['23', '6', '2*3'], 1, 'L’étoile multiplie : 2 fois 3.', 'print(2 * 3)'),
    'py-1#y2',
  ], ['py-1#5', 'py-1#y1']),
  L('py-1c', '+=', 'Changer une boîte', ['+='], [
    N('Ajouter à ce qu’il y a déjà', 'vues += 1 veut dire « ajoute 1 à vues ».', 'Un compteur de passages à l’entrée d’un magasin : à chaque client, il avance d’un cran.\n\nTu peux aussi l’écrire en entier : `vues = vues + 1`. C’est pareil.', 'vues = 10\nvues += 1\nprint(vues)\nvues = vues + 5\nprint(vues)', '11\n16', '`vues += 1` : 10 devient 11.', '`vues = vues + 5` : on prend 11, on ajoute 5, on range 16.'),
    'py-1#4',
    F('Complète pour ajouter 3 points.', 'points = 7\npoints [[+=]] 3\nprint([[points]])', ['=', '"points"'], '+= ajoute à ce qu’il y a déjà dans la boîte.'),
    'py-1#x1',
    E('Ajoute 20 à batterie, puis affiche « Batterie : 70 % ».', ['Ajoute avec `+=`.', 'Affiche avec un texte `f`.'], 'batterie = 50\n', 'batterie += 20\nprint(f"Batterie : {batterie} %")', 'batterie += 20', ['Batterie : 70 %']),
  ]),
  L('py-1d', '// et %', 'Partager en entiers', ['//', '%'], [
    N('Combien de fois en entier ?', '// divise et enlève ce qui suit la virgule.', 'Tu as 14 œufs et des boîtes de 6. Tu remplis 2 boîtes entières.', 'oeufs = 14\nprint(oeufs / 6)\nprint(oeufs // 6)', '2.3333333333333335\n2', '`/` : la division normale, avec une virgule.', '`//` : seulement les boîtes entières.'),
    Q('Que vaut 100 // 60 ?', ['1', '1.67', '40'], 0, '60 rentre une seule fois en entier dans 100.'),
    N('Ce qui reste', '% donne le reste, une fois les boîtes remplies.', 'Avec 14 œufs et des boîtes de 6, il reste 2 œufs sur la table.', 'oeufs = 14\nprint(oeufs % 6)', '2', '2 boîtes prennent 12 œufs.', '14 moins 12 : il en reste 2.'),
    F('Complète : 20 bonbons pour 3 enfants. Combien chacun, et combien il en reste ?', 'bonbons = 20\nprint(bonbons [[//]] 3)\nprint(bonbons [[%]] 3)', ['*', '+'], '// donne la part entière, % donne le reste.'),
    'py-1#y5',
  ], [
    E('Un film dure 135 minutes. Affiche : 2 h et 15 min', ['`// 60` donne les heures.', '`% 60` donne les minutes.'], 'film = 135\n', 'print(f"{film // 60} h et {film % 60} min")', 'film // 60, puis film % 60', ['2 h et 15 min']),
  ]),
]
