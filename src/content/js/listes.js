import { L, N, NA, Q, F, B, O, E, R, X, M } from './outils.js'
// Chapitre « Listes et boucles ».
export default [
  L('js-4', '[ ]', 'Faire une liste', ['[ ]', '[0]'], [
    N('Plusieurs choses dans une seule boîte', 'Une liste s’écrit entre crochets, avec des virgules.', 'Au lieu d’une boîte par course, tu gardes une seule liste de courses.\n\nLes informaticiens appellent ça un tableau.', 'const courses = ["Pain", "Lait", "Miel"]\nconsole.log(courses)', '["Pain","Lait","Miel"]', '`[` ouvre la liste, `]` la ferme.', 'Une virgule sépare chaque chose.'),
    B('Cette liste est mal écrite. Quelle ligne corriger ?', 'const eleve = "Léa"\nconst notes = [12, 15, 9]\nconsole.log(eleve, notes)', 'const notes = [12, 15, 9]', 'const notes = [12, 15, 9', 'Le crochet qui ferme la liste a été oublié.'),
    N('Prendre une chose de la liste', 'Chaque chose a un numéro, et on compte à partir de 0.', 'Attention au piège : la première porte le numéro 0, la deuxième le numéro 1. Comme dans un immeuble, on commence au rez-de-chaussée.', 'const courses = ["Pain", "Lait", "Miel"]\nconsole.log(courses[0])\nconsole.log(courses[2])', 'Pain\nMiel', '`courses[0]` : la première chose.', '`courses[2]` : la troisième.'),
    X('js-4#1', { opts: ['"Akira"', '"Heat"', '"Dune"'] }),
    F('Complète pour afficher le premier jour.', 'const jours = ["lundi", "mardi"]\nconsole.log(jours[ [[0]] ])', ['1', '2', 'lundi'], 'Le premier porte le numéro 0.'),
    E('Crée la liste fruits : "Pomme", "Poire", "Kiwi". Affiche seulement Poire.', ['Écris la liste entre crochets.', 'Poire est deuxième : quel est son numéro ?'], '', 'const fruits = ["Pomme", "Poire", "Kiwi"]\nconsole.log(fruits[1])', 'fruits[1]', ['Poire', ['Pris dans la liste', /fruits\s*\[/]]),
  ], [
    E('Affiche la première et la troisième couleur, sur la même ligne.', ['La première a le numéro 0.', 'La troisième a le numéro 2.'], 'const couleurs = ["Rouge", "Vert", "Bleu"]\n', 'console.log(couleurs[0], couleurs[2])', 'couleurs[0], puis couleurs[2]', ['Rouge Bleu', ['Prises dans la liste', /couleurs\s*\[/]]),
    E('Additionne les deux nombres de la liste, puis affiche le résultat.', ['Prends le numéro 0 et le numéro 1.', 'Additionne-les.'], 'const prix = [12, 30]\n', 'console.log(prix[0] + prix[1])', 'prix[0] + prix[1]', ['42', ['Pris dans la liste', /prix\s*\[/]]),
    R('Ce code doit afficher Lune, la première. Il affiche Mars. Répare.', ['On compte à partir de 0.'], 'const astres = ["Lune", "Mars"]\nconsole.log(astres[1])', 'const astres = ["Lune", "Mars"]\nconsole.log(astres[0])', 'La première porte le numéro 0.', ['Lune', ['Pris dans la liste', /astres\s*\[/]], { but: 'afficher la première chose de la liste, Lune' }),
  ]),
  L('js-4b', 'push', 'Ajouter et compter', ['.push', '.length'], [
    NA('Ajouter à la fin', '.push met une chose de plus au bout de la liste.', '« Push » veut dire pousser : tu pousses la nouvelle chose à la fin de la file.', ['const file = ["Léa", "Sam"]\nconsole.log(file)', '["Léa","Sam"]'], 'const file = ["Léa", "Sam"]\nfile.push("Zoé")\nconsole.log(file)', '["Léa","Sam","Zoé"]', '`file.push("Zoé")` : Zoé se met au bout.', 'La liste a une personne de plus.'),
    O('Range le code pour afficher ["Thé","Café"].', 'const menu = ["Thé"]\nmenu.push("Café")\nconsole.log(menu)', 'On crée la liste, on ajoute, puis on affiche.', '["Thé","Café"]'),
    N('Combien il y en a', '.length donne le nombre de choses.', '« Length » veut dire longueur. Pas de parenthèses ici : tu lis une information, tu ne donnes pas d’ordre.', 'const file = ["Léa", "Sam", "Zoé"]\nconsole.log(file.length)', '3', 'Il y a trois personnes dans la file.'),
    Q('Que s’affiche-t-il ?', ['1', '2', '3'], 1, 'La liste avait une chose, on en a ajouté une.', 'const sac = ["Livre"]\nsac.push("Trousse")\nconsole.log(sac.length)'),
    'js-4#x0', 'js-4#y3',
  ], ['js-4#y5',
    E('S’il y a plus de 2 invités, affiche "Grande table". Sinon, "Petite table".', ['Compare `invites.length` avec 2.'], 'const invites = ["Ana", "Tom", "Lou"]\n', 'if (invites.length > 2) {\n  console.log("Grande table")\n} else {\n  console.log("Petite table")\n}', 'invites.length > 2', ['Grande table', ['La liste est comptée', /invites\.length/], ['Petite table est prévu', /Petite table/]]),
    R('Ce code s’arrête : .length n’est pas un ordre. Répare la deuxième ligne.', ['Regarde les parenthèses après length.'], 'const pas = [1, 2, 3, 4]\nconsole.log(pas.length())', 'const pas = [1, 2, 3, 4]\nconsole.log(pas.length)', '.length s’écrit sans parenthèses.', ['4', ['Avec .length', /pas\.length/]], { but: 'afficher combien il y a de nombres : 4' }),
  ]),
  L('js-4c', 'for', 'Répéter pour chacun', ['for…of'], [
    NA('Faire la même chose pour chacun', 'for veut dire « pour chaque chose de la liste, fais ceci ».', 'Le facteur a un tas de lettres. Il les prend une par une, et fait la même chose à chaque fois.\n\nCette répétition s’appelle une boucle.', ['const amis = ["Léa", "Sam"]\nconsole.log(amis[0])\nconsole.log(amis[1])', 'Léa\nSam'], 'const amis = ["Léa", "Sam"]\nfor (const ami of amis) {\n  console.log(ami)\n}', 'Léa\nSam', '`for (const ami of amis)` : prends chaque ami, l’un après l’autre.', 'Au premier tour, ami vaut Léa. Au deuxième, Sam.', 'Ça marche aussi avec cent amis, sans rien écrire de plus.'),
    'js-4#3',
    Q('Combien de lignes ce code affiche-t-il ?', ['1', '3', '4'], 1, 'Un tour par chose de la liste, donc trois lignes.', 'for (const n of [5, 6, 7]) {\n  console.log(n * 2)\n}'),
    O('Range le code pour afficher chaque plat, puis Bon appétit.', 'const plats = ["Soupe", "Tarte"]\nfor (const plat of plats) {\n  console.log(plat)\n}\nconsole.log("Bon appétit")', 'Bon appétit est après la boucle : il ne s’affiche qu’une fois.', 'Soupe\nTarte\nBon appétit'),
    'js-4#y0',
  ], [
    E('Affiche seulement les notes au-dessus de 10.', ['Prends chaque note avec `for`.', 'Dans la boucle, pose la question avec `if`.'], 'const notes = [8, 14, 17]\n', 'for (const note of notes) {\n  if (note > 10) {\n    console.log(note)\n  }\n}', 'Un if dans la boucle.', ['14\n17', ['Avec une boucle', /for\s*\(/]]),
    E('Affiche chaque prix suivi de € : 3 €, puis 5 €.', ['Prends chaque prix.', 'Écris-le dans une phrase à trou.'], 'const prix = [3, 5]\n', 'for (const p of prix) {\n  console.log(`${p} €`)\n}', '`${p} €`', ['3 €\n5 €', ['Avec une boucle', /for\s*\(/]]),
    R('Ce code affiche deux fois toute la liste au lieu de chaque nom. Répare la ligne dans la boucle.', ['Que contient `nom` ?', 'Que contient `noms` ?'], 'const noms = ["Ana", "Tom"]\nfor (const nom of noms) {\n  console.log(noms)\n}', 'const noms = ["Ana", "Tom"]\nfor (const nom of noms) {\n  console.log(nom)\n}', 'noms est la liste, nom est celui du tour en cours.', 'Ana\nTom', { but: 'afficher Ana, puis Tom' }),
  ]),
  L('js-4d', '+=', 'Faire un total', ['+=', '-='], [
    NA('Ajouter à ce qu’il y a déjà', 'total += 5 veut dire « ajoute 5 à total ».', 'C’est le compteur de la caisse : chaque article s’ajoute à la somme d’avant.', ['let total = 10\ntotal = total + 5\nconsole.log(total)', '15'], 'let total = 10\ntotal += 5\nconsole.log(total)', '15', '`total += 5` fait la même chose que `total = total + 5`, en plus court.'),
    N('Un total avec une boucle', 'On part de 0, et on ajoute chaque chose.', 'La caissière remet la caisse à zéro, puis passe tes articles un par un.', 'const durees = [10, 20, 5]\nlet total = 0\nfor (const d of durees) {\n  total += d\n}\nconsole.log(total)', '35', '`let total = 0` : on part de zéro.', '`total += d` : à chaque tour, on ajoute.', 'On affiche une seule fois, après la boucle.'),
    'js-4#4', 'js-4#y1',
    N('Enlever de ce qu’il y a déjà', 'vies -= 1 veut dire « enlève 1 à vies ».', 'Dans un jeu, tu perds une vie : le compteur descend.', 'let vies = 3\nvies -= 1\nconsole.log(vies)', '2', '`vies -= 1` enlève 1.'),
    F('Tu as 20 €. Tu gagnes 10 €, puis tu dépenses 8 €. Complète.', 'let argent = 20\nargent [[+=]] 10\nargent [[-=]] 8\nconsole.log(argent)', ['===', '*'], '+= ajoute, -= enlève.'),
    E('Pars de 100. Enlève chaque dépense dans une boucle, puis affiche ce qu’il reste.', ['Prends chaque dépense.', 'Enlève-la avec `-=`.', 'Affiche après la boucle.'], 'let reste = 100\nconst depenses = [30, 12, 8]\n', 'for (const d of depenses) {\n  reste -= d\n}\nconsole.log(reste)', 'reste -= d', ['50', ['Avec une boucle', /for\s*\(/]]),
  ], ['js-4#y4', 'js-4#x1',
    E('Calcule la moyenne des trois notes et affiche-la : 12', ['Fais le total avec une boucle.', 'Divise par `notes.length`.'], 'const notes = [10, 12, 14]\n', 'let total = 0\nfor (const n of notes) {\n  total += n\n}\nconsole.log(total / notes.length)', 'total / notes.length', ['12', ['Tu parcours les notes', /for\s*\(/]]),
  ]),
  L('js-4e', '++', 'Compter', ['++', 'for (;;)'], [
    N('Ajouter 1', 'n++ veut dire « ajoute 1 à n ».', 'C’est le petit compteur à main : un clic, et le nombre monte de 1.', 'const notes = [8, 14, 17]\nlet bonnes = 0\nfor (const note of notes) {\n  if (note > 10) {\n    bonnes++\n  }\n}\nconsole.log(bonnes)', '2', '`let bonnes = 0` : le compteur est à zéro.', 'Pour chaque note au-dessus de 10, `bonnes++` ajoute 1.', 'Il y en a deux.'),
    'js-4#5',
    N('Répéter un nombre de fois', 'Une boucle peut aussi compter toute seule.', 'Pour faire 3 pompes, tu comptes : 1, 2, 3, stop. Il faut dire où commencer, où s’arrêter, et comment avancer.\n\nLes trois morceaux sont séparés par des points-virgules.', 'for (let i = 1; i <= 3; i++) {\n  console.log(`Pompe ${i}`)\n}', 'Pompe 1\nPompe 2\nPompe 3', '`let i = 1` : on commence à 1.', '`i <= 3` : on continue tant que c’est vrai.', '`i++` : à chaque tour, on avance de 1.'),
    F('Complète pour afficher 1, 2, 3, 4, 5.', 'for (let i = 1; i [[<=]] 5; [[i++]]) {\n  console.log(i)\n}', ['>', 'i'], 'On continue jusqu’à 5 compris, et on avance de 1.'),
    Q('Quel est le dernier nombre affiché ?', ['4', '5', '3'], 0, 'On continue tant que i est plus petit que 5. À 5, on s’arrête.', 'for (let i = 1; i < 5; i++) {\n  console.log(i)\n}'),
    E('Affiche la table de 3, de 3 × 1 à 3 × 4 : 3, 6, 9, 12.', ['Compte de 1 à 4.', 'Affiche `i * 3`.'], '', 'for (let i = 1; i <= 4; i++) {\n  console.log(i * 3)\n}', 'for (let i = 1; i <= 4; i++)', ['3\n6\n9\n12', ['Avec une boucle', /for\s*\(/]]),
  ], ['js-4#y2',
    E('Compte à rebours : affiche 3, 2, 1, puis Partez.', ['Compte de 0 à 2.', 'Affiche `3 - i`.', 'Affiche Partez après la boucle.'], '', 'for (let i = 0; i < 3; i++) {\n  console.log(3 - i)\n}\nconsole.log("Partez")', '3 - i', ['3\n2\n1\nPartez', ['Avec une boucle', /for\s*\(/]]),
    E('Affiche chaque élève avec son numéro : 1. Ana, puis 2. Tom', ['Compte à partir de 0, tant que i est plus petit que la longueur.', 'Affiche `i + 1`, puis `eleves[i]`.'], 'const eleves = ["Ana", "Tom"]\n', 'for (let i = 0; i < eleves.length; i++) {\n  console.log(`${i + 1}. ${eleves[i]}`)\n}', '`${i + 1}. ${eleves[i]}`', ['1. Ana\n2. Tom', ['Avec une boucle', /for\s*\(/]]),
  ]),
]
