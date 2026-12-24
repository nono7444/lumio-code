import { L, N, NA, Q, F, B, O, E, R, X, M } from './outils.js'
// Chapitre « Fonctions avancées ».
export default [
  L('js-10', 'mémoire', 'Une fonction qui se souvient', ['fonction rendue'], [
    N('Une fonction qui fabrique une fonction', 'Une fonction peut rendre une autre fonction, prête à servir.', 'Une fabrique de tampons encreurs : tu choisis le texte, et on te donne un tampon qui l’imprime.', 'function multiplier(par) {\n  return n => n * par\n}\nconst double = multiplier(2)\nconsole.log(double(5), double(10))', '10 20', '`multiplier(2)` rend une nouvelle fonction.', 'Cette fonction se souvient que par vaut 2.', 'On la garde dans double, et on s’en sert.'),
    Q('const triple = multiplier(3). Que vaut triple(4) ?', ['7', '12', '34'], 1, 'triple se souvient de 3 : 4 fois 3 fait 12.'),
    N('Garder un compte secret', 'La fonction rendue garde ses boîtes, même après.', 'Chaque compteur a sa propre mémoire, dans sa poche. Personne d’autre ne peut y toucher.\n\nLes informaticiens appellent ça une fermeture.', 'function compteur() {\n  let n = 0\n  return () => {\n    n++\n    return n\n  }\n}\nconst a = compteur()\na()\nconsole.log(a())\nconst b = compteur()\nconsole.log(b())', '2\n1', '`let n = 0` : la mémoire, créée à chaque `compteur()`.', 'a a été appelé deux fois : 2.', 'b a sa propre mémoire : 1.'),
    F('Complète : saluer rend une fonction qui se souvient du mot.', 'function saluer(mot) {\n  [[return]] nom [[=>]] `${mot} ${nom}`\n}\nconsole.log(saluer("Salut")("Ana"))', ['const', '='], 'On rend une fonction écrite avec une flèche.'),
    'js-10#y2',
  ], ['js-10#y3']),
  L('js-10b', 'reduce', 'Tout résumer en une valeur', ['.reduce'], [
    NA('Une boule de neige', 'reduce passe sur la liste en portant un résultat qui grossit.', 'Tu roules une boule de neige : à chaque pas, elle ramasse un peu plus. À la fin, il reste une seule boule.\n\n`acc` est la boule, `n` ce qu’elle ramasse. Le 0 à la fin est la taille de départ.', ['const prix = [3, 12, 5]\nlet total = 0\nfor (const p of prix) {\n  total += p\n}\nconsole.log(total)', '20'], 'const prix = [3, 12, 5]\nconst total = prix.reduce((acc, p) => acc + p, 0)\nconsole.log(total)', '20', 'On part de 0.', '`acc + p` : la boule plus le prix, à chaque tour.', 'Tour 1 : 3. Tour 2 : 15. Tour 3 : 20.'),
    'js-10#2',
    X('js-10#3', { code: 'const t = [1, 2].reduce((acc, n) => {\n  [...acc, n * 2]\n}, [])\nconsole.log(t)', why: 'Avec des accolades, il faut un return devant [...acc, n * 2] pour porter le résultat au tour suivant.' }),
    F('Complète pour multiplier tous les nombres : 2 × 3 × 4.', 'const produit = [2, 3, 4][[.reduce]]((acc, n) => acc * n, [[1]])\nconsole.log(produit)', ['.map', '0'], 'On part de 1 : en partant de 0, tout ferait 0.'),
    'js-10#x0',
  ], ['js-10#y0', 'js-10#y4']),
  L('js-10c', 'compter', 'Compter par groupe', ['compter avec .reduce'], [
    N('Une boîte par sorte', 'On part d’une fiche vide, et on ajoute 1 à la bonne ligne.', 'Tu tries des pièces : un tas par valeur. À chaque pièce, tu ajoutes 1 au bon tas. Si le tas n’existe pas encore, il commence à 0.', 'const genres = ["SF", "Action", "SF"]\nconst combien = genres.reduce((acc, g) => {\n  acc[g] = (acc[g] ?? 0) + 1\n  return acc\n}, {})\nconsole.log(combien)', '{ "SF": 2, "Action": 1 }', '`{}` à la fin : la fiche vide de départ.', '`acc[g] ?? 0` : le nombre déjà compté, ou 0.', '`return acc` : on passe la fiche au tour suivant.'),
    Q('Pourquoi écrire ?? 0 ?', ['Pour aller plus vite', 'Parce que la ligne n’existe pas la première fois', 'Pour finir à 0'], 1, 'La première fois, acc[g] vaut undefined. Il faut partir de 0.'),
    B('Ce code s’arrête au deuxième tour : acc est devenu undefined. Quelle ligne réparer ?', 'const n = ["a", "b"].reduce((acc, x) => {\n  acc[x] = 1\n  return acc\n}, {})\nconsole.log(n)', 'return acc', 'acc', 'Sans return, la fiche n’est pas passée au tour suivant.'),
    'js-10#y1',
  ], [
    E('Compte les lettres du mot : lettres doit devenir { a: 3, n: 2, … } pour "ananas".', ['Fais une liste de lettres avec `split("")`.', 'Compte avec `reduce`.'], 'const mot = "ananas"\n', 'const lettres = mot.split("").reduce((acc, l) => {\n  acc[l] = (acc[l] ?? 0) + 1\n  return acc\n}, {})\nconsole.log(lettres)', 'mot.split("").reduce(…, {})', [['3 fois a', 'lettres.a === 3'], ['2 fois n', 'lettres.n === 2'], ['1 fois s', 'lettres.s === 1']]),
    E('Additionne les tailles par dossier : poids doit devenir { films: 7, séries: 4 }.', ['Pars d’une fiche vide.', 'Ajoute `f.go` à la bonne ligne.'], 'const fichiers = [{ dossier: "films", go: 5 }, { dossier: "séries", go: 4 }, { dossier: "films", go: 2 }]\n', 'const poids = fichiers.reduce((acc, f) => {\n  acc[f.dossier] = (acc[f.dossier] ?? 0) + f.go\n  return acc\n}, {})\nconsole.log(poids)', '(acc[f.dossier] ?? 0) + f.go', [['films : 7', 'poids.films === 7'], ['séries : 4', 'poids["séries"] === 4']]),
  ]),
  L('js-10d', 'Map', 'Un carnet', ['Map et .set', '.get'], [
    N('Écrire dans un carnet', 'new Map() crée un carnet vide. .set y note quelque chose.', 'Dans un répertoire, chaque numéro est noté à côté d’un nom. Avec une `Map`, tu notes une valeur à côté d’une clé, et la clé peut être n’importe quoi : un texte, un nombre…', 'const carnet = new Map()\ncarnet.set("Ana", "06 11")\ncarnet.set("Tom", "06 22")\nconsole.log(carnet.size)', '2', '`new Map()` : un carnet vide.', '`.set("Ana", "06 11")` : à côté de Ana, je note 06 11.', '`.size` : combien de lignes il y a.'),
    O('Range le code pour afficher 1.', 'const stock = new Map()\nstock.set("vis", 40)\nconsole.log(stock.size)', 'On crée le carnet, on note, on compte.', '1'),
    N('Relire le carnet', '.get retrouve ce qui est noté à côté d’une clé.', 'Tu cherches Ana, tu lis son numéro. Si le nom n’y est pas, tu reçois undefined.', 'const carnet = new Map()\ncarnet.set("Ana", "06 11")\nconsole.log(carnet.get("Ana"))\nconsole.log(carnet.get("Lou"))', '06 11\nundefined', '`.get("Ana")` : ce qui est noté pour Ana.', 'Lou n’est pas dans le carnet.'),
    F('Complète : note 12 pour « pain », puis relis-le.', 'const prix = new Map()\nprix[[.set]]("pain", 12)\nconsole.log(prix[[.get]]("pain"))', ['.push', '.find'], 'set écrit, get lit.'),
    E('Crée un carnet ages. Note Ana : 9 et Tom : 10. Affiche l’âge de Tom.', ['Crée-le avec `new Map()`.', 'Deux `.set`, puis un `.get`.'], '', 'const ages = new Map()\nages.set("Ana", 9)\nages.set("Tom", 10)\nconsole.log(ages.get("Tom"))', 'ages.get("Tom")', ['10', ['Ana est notée aussi', 'ages.get("Ana") === 9']]),
  ], [
    E('Ajoute 1 au nombre noté pour "vues", puis affiche-le.', ['Lis l’ancien nombre avec `get`.', 'Note le nouveau avec `set`.'], 'const compte = new Map()\ncompte.set("vues", 4)\n', 'compte.set("vues", compte.get("vues") + 1)\nconsole.log(compte.get("vues"))', 'compte.get("vues") + 1', ['5', ['Le carnet est à jour', 'compte.get("vues") === 5']]),
  ]),
  L('js-10e', 'mémo', 'Ne pas refaire deux fois', ['.has', 'mémoriser'], [
    N('Est-ce déjà noté ?', '.has répond true si la clé est dans le carnet.', 'Avant de noter un numéro, tu regardes si le nom y est déjà.', 'const carnet = new Map()\ncarnet.set("Ana", "06 11")\nconsole.log(carnet.has("Ana"), carnet.has("Lou"))', 'true false', 'Ana est notée : true.', 'Lou ne l’est pas : false.'),
    Q('Comment savoir si "Tom" n’est PAS dans le carnet ?', ['carnet.has("Tom")', '!carnet.has("Tom")', 'carnet.set("Tom")'], 1, 'Le signe ! prend le contraire de la réponse.'),
    N('Garder les réponses déjà calculées', 'On calcule une fois, on note, et on relit ensuite.', 'On te demande 17 × 23. Tu calcules, tu notes la réponse. Si on te redemande, tu lis ton carnet au lieu de recalculer.', 'const vus = new Map()\nfunction carre(n) {\n  if (!vus.has(n)) {\n    console.log("Je calcule")\n    vus.set(n, n * n)\n  }\n  return vus.get(n)\n}\nconsole.log(carre(4))\nconsole.log(carre(4))', 'Je calcule\n16\n16', 'Première fois : pas dans le carnet, on calcule et on note.', 'Deuxième fois : on relit seulement.'),
    O('Range la fonction : on calcule seulement si ce n’est pas noté.', 'const vus = new Map()\nfunction double(n) {\n  if (!vus.has(n)) vus.set(n, n * 2)\n  return vus.get(n)\n}\nconsole.log(double(3))', 'On vérifie et on note d’abord, on rend ensuite.', '6'),
    'js-10#4',
  ], [
    E('Écris sansDoublon(liste) : chaque mot une seule fois, dans l’ordre.', ['Garde un carnet des mots déjà vus.', 'Garde un mot seulement s’il n’y est pas.', 'Note-le.'], '', 'function sansDoublon(liste) {\n  const vus = new Map()\n  const garde = []\n  for (const mot of liste) {\n    if (!vus.has(mot)) {\n      vus.set(mot, true)\n      garde.push(mot)\n    }\n  }\n  return garde\n}\nconsole.log(sansDoublon(["a", "b", "a"]))', 'if (!vus.has(mot))', ['["a","b"]', ['Sans rien en double', 'sansDoublon(["x", "y"]).length === 2']]),
  ]),
]
