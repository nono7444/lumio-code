import { L, N, NA, Q, F, B, O, E, R, X, M, ok, non } from './outils.js'
// Chapitre « Listes et fiches libres ».
export default [
  L('ts-4', '[ ]', 'Étiqueter une liste', ['string[]', '.reverse'], [
    NA('Plusieurs fois la même sorte', 'string[] veut dire « une liste de textes ».', 'Les crochets `[ ]` après un mot veulent dire « plusieurs ». Une boîte à œufs ne contient que des œufs.', ['const noms: string[] = ["Ana", "Tom"]\nnoms.push(3)\nconsole.log(noms.length)', 'Refusé : 3 n’est pas du texte.'], 'const noms: string[] = ["Ana", "Tom"]\nnoms.push("Lou")\nconsole.log(noms.length)', '3', '`string[]` : une liste où tout est du texte.', '`push("Lou")` : Lou est du texte, c’est accepté.'),
    'ts-4#y4',
    N('Une liste de fiches', 'Ça marche aussi avec tes propres modèles : Film[].', 'Une pile de fiches, toutes remplies sur le même formulaire.', 'type Film = { titre: string; note: number }\nconst films: Film[] = [{ titre: "Sintel", note: 8 }]\nconsole.log(films[0].note)', '8', '`Film[]` : une liste de fiches Film.', 'TypeScript sait que chaque fiche a une note.'),
    'ts-4#2',
    N('Retourner une liste', '.reverse( ) met la liste à l’envers.', 'Comme une pile de crêpes que tu retournes : la dernière devient la première. `reverse` change la liste, alors on retourne une copie.', 'const etapes: number[] = [1, 2, 3]\nconsole.log([...etapes].reverse())\nconsole.log(etapes)', '[3,2,1]\n[1,2,3]', '`[...etapes]` : une copie.', '`.reverse()` : à l’envers.', 'etapes n’a pas bougé.'),
    'ts-4#y0',
  ], ['ts-4#y2',
    E('Écris podium(noms) : reçoit une liste de textes et rend une copie à l’envers.', ['Entrée : `string[]`. Sortie : `string[]`.', 'Copie, puis `.reverse()`.'], '', 'function podium(noms: string[]): string[] {\n  return [...noms].reverse()\n}\nconsole.log(podium(["Or", "Argent"]))', '[...noms].reverse()', ['["Argent","Or"]', non('Des nombres sont refusés', 'podium([1])')]),
  ]),
  L('ts-4b', 'Record', 'Une fiche libre', ['Record', 'Object.values'], [
    N('Des noms libres, des valeurs rangées', 'Record<string, number> : une fiche où chaque nom est un texte, et chaque valeur un nombre.', 'Un carnet de scores : tu ajoutes les prénoms que tu veux, mais en face, il y a toujours un nombre.', 'const scores: Record<string, number> = { Ana: 12, Tom: 9 }\nscores["Lou"] = 15\nconsole.log(scores["Lou"])', '15', '`Record<string, number>` : à gauche des mots, à droite des nombres.', 'Lou n’était pas prévue : on peut l’ajouter quand même.'),
    'ts-4#1', 'ts-4#y1',
    N('Prendre seulement les valeurs', 'Object.values rend la liste des valeurs, sans les noms.', 'Tu recopies la colonne de droite du carnet : que les nombres.', 'const scores: Record<string, number> = { Ana: 12, Tom: 9 }\nconsole.log(Object.values(scores))', '[12,9]', 'On obtient une vraie liste de nombres.'),
    Q('Combien de choses dans Object.values({ a: 1, b: 2, c: 3 }) ?', ['3', '6', '1'], 0, 'Une valeur par ligne de la fiche.'),
    'ts-4#x0',
  ], [
    E('Écris meilleur(scores) : reçoit une fiche nom → nombre et rend le plus grand nombre.', ['Prends les valeurs.', 'Range-les du plus grand au plus petit.', 'Rends la première.'], '', 'function meilleur(scores: Record<string, number>): number {\n  return Object.values(scores).sort((a, b) => b - a)[0]\n}\nconsole.log(meilleur({ Ana: 12, Tom: 19 }))', 'Object.values(scores).sort(…)[0]', ['19', non('Des textes sont refusés', 'meilleur({ a: "b" })')]),
  ]),
  L('ts-4c', 'ou rien', 'Et si on ne trouve rien ?', ['| undefined'], [
    N('Peut-être une fiche, peut-être rien', 'Film | undefined veut dire « un film, ou rien du tout ».', 'Tu cherches une clé dans un tiroir : elle y est, ou pas. `find` peut ne rien trouver, et TypeScript t’oblige à y penser.', 'const noms: string[] = ["Ana", "Tom"]\nconst trouve: string | undefined = noms.find((n) => n === "Lou")\nconsole.log(trouve ?? "Personne")', 'Personne', '`string | undefined` : du texte, ou rien.', '`?? "Personne"` : on prévoit le cas où il n’y a rien.'),
    'ts-4#3',
    F('Complète : on prévoit que la fiche peut manquer.', 'type Eleve = { nom: string }\nconst classe: Eleve[] = []\nconst e: Eleve [[|]] undefined = classe.find((x) => x.nom === "Ana")\nconsole.log(e[[?.]]nom ?? "Absent")', ['&&', '...'], '| veut dire « ou », ?. évite la panne.'),
    'ts-4#4',
  ], ['ts-4#y3']),
]
