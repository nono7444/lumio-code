import { L, N, NA, Q, F, B, O, E, R, X, M } from './outils.js'
// Chapitre « Les fiches » : les objets.
export default [
  L('js-7', '{ }', 'Faire une fiche', ['{ }', 'le point'], [
    N('Plusieurs infos sur une même chose', 'Une fiche s’écrit entre accolades : le nom de l’info, deux-points, sa valeur.', 'Comme la carte d’identité d’un chat : nom Moka, âge 3. Tout est rangé au même endroit.\n\nLes informaticiens appellent ça un objet.', 'const chat = { nom: "Moka", age: 3 }\nconsole.log(chat)', '{ "nom": "Moka", "age": 3 }', '`nom: "Moka"` : une info et sa valeur.', 'Une virgule sépare les infos.'),
    F('Complète la fiche de cette ville.', 'const ville = { nom[[:]] "Lyon"[[,]] habitants: 520000 }\nconsole.log(ville)', ['=', '.'], 'Deux-points entre le nom et la valeur, une virgule entre deux infos.'),
    N('Lire une info', 'Le point veut dire « de » : chat.nom, c’est le nom du chat.', 'Tu as la carte dans la main, et tu lis une seule ligne dessus.', 'const chat = { nom: "Moka", age: 3 }\nconsole.log(chat.nom)\nconsole.log(chat.age + 1)', 'Moka\n4', '`chat.nom` : l’info « nom » de la fiche chat.', '`chat.age + 1` : on peut calculer avec.'),
    Q('Comment lire le prix de ce livre ?', ['prix.livre', 'livre.prix', 'livre(prix)'], 1, 'D’abord la fiche, puis un point, puis l’info.', 'const livre = { titre: "Atlas", prix: 25 }'),
    'js-7#y0',
  ], [
    E('Crée film : titre "Sintel", annee 2010. Affiche son année.', ['Écris la fiche entre accolades.', 'Lis l’info avec un point.'], '', 'const film = { titre: "Sintel", annee: 2010 }\nconsole.log(film.annee)', 'film.annee', ['2010', ['La fiche est complète', 'film.titre === "Sintel" && film.annee === 2010']]),
    E('Chaque élève de la liste est une fiche. Affiche seulement leur nom.', ['Prends chaque fiche avec `for`.', 'Affiche son `nom`.'], 'const eleves = [{ nom: "Ana", age: 9 }, { nom: "Tom", age: 10 }]\n', 'for (const e of eleves) {\n  console.log(e.nom)\n}', 'e.nom', ['Ana\nTom', ['Avec une boucle', /for\s*\(/]]),
    E('Écris aire(piece) : elle rend la longueur fois la largeur de la fiche reçue.', ['La fonction reçoit une fiche.', 'Lis `piece.longueur` et `piece.largeur`.'], '', 'const aire = piece => piece.longueur * piece.largeur\nconsole.log(aire({ longueur: 4, largeur: 3 }))', 'piece.longueur * piece.largeur', [['4 sur 3 : 12', 'aire({ longueur: 4, largeur: 3 }) === 12'], ['5 sur 2 : 10', 'aire({ longueur: 5, largeur: 2 }) === 10']]),
  ]),
  L('js-7b', 'a.b = c', 'Changer une fiche', ['changer une info'], [
    NA('Réécrire une ligne de la fiche', 'fiche.info = valeur remplace l’info.', 'Tu gommes l’âge sur la carte, et tu écris le nouveau. Même avec `const`, on peut : c’est toujours la même carte, seule une ligne a changé.', ['const chat = { nom: "Moka", age: 3 }\nconsole.log(chat.age)', '3'], 'const chat = { nom: "Moka", age: 3 }\nchat.age = 4\nconsole.log(chat.age)', '4', '`chat.age = 4` : l’info « age » vaut maintenant 4.'),
    O('Range le code : la porte est fermée, puis on l’ouvre.', 'const porte = { ouverte: false }\nporte.ouverte = true\nconsole.log(porte.ouverte)', 'La fiche existe d’abord, puis on change son info.', 'true'),
    N('Deux noms pour la même fiche', 'const b = a ne fait pas de copie.', 'Une maison avec deux clés : si tu peins le salon avec une clé, celui qui entre avec l’autre voit la nouvelle peinture. Il n’y a qu’une maison.', 'const a = { couleur: "blanc" }\nconst b = a\nb.couleur = "bleu"\nconsole.log(a.couleur)', 'bleu', '`const b = a` : b est un deuxième nom pour la même fiche.', 'On change b, et a change aussi.'),
    'js-7#3',
    E('Un joueur marque : ajoute 1 à ses buts, puis affiche-les.', ['Change `joueur.buts`.', 'Affiche-le.'], 'const joueur = { nom: "Zoé", buts: 4 }\n', 'joueur.buts = joueur.buts + 1\nconsole.log(joueur.buts)', 'joueur.buts = joueur.buts + 1', ['5', ['La fiche est à jour', 'joueur.buts === 5']]),
  ], [
    E('Passe tous les colis à livre: true, avec une boucle. Affiche ensuite le premier.', ['Prends chaque colis.', 'Change son info `livre`.'], 'const colis = [{ livre: false }, { livre: false }]\n', 'for (const c of colis) {\n  c.livre = true\n}\nconsole.log(colis[0].livre)', 'c.livre = true', ['true', ['Les deux sont livrés', 'colis[0].livre && colis[1].livre']]),
    E('Ajoute une info ville "Brest" à la fiche, puis affiche-la.', ['Une info qui n’existe pas encore se crée pareil.'], 'const client = { nom: "Lou" }\n', 'client.ville = "Brest"\nconsole.log(client.ville)', 'client.ville = "Brest"', ['Brest', ['Le nom est resté', 'client.nom === "Lou"']]),
  ]),
  L('js-7c', '...', 'Copier une fiche', ['...', 'const { }'], [
    N('Faire une photocopie', 'Les trois points recopient tout ce qu’il y a dans la fiche.', 'Tu photocopies une feuille, puis tu écris sur la copie. L’original reste propre.\n\nCe que tu écris après les trois points remplace l’ancienne valeur.', 'const film = { titre: "Sintel", vu: false }\nconst apres = { ...film, vu: true }\nconsole.log(film.vu, apres.vu)', 'false true', '`{ ...film` : recopie tout.', '`, vu: true }` : sauf vu, qui devient vrai.', 'film n’a pas bougé.'),
    'js-7#2', 'js-7#4',
    NA('Sortir une info de la fiche', 'const { titre } = film crée la boîte titre avec l’info du même nom.', 'Tu sors une feuille du classeur et tu la poses sur la table. Plus besoin de dire « film. » à chaque fois.', ['const film = { titre: "Sintel", annee: 2010 }\nconst titre = film.titre\nconsole.log(titre)', 'Sintel'], 'const film = { titre: "Sintel", annee: 2010 }\nconst { titre, annee } = film\nconsole.log(titre, annee)', 'Sintel 2010', '`{ titre, annee }` : les infos à sortir.', '`= film` : la fiche où les prendre.'),
    B('Ce code s’arrête : la boîte ville n’existe pas. Quelle ligne corriger ?', 'const client = { nom: "Lou", ville: "Brest" }\nconst { ville } = client\nconsole.log(ville)', 'const { ville } = client', 'const { nom } = client', 'On a sorti nom au lieu de ville.'),
    'js-7#y3',
  ], ['js-7#y1',
    E('Les trois points marchent aussi avec une liste. Crée suite : tout ce qu’il y a dans liste, puis "Miel".', ['Recopie avec `...liste`.', 'Ajoute "Miel" après une virgule.'], 'const liste = ["Pain", "Lait"]\n', 'const suite = [...liste, "Miel"]\nconsole.log(suite)', '[...liste, "Miel"]', ['["Pain","Lait","Miel"]', ['liste n’a pas changé', 'liste.length === 2']]),
    E('Écris decrire(livre) : sors titre et pages, puis rends « Atlas, 80 pages ».', ['Sors les deux infos avec `const { }`.', 'Rends la phrase.'], '', 'function decrire(livre) {\n  const { titre, pages } = livre\n  return `${titre}, ${pages} pages`\n}\nconsole.log(decrire({ titre: "Atlas", pages: 80 }))', 'const { titre, pages } = livre', [['Atlas, 80 pages', 'decrire({ titre: "Atlas", pages: 80 }) === "Atlas, 80 pages"'], ['Marche avec un autre livre', 'decrire({ titre: "Mer", pages: 12 }) === "Mer, 12 pages"']]),
  ]),
  L('js-7d', '?. ??', 'Quand une info manque', ['??', '?.'], [
    N('Un plan de secours', '?? veut dire « sinon, prends ça ».', 'Pas de confiture ? Alors du miel. Le secours ne sert que si l’info manque.', 'const film = { titre: "Sintel" }\nconsole.log(film.genre)\nconsole.log(film.genre ?? "Inconnu")', 'undefined\nInconnu', '`film.genre` n’existe pas : undefined.', '`?? "Inconnu"` : dans ce cas, prends Inconnu.'),
    'js-7#x0',
    N('Ne pas tomber dans le vide', '?. s’arrête tout de suite si ce qu’il y a avant est vide.', 'Avant de monter une marche, tu vérifies qu’elle existe. Sans ça, lire l’info d’une fiche absente arrête tout le programme.', 'const lou = { adresse: { ville: "Brest" } }\nconst tom = { nom: "Tom" }\nconsole.log(lou.adresse?.ville)\nconsole.log(tom.adresse?.ville)', 'Brest\nundefined', 'lou a une adresse : on lit sa ville.', 'tom n’en a pas : `?.` s’arrête sans casser, et donne undefined.'),
    F('Complète : la ville si elle existe, sinon « Inconnue ».', 'const client = { nom: "Ana" }\nconsole.log(client.adresse[[?.]]ville [[??]] "Inconnue")', ['...', '==='], '?. évite la panne, ?? donne le secours.'),
    'js-7#y2',
  ], [
    E('Affiche le téléphone du client, ou "Pas de téléphone" s’il manque.', ['Lis l’info.', 'Donne un secours avec `??`.'], 'const client = { nom: "Lou" }\n', 'console.log(client.telephone ?? "Pas de téléphone")', 'client.telephone ?? …', ['Pas de téléphone', ['L’info est lue', /client\.telephone/]]),
    E('Écris premier(liste) : le nom de la première fiche, ou "Personne" si la liste est vide.', ['Prends la première : `liste[0]`.', 'Lis son nom avec `?.`.', 'Donne un secours.'], '', 'const premier = liste => liste[0]?.nom ?? "Personne"\nconsole.log(premier([{ nom: "Ana" }]), premier([]))', 'liste[0]?.nom ?? "Personne"', [['Avec Ana', 'premier([{ nom: "Ana" }]) === "Ana"'], ['Liste vide', 'premier([]) === "Personne"']]),
  ]),
  L('js-7e', 'f[nom]', 'Parcourir une fiche', ['fiche[nom]', 'Object.entries + [a, b]'], [
    N('Quand le nom de l’info est dans une boîte', 'Les crochets lisent l’info dont le nom est rangé ailleurs.', 'Avec le point, tu écris le nom toi-même. Avec les crochets, tu dis : « lis la ligne dont le nom est dans cette boîte ».', 'const prix = { pain: 2, miel: 7 }\nconst choix = "miel"\nconsole.log(prix[choix])', '7', '`choix` contient "miel".', '`prix[choix]` lit donc l’info miel.'),
    Q('Que s’affiche-t-il ?', ['12', '9', 'mardi'], 1, 'jour contient mardi, donc on lit l’info mardi.', 'const degres = { lundi: 12, mardi: 9 }\nconst jour = "mardi"\nconsole.log(degres[jour])'),
    N('Passer sur chaque ligne', 'Object.entries donne toutes les lignes de la fiche, une par une.', 'Chaque ligne arrive en deux morceaux : le nom, puis la valeur. `[nom, valeur]` les range dans deux boîtes.', 'const notes = { dessin: 15, chant: 12 }\nfor (const [matiere, note] of Object.entries(notes)) {\n  console.log(matiere, note)\n}', 'dessin 15\nchant 12', '`Object.entries(notes)` : toutes les lignes de la fiche.', '`[matiere, note]` : le nom dans matiere, la valeur dans note.'),
    F('Complète pour passer sur chaque ligne de la fiche.', 'const stock = { vis: 40 }\nfor (const [nom, n] of [[Object.entries]](stock)) {\n  console.log(nom, [[n]])\n}', ['Math.round', 'stock'], 'Object.entries donne les lignes, n est la valeur de chacune.'),
    'js-7#y4',
  ], [
    E('Écris prixDe(nom) : elle lit le prix dans la carte, ou rend 0 s’il n’y est pas.', ['Lis `carte[nom]`.', 'Donne 0 en secours.'], 'const carte = { thé: 3, jus: 4 }\n', 'const prixDe = nom => carte[nom] ?? 0\nconsole.log(prixDe("jus"), prixDe("eau"))', 'carte[nom] ?? 0', [['jus : 4', 'prixDe("jus") === 4'], ['eau : 0', 'prixDe("eau") === 0']]),
    E('Fais le total des points de toute la fiche, puis affiche-le.', ['Pars de 0.', 'Ajoute la valeur de chaque ligne.'], 'const points = { Ana: 5, Tom: 8, Lou: 2 }\nlet total = 0\n', 'for (const [nom, n] of Object.entries(points)) {\n  total += n\n}\nconsole.log(total)', 'total += n', ['15', ['Avec une boucle', /for\s*\(/]]),
  ]),
]
