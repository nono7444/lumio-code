import { L, N, NA, Q, F, B, O, E, R, X, M, ok, non } from './outils.js'
// Chapitre « Des types à trous » : les génériques.
export default [
  L('ts-6', '<T>', 'Un trou à remplir plus tard', ['any', '<T>'], [
    N('Le mot qui éteint tout', 'any veut dire « n’importe quoi » : TypeScript arrête de vérifier.', 'C’est débrancher le détecteur de fumée parce qu’il sonne trop. Plus de bruit, mais plus de protection non plus.', 'function garder(x: any): any {\n  return x\n}\nconst n = garder(3)\nconsole.log(n.length)', 'undefined', '`x: any` : tout est accepté.', '`n.length` n’a pas de sens pour un nombre.', 'TypeScript ne dit rien, et on obtient undefined.'),
    Q('Que vaut-il mieux éviter ?', ['string', 'any', 'string[]'], 1, 'Avec any, les fautes ne sont plus signalées.'),
    N('Un trou qui garde la mémoire', '<T> veut dire « on verra bien ce que c’est, mais on s’en souviendra ».', 'Une boîte à outils accepte des outils, une boîte à chaussures des chaussures. Le modèle de boîte est le même.\n\n`T` est le trou : tu donnes du texte, T devient « texte ». Tu donnes des nombres, T devient « nombre ».', 'function premier<T>(liste: T[]): T {\n  return liste[0]\n}\nconsole.log(premier(["Ana", "Tom"]).toUpperCase())\nconsole.log(premier([8, 9]) + 1)', 'ANA\n9', '`premier<T>` : une machine qui prend le premier d’une liste, quelle qu’elle soit.', 'Avec des noms, elle rend un texte : on peut le mettre en majuscules.', 'Avec des notes, elle rend un nombre : on peut ajouter 1.'),
    'ts-6#2', 'ts-6#1', 'ts-6#3', 'ts-6#x0',
  ], ['ts-6#y0', 'ts-6#y2']),
  L('ts-6b', '(x: T) =>', 'Recevoir une fonction', ['(x: T) => …'], [
    N('Une machine qui reçoit une autre machine', '(x: number) => string décrit une fonction : ce qui y entre, puis ce qui en sort.', 'Tu prêtes ton stylo à quelqu’un pour qu’il signe à ta place. Ici, tu prêtes une petite fonction, et la grande s’en sert.', 'function deuxFois(f: (x: number) => number, n: number): number {\n  return f(f(n))\n}\nconsole.log(deuxFois((x) => x + 3, 10))', '16', '`f: (x: number) => number` : f est une fonction, un nombre entre, un nombre sort.', '`f(f(n))` : on l’applique deux fois. 10, puis 13, puis 16.'),
    Q('Quelle fonction va dans test: (n: number) => boolean ?', ['(n) => n > 10', '(n) => n + 10', '(n) => "oui"'], 0, 'Il faut une fonction qui rend vrai ou faux.'),
    F('Complète le type de la fonction reçue.', 'function appliquer(texte: string, f: (x: [[string]]) [[=>]] string): string {\n  return f(texte)\n}\nconsole.log(appliquer("oui", (x) => x.toUpperCase()))', ['number', '='], 'f reçoit du texte, et la flèche annonce ce qui sort.'),
    'ts-6#y4', 'ts-6#4',
  ], [
    E('Écris transformer<T>(liste, f) : applique f à chaque chose et rend la nouvelle liste. f reçoit un T et rend un T.', ['`f` a le type `(x: T) => T`.', 'Sers-toi de `map`.'], '', 'function transformer<T>(liste: T[], f: (x: T) => T): T[] {\n  return liste.map(f)\n}\nconsole.log(transformer([1, 2], (n) => n * 10))', 'liste.map(f)', ['[10,20]', non('f doit rendre la même sorte', 'transformer([1], (n) => "a")')]),
  ]),
  L('ts-6c', 'Boite<T>', 'Un modèle à trou', ['type Boite<T>', '[A, B]'], [
    N('Une fiche avec un trou', 'type Boite<T> est un modèle de fiche dont une case reste à choisir.', 'Un carton de déménagement : l’étiquette dit toujours « contenu » et « lourd », mais le contenu change. Tu précises en écrivant `Boite<string>` ou `Boite<number>`.', 'type Boite<T> = { contenu: T; lourd: boolean }\nconst a: Boite<string> = { contenu: "Livres", lourd: true }\nconst b: Boite<number> = { contenu: 12, lourd: false }\nconsole.log(a.contenu, b.contenu)', 'Livres 12', '`Boite<T>` : le modèle, avec son trou.', '`Boite<string>` : ici, le contenu est du texte.', '`Boite<number>` : là, c’est un nombre.'),
    'ts-6#y3',
    N('Une paire', '[A, B] décrit une liste de deux choses précises, dans cet ordre.', 'Un ticket de vestiaire : d’abord ton nom, ensuite ton numéro. Jamais l’inverse, jamais trois choses.', 'const ticket: [string, number] = ["Ana", 27]\nconsole.log(ticket[0], ticket[1] + 1)', 'Ana 28', '`[string, number]` : du texte, puis un nombre.', 'TypeScript sait que le deuxième est un nombre : on peut ajouter 1.'),
    B('Cette paire est refusée. Quelle ligne corriger ?', 'const a: [string, number] = ["Tom", 3]\nconst b: [string, number] = ["Lou", 5]\nconsole.log(a[1] + b[1])', 'const b: [string, number] = ["Lou", 5]', 'const b: [string, number] = [5, "Lou"]', 'L’ordre compte : le texte d’abord, le nombre ensuite.'),
    'ts-6#y1',
  ]),
]
