import { L, N, NA, Q, F, B, O, E, R, X, M } from './outils.js'
// Chapitre « Textes et commandes ».
export default [
  L('py-3', '.replace', 'Nettoyer un texte', ['.replace', '.lower'], [
    N('Remplacer un morceau', 'replace veut dire « remplace ceci par cela ».', 'Un correcteur et un stylo : tu effaces un morceau, et tu écris autre chose à la place.\n\nSi tu mets `""`, tu n’écris rien : le morceau disparaît.', 'nom = "Big.Buck.Bunny.mkv"\nnom = nom.replace(".mkv", "")\nprint(nom)\nprint(nom.replace(".", " "))', 'Big.Buck.Bunny\nBig Buck Bunny', '`replace(".mkv", "")` : .mkv disparaît.', '`replace(".", " ")` : chaque point devient un espace.'),
    F('Complète pour afficher « 10,50 ».', 'prix = "10.50"\nprint(prix.[[replace]](".", [[","]]))', ['append', '"."'], 'On remplace le point par une virgule.'),
    N('Tout en petites lettres', '.lower( ) enlève les majuscules.', 'Pour chercher un film, peu importe si tu tapes SINTEL ou Sintel : on met tout en petit avant de comparer.', 'saisie = "SINTEL"\nprint(saisie.lower())', 'sintel', '`saisie.lower()` : la même chose, en minuscules.'),
    Q('Que s’affiche-t-il ?', ['mon-sac', 'Mon-Sac', 'mon sac'], 0, 'D’abord les minuscules, puis l’espace devient un tiret.', 'print("Mon Sac".lower().replace(" ", "-"))'),
    E('Affiche fichier en minuscules, sans « .JPG ».', ['Enlève ".JPG" avec `.replace( )`.', 'Mets en petit avec `.lower( )`.'], 'fichier = "VACANCES.JPG"\n', 'print(fichier.replace(".JPG", "").lower())', 'fichier.replace(".JPG", "")', ['vacances']),
  ]),
  L('py-3b', '.strip', 'Crier et nettoyer les bords', ['.upper', '.strip'], [
    N('Tout en majuscules', '.upper( ) fait le contraire de .lower( ).', 'C’est la touche « verrouillage majuscules » du clavier.', 'mot = "stop"\nprint(mot.upper())', 'STOP', '`mot.upper()` : tout en grand.'),
    F('Complète pour afficher « ATTENTION ».', 'mot = "attention"\nprint(mot.[[upper]]())', ['lower', 'len'], 'upper met en majuscules.'),
    N('Enlever les espaces au bord', '.strip( ) enlève les espaces au début et à la fin.', 'Tu coupes les bords vides d’une photo. Ce qui est au milieu ne bouge pas.\n\nTrès utile quand quelqu’un a tapé un espace de trop.', 'nom = "  Ana Lou  "\nprint(len(nom))\nprint(nom.strip())\nprint(len(nom.strip()))', '11\nAna Lou\n7', 'Avec les espaces : 11 signes.', '`nom.strip()` : les bords sont propres. L’espace du milieu reste.'),
    Q('Que vaut " oui ".strip() ?', ['"oui"', '" oui"', '"o u i"'], 0, 'Les espaces du début et de la fin partent.'),
    E('Affiche ville sans les espaces du bord, en majuscules.', ['Nettoie avec `.strip( )`.', 'Mets en grand avec `.upper( )`.'], 'ville = "  lyon "\n', 'print(ville.strip().upper())', 'ville.strip().upper()', ['LYON', ['Avec strip', /\.strip\(/]]),
  ]),
  L('py-3c', 'def', 'Ta propre commande', ['def', 'return'], [
    N('Fabriquer une machine', 'def fabrique une commande à toi.', 'Tu écris une recette sur une fiche. Rien ne cuit tant que tu ne la lances pas. Ensuite, tu la refais quand tu veux.', 'def saluer(nom):\n    print("Salut", nom)\n\nsaluer("Ana")\nsaluer("Tom")', 'Salut Ana\nSalut Tom', '`def saluer(nom):` : la recette, qui attend un nom.', '`saluer("Ana")` : on la lance avec Ana.'),
    Q('Que se passe-t-il si on n’écrit jamais saluer("Ana") ?', ['Elle se lance toute seule', 'Rien ne s’affiche', 'Python refuse le code'], 1, 'La recette est écrite, mais personne ne la cuisine.'),
    N('Rendre une réponse', 'return veut dire « voici la réponse ».', 'Un distributeur : tu mets une pièce, il te rend une boisson. Tu en fais ce que tu veux après.', 'def double(n):\n    return n * 2\n\nr = double(4)\nprint(r + 1)', '9', '`return n * 2` : la machine rend 8.', 'On range 8 dans r, puis on ajoute 1.'),
    'py-3#x1', 'py-3#y5', 'py-3#y0', 'py-3#5',
  ], ['py-3#y3', 'py-3#y4']),
  L('py-3d', '.split', 'Couper un texte', ['.split', 'liste[-1]'], [
    N('Couper en morceaux', '.split(".") coupe à chaque point et donne une liste.', 'Une baguette que tu coupes à chaque trait. Tu obtiens des morceaux, dans l’ordre.', 'nom = "sintel.2010.mkv"\nmorceaux = nom.split(".")\nprint(morceaux)\nprint(morceaux[0])', "['sintel', '2010', 'mkv']\nsintel", '`nom.split(".")` : on coupe à chaque point.', 'Le résultat est une liste de trois textes.'),
    E('Affiche combien il y a de mots dans la phrase.', ['Coupe à chaque espace.', 'Compte avec `len( )`.'], 'phrase = "le chat dort au soleil"\n', 'print(len(phrase.split(" ")))', 'phrase.split(" ")', ['5', ['Avec split', /\.split\(/]]),
    N('Le dernier', '[-1] prend la dernière chose de la liste.', 'Tu regardes la file en partant de la fin. Pas besoin de savoir combien de personnes attendent.', 'notes = [12, 9, 17]\nprint(notes[-1])\nprint(notes[-2])', '17\n9', '`[-1]` : la dernière.', '`[-2]` : l’avant-dernière.'),
    'py-3#3', 'py-3#4',
  ], [
    E('Écris nom_de_famille(complet) : « Ana Morel » donne « Morel ».', ['Coupe à l’espace.', 'Rends le dernier morceau.'], '', 'def nom_de_famille(complet):\n    return complet.split(" ")[-1]\n\nprint(nom_de_famille("Ana Morel"))', 'complet.split(" ")[-1]', ['Morel', ['Marche avec trois mots', 'nom_de_famille("Lou de Lys") == "Lys"']]),
  ]),
  L('py-3e', 'in', 'Vrai ou faux', ['.endswith', 'in'], [
    N('Comment ça finit ?', '.endswith( ) demande « est-ce que ça finit par… ? ».', 'La réponse est `True` (vrai) ou `False` (faux). C’est l’interrupteur de Python : allumé ou éteint.', 'nom = "sintel.mkv"\nprint(nom.endswith(".mkv"))\nprint(nom.endswith(".srt"))\nvu = True\nprint(vu)', 'True\nFalse\nTrue', 'Ça finit par .mkv : vrai.', 'Ça ne finit pas par .srt : faux.', '`vu = True` : on peut aussi ranger vrai dans une boîte.'),
    F('Complète : est-ce un sous-titre ?', 'def est_sous_titre(nom):\n    return nom.[[endswith]](".srt")\nprint(est_sous_titre("film.srt"))', ['split', 'replace'], 'endswith répond vrai ou faux.'),
    N('Est-ce dedans ?', 'in demande « est-ce que c’est dedans ? ».', 'Tu cherches tes clés dans ton sac : elles y sont, ou pas. Ça marche dans un texte et dans une liste.', 'print("chat" in "un chat noir")\nprint("sel" in ["poivre", "sucre"])', 'True\nFalse', '« chat » se trouve dans la phrase.', '« sel » n’est pas dans la liste.'),
    'py-3#1', 'py-3#x0',
  ], [
    E('Affiche « Invitée » si Lou est dans la liste, sinon « Inconnue ».', ['Teste avec `in`.', 'Ajoute `else:`.'], 'invites = ["Ana", "Tom", "Lou"]\n', 'if "Lou" in invites:\n    print("Invitée")\nelse:\n    print("Inconnue")', 'if "Lou" in invites:', ['Invitée', ['Avec in', /if\s.*\sin\s/]]),
  ]),
  L('py-3f', 'or', 'L’un ou l’autre', ['or', 'valeur de secours'], [
    N('L’un ou l’autre', 'or veut dire « ou ». Un seul oui suffit.', 'Pour payer, il faut une carte ou des billets. Un des deux suffit.', 'jour = "dimanche"\nprint(jour == "samedi" or jour == "dimanche")', 'True', 'Samedi ? Non.', 'Dimanche ? Oui. Un seul oui suffit.'),
    Q('Que vaut 3 > 5 or 8 > 5 ?', ['True', 'False'], 0, '8 est plus grand que 5 : un oui suffit.'),
    'py-3#y1',
    N('Une valeur de secours', 'def saluer(nom="toi") : si on ne donne rien, nom vaut "toi".', 'Au café, si tu ne précises pas, on te sert un café normal.', 'def cafe(taille="normal"):\n    return f"Un café {taille}"\n\nprint(cafe("long"))\nprint(cafe())', 'Un café long\nUn café normal', '`cafe("long")` : on a précisé.', '`cafe()` : rien, donc la valeur de secours.'),
    F('Complète : sans rien préciser, on répète 2 fois.', 'def bip(fois[[=2]]):\n    for n in range([[fois]]):\n        print("Bip")\nbip()', ['=="2"', '"fois"'], 'La valeur de secours s’écrit après un seul signe =.'),
    'py-3#y2',
  ]),
  L('py-3g', 'and', 'Les deux, ou le contraire', ['and', 'not'], [
    N('Les deux à la fois', 'and veut dire « et ». Il faut deux oui.', 'Pour entrer au cinéma, il faut un billet et avoir l’âge. S’il en manque un, tu restes dehors.', 'age = 20\nbillet = False\nprint(age >= 18 and billet)\nbillet = True\nprint(age >= 18 and billet)', 'False\nTrue', 'L’âge est bon, mais pas de billet : non.', 'Avec le billet, les deux sont bons : oui.'),
    F('Complète : on peut partir s’il fait beau et si on a le temps.', 'beau = True\ntemps = False\nif beau [[and]] temps:\n    print("On part")\n[[else]]:\n    print("On reste")', ['or', 'in'], 'Avec and, il faut les deux. Ici le temps manque.'),
    N('Le contraire', 'not veut dire « pas ». Il inverse la réponse.', 'Tu retournes une pièce : pile devient face.', 'vu = False\nprint(not vu)\nif not vu:\n    print("À regarder")', 'True\nÀ regarder', '`not vu` : pas vu. C’est vrai.'),
    Q('Que vaut "a" not in ["a", "b"] ?', ['True', 'False'], 1, 'a est dans la liste, donc « pas dedans » est faux.'),
    E('Écris a_payer(age, abonne) : vrai si la personne a 12 ans ou plus et n’est pas abonnée.', ['Teste l’âge avec `>=`.', 'Relie avec `and`, puis `not abonne`.'], '', 'def a_payer(age, abonne):\n    return age >= 12 and not abonne\n\nprint(a_payer(20, False))', 'age >= 12 and not abonne', ['True', ['Un abonné ne paie pas', 'a_payer(20, True) == False'], ['Un enfant non plus', 'a_payer(8, False) == False']]),
  ]),
]
