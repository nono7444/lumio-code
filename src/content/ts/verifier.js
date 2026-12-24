import { L, N, NA, Q, F, B, O, E, R, X, M, ok, non } from './outils.js'
// Chapitre « Plusieurs sortes ».
export default [
  L('ts-5', 'typeof', 'Demander la sorte', ['typeof', 'String'], [
    N('Du texte ou un nombre ? On vérifie', 'typeof x donne le nom de ce qu’il y a dans la boîte.', 'On te donne un paquet. C’est peut-être un livre, peut-être un vélo. Tu regardes avant de t’en servir.', 'function taille(x: string | number): number {\n  if (typeof x === "string") return x.length\n  return x\n}\nconsole.log(taille("Dune"), taille(12))', '4 12', '`x: string | number` : du texte ou un nombre.', '`if (typeof x === "string")` : c’est du texte ? Alors rends le nombre de lettres.', 'Sinon, c’est forcément un nombre. On le rend tel quel.'),
    Q('Que vaut typeof "8" ?', ['"number"', '"string"', '8'], 1, 'Entre guillemets, c’est du texte.'),
    'ts-5#x0',
    N('Transformer en texte', 'String(x) donne le texte de n’importe quelle valeur.', 'Le nombre 5 et le texte "5" se ressemblent, mais ce n’est pas la même chose. `String` écrit le nombre sur un papier.', 'const n: number = 5\nconst t: string = String(n)\nconsole.log(t + t)', '55', '`String(5)` donne "5".', 'Deux textes se collent : 55, et pas 10.'),
    F('Complète pour obtenir du texte.', 'const age: number = 9\nconst texte: string = [[String]](age)\nconsole.log(texte.length)', ['typeof', 'number', 'string'], 'String avec une majuscule transforme, string en minuscules est l’étiquette.'),
    'ts-5#y0',
  ], [
    E('Écris doubler(x) : un nombre est multiplié par 2, un texte est écrit deux fois.', ['L’entrée accepte `string | number`.', 'Demande la sorte avec `typeof`.'], '', 'function doubler(x: string | number): string | number {\n  if (typeof x === "number") return x * 2\n  return x + x\n}\nconsole.log(doubler(4), doubler("ha"))', 'typeof x === "number"', ['8 haha', non('true est refusé', 'doubler(true)')]),
  ]),
  L('ts-5b', 'null', 'Vide, ou une liste ?', ['null', 'Array.isArray'], [
    N('Vide exprès', 'null veut dire « vide, et c’est voulu ».', 'Sur un formulaire, tu traces un trait dans la case : tu ne l’as pas oubliée, il n’y a juste rien à dire.\n\nOn écarte ce cas en premier. Ensuite, TypeScript sait que la boîte est remplie.', 'function crier(x: string | null): string {\n  if (x === null) return "Silence"\n  return x.toUpperCase()\n}\nconsole.log(crier("ho"), crier(null))', 'HO Silence', '`string | null` : du texte, ou vide.', 'Le cas vide est réglé tout de suite.', 'Après, x est forcément du texte.'),
    'ts-5#3', 'ts-5#y1',
    N('Est-ce une liste ?', 'Array.isArray(x) répond true si x est une liste.', 'Une lettre ou un paquet de lettres ? Tu regardes avant d’ouvrir.', 'console.log(Array.isArray(["a", "b"]))\nconsole.log(Array.isArray("a"))', 'true\nfalse', 'La première est une liste.', 'La deuxième est un simple texte.'),
    Q('Pourquoi ne pas écrire typeof x === "array" ?', ['C’est trop long', 'typeof ne connaît pas ce mot', 'C’est la même chose'], 1, 'Pour une liste, typeof répond "object". Il faut Array.isArray.'),
    'ts-5#y4',
  ], [
    E('Écris combien(x) : x est un texte, une liste de textes, ou null. Rends 0 pour null, 1 pour un texte, sinon la longueur de la liste.', ['Écarte `null` d’abord.', 'Teste ensuite la liste.'], '', 'function combien(x: string | string[] | null): number {\n  if (x === null) return 0\n  if (Array.isArray(x)) return x.length\n  return 1\n}\nconsole.log(combien(["a", "b"]))', 'null, puis Array.isArray', ['2', ['null : 0', 'combien(null) === 0'], ['Un texte : 1', 'combien("a") === 1']]),
  ]),
  L('ts-5c', 'cas', 'Une étiquette par situation', ['une étiquette par cas'], [
    N('Dire dans quelle situation on est', 'Un écran charge, ou il est prêt, ou il a un problème. On écrit lequel.', 'Chaque situation a son mot. Selon le mot, la fiche ne contient pas la même chose.\n\nComme ça, impossible de lire des films qui ne sont pas encore arrivés.', 'type Etat =\n  | { type: "charge" }\n  | { type: "ok"; films: string[] }\n\nconst e: Etat = { type: "ok", films: ["Sintel"] }\nif (e.type === "ok") console.log(e.films[0])', 'Sintel', '`type Etat` : les deux situations possibles.', '`e` est dans la situation « ok », avec une liste de films.', '`if (e.type === "ok")` : c’est bon, on peut lire les films.'),
    'ts-5#2',
    F('Complète : un colis est en route, ou livré avec un jour.', 'type Colis =\n  | { etat: "route" }\n  | { etat: "livré"; jour: string }\nfunction dire(c: Colis): string {\n  if (c[[.etat]] === "livré") return c[[.jour]]\n  return "Bientôt"\n}\nconsole.log(dire({ etat: "livré", jour: "mardi" }))', ['.type', '.length'], 'On regarde l’état d’abord. Ensuite seulement, on peut lire le jour.'),
    'ts-5#y2',
  ], [
    E('Écris bouton(l) : une lampe allumée rend « 40 % », sa puissance. Une lampe éteinte rend « Éteinte ».', ['Regarde l’étiquette `l.type`.', 'La puissance n’existe que si elle est allumée.'], 'type Lampe =\n  | { type: "allumée"; puissance: number }\n  | { type: "éteinte" }\n\n', 'function bouton(l: Lampe): string {\n  if (l.type === "allumée") return `${l.puissance} %`\n  return "Éteinte"\n}\nconsole.log(bouton({ type: "allumée", puissance: 40 }))', 'if (l.type === "allumée")', ['40 %', ['Éteinte', 'bouton({ type: "éteinte" }) === "Éteinte"']]),
  ]),
  L('ts-5d', 'switch', 'Aiguiller selon le mot', ['switch … case'], [
    NA('Un aiguillage', 'switch regarde une valeur, et saute au bon case.', 'À la gare, le train prend la voie qui correspond à sa destination. Plus clair qu’une longue file de `if`.\n\nIci, chaque `case` finit par `return`, donc on ne passe jamais au suivant.', ['function prix(taille: "S" | "M" | "L"): number {\n  if (taille === "S") return 3\n  if (taille === "M") return 4\n  return 5\n}\nconsole.log(prix("M"))', '4'], 'function prix(taille: "S" | "M" | "L"): number {\n  switch (taille) {\n    case "S": return 3\n    case "M": return 4\n    case "L": return 5\n  }\n}\nconsole.log(prix("M"))', '4', '`switch (taille)` : on regarde la taille.', '`case "M": return 4` : si c’est M, rends 4.'),
    F('Complète l’aiguillage.', 'function sens(d: "haut" | "bas"): number {\n  [[switch]] (d) {\n    [[case]] "haut": return 1\n    case "bas": return -1\n  }\n}\nconsole.log(sens("haut"))', ['if', 'else'], 'switch regarde, case donne chaque voie.'),
    Q('Que manque-t-il pour que TypeScript soit content ?', ['Rien', 'Un case "rouge"', 'Un else'], 1, 'Avec "rouge", la fonction ne rendrait rien, alors qu’elle promet du texte.', 'function feu(c: "vert" | "rouge"): string {\n  switch (c) {\n    case "vert": return "Passe"\n  }\n}'),
    'ts-5#y3', 'ts-5#4',
  ]),
]
