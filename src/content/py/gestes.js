import { L, N, NA, Q, F, B, O, E, R, X, M } from './outils.js'
// Chapitre « Machines plus souples ».
export default [
  L('py-9', 'while', 'Tant que…', ['while', '-='], [
    N('Répéter tant que c’est vrai', 'while veut dire « tant que ».', 'Tant que la baignoire n’est pas pleine, l’eau coule.\n\nAttention : si rien ne change dans la boucle, elle ne s’arrête jamais.', 'litres = 0\nwhile litres < 30:\n    litres += 10\n    print(litres)', '10\n20\n30', '`while litres < 30:` : encore de la place ?', '`litres += 10` : ça change à chaque tour.', 'À 30, on s’arrête.'),
    Q('Et si on oublie litres += 10 ?', ['La boucle ne s’arrête jamais', 'Rien ne s’affiche', 'Elle fait un seul tour'], 0, 'litres resterait à 0 : la question donnerait toujours oui.'),
    N('Enlever', '-= enlève à ce qu’il y a déjà.', 'Un compte à rebours de fusée. C’est le contraire de `+=`.', 'n = 3\nwhile n > 0:\n    print(n)\n    n -= 1\nprint("Décollage")', '3\n2\n1\nDécollage', '`n -= 1` : n perd 1 à chaque tour.', 'À 0, on sort de la boucle.'),
    F('Complète pour vider le verre, gorgée par gorgée.', 'verre = 20\n[[while]] verre > 0:\n    verre [[-=]] 5\nprint(verre)', ['if', '+='], 'On enlève 5 tant qu’il en reste.'),
    E('Avec while, affiche 10, 8, 6, 4, 2.', ['Tant que n est plus grand que 0.', 'Affiche n, puis enlève 2.'], 'n = 10\n', 'while n > 0:\n    print(n)\n    n -= 2', 'while n > 0:', ['10\n8\n6\n4\n2', ['Avec while', /while/]]),
  ]),
  L('py-9b', 'yield', 'Une chose à la fois', ['yield', 'list'], [
    N('Donner, puis faire une pause', 'yield donne une chose, attend, puis donne la suivante.', 'Un robinet te donne l’eau au fur et à mesure. Il ne verse pas toute la citerne d’un coup.', 'def repas():\n    yield "Entrée"\n    yield "Plat"\n    yield "Dessert"\n\nfor p in repas():\n    print(p)', 'Entrée\nPlat\nDessert', '`yield "Entrée"` : donne l’entrée, puis attends.', 'La boucle redemande : le plat arrive.'),
    'py-9#1',
    N('Tout récupérer', 'list( ) prend tout et en fait une liste.', 'Tu laisses couler le robinet dans un seau, puis tu regardes le seau.', 'def pairs(limite):\n    n = 0\n    while n < limite:\n        yield n\n        n += 2\n\nprint(list(pairs(7)))\nprint(list(range(3)))', '[0, 2, 4, 6]\n[0, 1, 2]', '`yield n` : donne n, puis avance de 2.', '`list( )` : récupère tout dans une liste.'),
    'py-9#y0', 'py-9#x0',
  ], ['py-9#y2']),
  L('py-9c', '[a:b]', 'Couper une liste', ['liste[a:b]', 'range avec un pas'], [
    N('Prendre un morceau', 'liste[0:2] prend du numéro 0 jusqu’avant le numéro 2.', 'Tu coupes une part dans un gâteau roulé : du premier trait au deuxième.', 'jours = ["lun", "mar", "mer", "jeu"]\nprint(jours[0:2])\nprint(jours[2:9])', "['lun', 'mar']\n['mer', 'jeu']", '`[0:2]` : les numéros 0 et 1.', '`[2:9]` : jusqu’au bout, même si 9 est trop loin.'),
    Q('Que donne [5, 6, 7, 8][1:3] ?', ['[5, 6, 7]', '[6, 7]', '[6, 7, 8]'], 1, 'Du numéro 1 jusqu’avant le numéro 3.'),
    N('Avancer par bonds', 'range(0, 10, 3) avance de 3 en 3.', 'Tu montes l’escalier trois marches à la fois.', 'print(list(range(0, 10, 3)))', '[0, 3, 6, 9]', '0 : le départ. 10 : la limite.', '3 : la taille du bond.'),
    F('Complète pour obtenir [0, 5, 10].', 'print([[list]](range(0, 11, [[5]])))', ['len', '3'], 'Le troisième nombre est la taille du bond.'),
    'py-9#4',
  ], [
    E('Écris debut(texte) : les 3 premières lettres, puis « … ». « Pioneer » donne « Pio… ».', ['Coupe avec `texte[0:3]`.', 'Colle « … » avec un texte `f`.'], '', 'def debut(texte):\n    return f"{texte[0:3]}…"\n\nprint(debut("Pioneer"))', 'texte[0:3]', ['Pio…', ['Marche avec un autre mot', 'debut("Cosmos") == "Cos…"']]),
  ]),
  L('py-9d', '*', 'Autant que tu veux', ['*nombres', 'sum'], [
    N('Une étoile pour tout prendre', '*noms accepte autant de choses que l’on veut.', 'Un sac ouvert à l’entrée d’une fête : chacun y dépose ce qu’il apporte.', 'def inviter(*noms):\n    print(len(noms), "invités")\n\ninviter("Ana")\ninviter("Tom", "Lou", "Max")', '1 invités\n3 invités', '`*noms` : range tout dans noms.', 'Une fois 1 nom, une fois 3.'),
    Q('On lance f(4, 5, 6) avec def f(*n). Que vaut n[1] ?', ['4', '5', '6'], 1, 'On compte à partir de 0.'),
    N('Additionner d’un coup', 'sum( ) additionne tous les nombres.', 'La touche « total » de la caisse.', 'prix = [4, 6, 10]\nprint(sum(prix))\nprint(sum(prix) / len(prix))', '20\n6.666666666666667', '`sum(prix)` : 4 + 6 + 10.', 'Divisé par le nombre de prix, on obtient la moyenne.'),
    F('Complète pour ajouter tous les temps donnés.', 'def duree([[*]]minutes):\n    return [[sum]](minutes)\nprint(duree(20, 45, 5))', ['f', 'len'], 'L’étoile accepte tout, sum additionne.'),
    'py-9#y1',
  ]),
  L('py-9e', '**', 'Des réglages avec un nom', ['**infos', '.join'], [
    N('Deux étoiles pour les réglages', '**infos range dans une fiche tout ce qui a un nom.', 'Au restaurant : « sauce à part, sans sel ». Chaque demande a un nom et une réponse.', 'def pizza(**choix):\n    print(len(choix), "réglages")\n    print(choix["taille"])\n\npizza(taille="grande", pate="fine")', '2 réglages\ngrande', '`taille="grande"` : un réglage qui a un nom.', '`choix` : une fiche avec tous les réglages.'),
    'py-9#y3',
    N('Coller des textes', '" - ".join(liste) colle les textes, avec ce signe entre chacun.', 'Tu enfiles des perles : entre deux perles, toujours le même nœud. C’est le contraire de `.split( )`.', 'noms = ["Ana", "Tom", "Lou"]\nprint(" et ".join(noms))', 'Ana et Tom et Lou', '`" et "` : ce que l’on met entre chaque nom.', '`.join(noms)` : colle toute la liste.'),
    F('Complète pour afficher « 2024/12/24 ».', 'date = ["2024", "12", "24"]\nprint([["/"]].[[join]](date))', ['","', 'split'], 'Le signe d’abord, puis .join avec la liste.'),
    E('Écris journal(*mots, **options) : elle colle les mots avec options["sep"], ou un espace si sep manque.', ['Lis le réglage avec `options.get("sep", " ")`.', 'Colle avec `.join(mots)`.'], '', 'def journal(*mots, **options):\n    sep = options.get("sep", " ")\n    return sep.join(mots)\n\nprint(journal("disque", "plein", sep=" : "))', 'options.get("sep", " ")', ['disque : plein', ['Sans réglage : un espace', 'journal("a", "b") == "a b"']]),
  ]),
  L('py-9f', 'is None', 'Le piège de la liste', ['la liste partagée', 'is None'], [
    N('Le piège', 'Une liste écrite dans def est créée une seule fois, et partagée.', 'Un panier laissé à l’entrée du magasin : le deuxième client y trouve les courses du premier.', 'def remplir(objet, sac=[]):\n    sac.append(objet)\n    return sac\n\nprint(remplir("carte"))\nprint(remplir("gourde"))', "['carte']\n['carte', 'gourde']", '`sac=[]` : ce panier est créé une fois pour toutes.', 'La deuxième fois, la carte est encore dedans.'),
    'py-9#3',
    N('Est-ce rien ?', 'x is None demande « est-ce que c’est rien ? ».', 'Pour éviter le piège, on dit « pas de panier ». Et s’il n’y a pas de panier, on en prend un neuf.', 'def remplir(objet, sac=None):\n    if sac is None:\n        sac = []\n    sac.append(objet)\n    return sac\n\nprint(remplir("carte"))\nprint(remplir("gourde"))', "['carte']\n['gourde']", '`sac=None` : pas de panier.', '`if sac is None:` : alors, un panier neuf.'),
    F('Complète : la réponse est vide, on affiche « Rien ».', 'reponse = [[None]]\nif reponse [[is]] None:\n    print("Rien")', ['0', 'in'], 'is None demande si la boîte est vide.'),
    'py-9#y4',
  ]),
]
