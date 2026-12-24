import { L, N, NA, Q, F, B, O, E, R, X, M } from './outils.js'
// Chapitre « Fonctions ».
export default [
  L('js-6', 'f( )', 'Créer une fonction', ['function', 'paramètre'], [
    NA('Donner un nom à un bout de code', 'function range des lignes sous un nom. Tu les relances en écrivant ce nom.', 'C’est une recette dans un cahier. L’écrire ne fait pas à manger : il faut l’appeler par son nom.\n\nPour la lancer, écris son nom suivi de parenthèses.', ['console.log("Ding")\nconsole.log("Dong")\nconsole.log("Ding")\nconsole.log("Dong")', 'Ding\nDong\nDing\nDong'], 'function sonner() {\n  console.log("Ding")\n  console.log("Dong")\n}\nsonner()\nsonner()', 'Ding\nDong\nDing\nDong', '`function sonner()` : j’écris la recette. Rien ne s’affiche encore.', '`sonner()` : je la lance.', 'Je la relance quand je veux.'),
    Q('Rien ne s’affiche. Pourquoi ?', ['Le texte est faux', 'La fonction n’est jamais lancée', 'Il manque const'], 1, 'On a écrit la recette, mais jamais dit saluer().', 'function saluer() {\n  console.log("Salut")\n}'),
    N('Lui donner quelque chose', 'Entre les parenthèses, la fonction reçoit une valeur.', 'Une machine à jus : tu mets une orange, elle fait du jus d’orange. Tu mets une pomme, elle fait du jus de pomme.\n\nCe qui entre s’appelle un paramètre.', 'function jus(fruit) {\n  console.log(`Jus de ${fruit}`)\n}\njus("pomme")\njus("poire")', 'Jus de pomme\nJus de poire', '`function jus(fruit)` : fruit est la boîte où arrive la valeur.', '`jus("pomme")` : ici, fruit vaut pomme.', '`jus("poire")` : là, fruit vaut poire.'),
    F('Complète pour afficher : Allô Ana', '[[function]] appeler(nom) {\n  console.log(`Allô ${nom}`)\n}\n[[appeler]]("Ana")', ['const', 'nom'], 'On crée la fonction, puis on la lance par son nom.'),
    E('Écris encourager(nom) : elle affiche « Allez Sam » pour "Sam". Lance-la avec "Sam".', ['Écris `function encourager(nom)`.', 'Dedans, affiche la phrase avec un trou.', 'Lance-la.'], '', 'function encourager(nom) {\n  console.log(`Allez ${nom}`)\n}\nencourager("Sam")', 'La dernière ligne est encourager("Sam").', ['Allez Sam', ['C’est une fonction', 'typeof encourager === "function"'], ['Elle se sert de ce qu’elle reçoit', /\$\{\s*\w+\s*\}|\+/]]),
  ], [
    E('Écris double(n) : elle affiche n fois 2. Lance-la avec 4, puis avec 10.', ['Dedans, affiche `n * 2`.', 'Lance-la deux fois.'], '', 'function double(n) {\n  console.log(n * 2)\n}\ndouble(4)\ndouble(10)', 'double(4), puis double(10)', ['8\n20', ['C’est une fonction', 'typeof double === "function"']]),
    E('Écris feu(couleur) : elle affiche "Passe" pour "vert", sinon "Stop". Essaie-la avec "rouge".', ['Pose la question dans la fonction.', 'Lance-la avec "rouge".'], '', 'function feu(couleur) {\n  if (couleur === "vert") {\n    console.log("Passe")\n  } else {\n    console.log("Stop")\n  }\n}\nfeu("rouge")', 'if (couleur === "vert")', ['Stop', ['C’est une fonction', 'typeof feu === "function"'], ['Passe est prévu', /Passe/]]),
    R('La fonction est écrite, mais jamais lancée. Lance-la pour afficher : Bonne nuit', ['Ajoute une ligne à la fin.', 'Écris son nom, puis des parenthèses.'], 'function dormir() {\n  console.log("Bonne nuit")\n}', 'function dormir() {\n  console.log("Bonne nuit")\n}\ndormir()', 'dormir()', ['Bonne nuit', ['La fonction est toujours là', /function\s+dormir/]], { but: 'lancer la fonction pour afficher Bonne nuit' }),
  ]),
  L('js-6b', 'return', 'Rendre un résultat', ['return', 'undefined'], [
    N('La fonction te rend quelque chose', 'return veut dire « voici le résultat ».', 'Au distributeur, tu mets une pièce et une canette sort. `return`, c’est la canette.\n\nAfficher, c’est montrer. Rendre, c’est donner : tu peux garder le résultat et t’en resservir.', 'function double(n) {\n  return n * 2\n}\nconst r = double(4)\nconsole.log(r + 1)', '9', '`return n * 2` : la fonction rend le calcul.', '`const r = double(4)` : on garde le résultat, 8.', 'On s’en sert ensuite : 8 plus 1.'),
    'js-6#x0', 'js-6#y0',
    N('Et si elle ne rend rien ?', 'undefined veut dire « il n’y a rien ici ».', 'La canette n’est pas sortie : tes mains sont vides. Tu verras souvent ce mot quand quelque chose a été oublié.', 'function double(n) {\n  n * 2\n}\nconsole.log(double(4))', 'undefined', 'Le calcul est fait, mais pas rendu : il manque `return`.', 'On récupère donc rien : undefined.'),
    'js-6#1', 'js-6#2',
    'js-6#4',
  ], ['js-6#y2', 'js-6#y4', 'js-6#3',
    E('Écris plusGrand(a, b) : elle rend le plus grand des deux.', ['Compare a et b.', 'Rends celui qui gagne.'], '', 'function plusGrand(a, b) {\n  return a > b ? a : b\n}\nconsole.log(plusGrand(3, 9))', 'a > b ? a : b', [['3 et 9 : 9', 'plusGrand(3, 9) === 9'], ['8 et 2 : 8', 'plusGrand(8, 2) === 8']]),
  ]),
  L('js-6c', '=>', 'La fonction courte', ['=>', 'valeur de secours'], [
    NA('Écrire une fonction en une ligne', 'La flèche => veut dire « donne ».', 'À gauche, ce qui entre. À droite, ce qui sort. `n => n * 2` se lit « n donne n fois 2 ».\n\nQuand tout tient sur une ligne, `return` est déjà compris.', ['function double(n) {\n  return n * 2\n}\nconsole.log(double(4))', '8'], 'const double = n => n * 2\nconsole.log(double(4))', '8', '`n` : ce qui entre.', '`=>` : donne.', '`n * 2` : ce qui sort, sans écrire `return`.'),
    Q('Que s’affiche-t-il ?', ['5', '7', 'n + 2'], 1, '5 entre, 5 + 2 sort.', 'const plus = n => n + 2\nconsole.log(plus(5))'),
    E('Écris triple avec une flèche : 5 donne 15.', ['Écris `const triple = n =>`.', 'À droite, le calcul.'], '', 'const triple = n => n * 3\nconsole.log(triple(5))', 'n => n * 3', [['5 donne 15', 'triple(5) === 15'], ['2 donne 6', 'triple(2) === 6'], ['Avec une flèche', /=>/]]),
    N('Une valeur si on ne donne rien', 'Un = dans les parenthèses donne une valeur de secours.', 'Au café, si tu ne dis rien, on te sert un expresso. Si tu demandes un thé, tu as un thé.', 'const servir = (boisson = "Café") => `Voici : ${boisson}`\nconsole.log(servir("Thé"))\nconsole.log(servir())', 'Voici : Thé\nVoici : Café', '`(boisson = "Café")` : Café est la valeur de secours.', '`servir("Thé")` : on a donné Thé, on l’utilise.', '`servir()` : on n’a rien donné, donc Café.'),
    F('Complète : sans rien donner, on dit « toi ».', 'const salut = (nom [[=]] "toi") [[=>]] `Salut ${nom}`\nconsole.log(salut())', ['return', '==='], '= donne la valeur de secours, => annonce le résultat.'),
    'js-6#x1',
  ], ['js-6#y3',
    E('Écris estPair avec une flèche : elle rend true pour 4 et false pour 7.', ['Prends le reste par 2.', 'Compare avec 0.'], '', 'const estPair = n => n % 2 === 0\nconsole.log(estPair(4))', 'n => n % 2 === 0', [['4 est pair', 'estPair(4) === true'], ['7 ne l’est pas', 'estPair(7) === false']]),
    E('Écris minutes(heures = 1) avec une flèche : 2 donne 120, et rien donne 60.', ['Donne 1 comme valeur de secours.', 'Multiplie par 60.'], '', 'const minutes = (heures = 1) => heures * 60\nconsole.log(minutes(2), minutes())', '(heures = 1) => heures * 60', [['2 donne 120', 'minutes(2) === 120'], ['Sans rien : 60', 'minutes() === 60']]),
  ]),
  L('js-6d', 'texte', 'Travailler un texte', ['.toUpperCase', '.split'], [
    N('Mettre en majuscules', '.toUpperCase( ) rend le texte en grandes lettres.', 'Comme la touche Majuscule du clavier, mais pour tout le texte d’un coup. Le texte de départ ne change pas : tu reçois une copie.', 'const mot = "merci"\nconsole.log(mot.toUpperCase())\nconsole.log(mot)', 'MERCI\nmerci', '`mot.toUpperCase()` : une copie en majuscules.', 'mot est toujours en petites lettres.'),
    'js-6#y1',
    N('Couper un texte en morceaux', '.split( ) coupe un texte et rend une liste.', 'Tu lui dis où couper, comme les pointillés sur une feuille. Ici, on coupe à chaque virgule.', 'const texte = "pain,lait,miel"\nconst liste = texte.split(",")\nconsole.log(liste)\nconsole.log(liste[0])', '["pain","lait","miel"]\npain', '`split(",")` : coupe à chaque virgule.', 'On obtient une vraie liste, avec ses numéros.'),
    Q('Que rend "a-b-c".split("-").length ?', ['1', '3', '5'], 1, 'On coupe aux tirets : trois morceaux.'),
    F('Complète pour récupérer le prénom.', 'const nom = "Ana Petit"\nconst morceaux = nom[[.split]](" ")\nconsole.log(morceaux[ [[0]] ])', ['.push', '1'], 'On coupe à l’espace, puis on prend le premier morceau.'),
    'js-6#y5',
  ], [
    E('Écris extension(fichier) : "photo.jpg" donne "jpg".', ['Coupe au point.', 'Prends le deuxième morceau.'], '', 'const extension = fichier => fichier.split(".")[1]\nconsole.log(extension("photo.jpg"))', 'split(".") puis [1]', [['photo.jpg donne jpg', 'extension("photo.jpg") === "jpg"'], ['film.mkv donne mkv', 'extension("film.mkv") === "mkv"']]),
    E('Écris initiale(nom) : "léa" donne "L".', ['La première lettre est `nom[0]`.', 'Mets-la en majuscule.'], '', 'const initiale = nom => nom[0].toUpperCase()\nconsole.log(initiale("léa"))', 'nom[0].toUpperCase()', [['léa donne L', 'initiale("léa") === "L"'], ['sam donne S', 'initiale("sam") === "S"']]),
    E('Affiche chaque mot de la phrase sur sa ligne, en majuscules.', ['Coupe aux espaces.', 'Fais une boucle.'], 'const phrase = "il fait beau"\n', 'for (const mot of phrase.split(" ")) {\n  console.log(mot.toUpperCase())\n}', 'for (const mot of phrase.split(" "))', 'IL\nFAIT\nBEAU'),
  ]),
]
