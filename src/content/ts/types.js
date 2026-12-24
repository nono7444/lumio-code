import { L, N, NA, Q, F, B, O, E, R, X, M, ok, non } from './outils.js'
// Chapitre « Les étiquettes ». Dans NA, un affichage qui commence par « Refusé » veut dire que TypeScript souligne ce code.
export default [
  L('ts-1', 'string', 'Du texte ou un nombre', [': string', ': number'], [
    NA('Coller une étiquette sur la boîte', 'TypeScript te prévient si tu ranges la mauvaise chose dans la boîte.', 'Tu connais les boîtes de JavaScript. Ici, tu ajoutes une étiquette : « cette boîte contient du texte ». Comme sur un bocal : écrit « sel », il ne doit pas contenir de sucre.\n\nSi tu te trompes, tu le sais tout de suite, avant de lancer l’appli.', ['const film: string = 2010\nconsole.log(film)', 'Refusé : 2010 est un nombre, pas du texte.'], 'const film: string = "Sintel"\nconsole.log(film)', 'Sintel', '`: string` : cette boîte contient du texte.', '`"Sintel"` est bien du texte, donc c’est accepté.'),
    Q('Quelle ligne est refusée ?', ['const a: string = "12"', 'const b: string = 12', 'const c: string = "Lou"'], 1, '12 sans guillemets est un nombre. Avec des guillemets, "12" est du texte.'),
    N('L’étiquette « nombre »', 'number veut dire que la boîte contient un nombre.', 'Le bocal des nombres accepte 3, -8 ou 2.5. Jamais du texte, même si ce texte ressemble à un nombre.', 'const film: string = "Sintel"\nconst annee: number = 2010\nconsole.log(annee + 1)', '2011', '`: number` : cette boîte contient un nombre.', 'On peut donc calculer avec, sans mauvaise surprise.'),
    'ts-1#2', 'ts-1#3', 'ts-1#4',
  ], ['ts-1#y1', 'ts-1#y2', 'ts-1#y4']),
  L('ts-1b', 'boolean', 'Vrai ou faux', [': boolean'], [
    NA('L’étiquette « interrupteur »', 'boolean veut dire vrai ou faux, rien d’autre.', 'Un interrupteur est allumé ou éteint. Le mot "oui" est un texte : il n’a pas sa place ici.', ['const pluie: boolean = "oui"\nconsole.log(pluie)', 'Refusé : "oui" est du texte, pas true ou false.'], 'const pluie: boolean = true\nif (pluie) {\n  console.log("Parapluie")\n}', 'Parapluie', '`: boolean` : la boîte contient `true` ou `false`.'),
    X('ts-1#1', { pairs: [['string', '"Akira"'], ['number', '1988'], ['boolean', 'false'], ['aucun des trois', '["Dune", "Heat"]']] }),
    Q('Quelle étiquette va avec 5 > 3 ?', ['string', 'number', 'boolean'], 2, 'Une comparaison répond toujours vrai ou faux.'),
    F('Complète les deux étiquettes.', 'const nom: [[string]] = "Zoé"\nconst majeur: [[boolean]] = false\nconsole.log(nom, majeur)', ['true', 'number'], '"Zoé" est du texte, false est un interrupteur.'),
    'ts-1#x0',
  ], ['ts-1#x1', 'ts-1#y0', 'ts-1#y3']),
  L('ts-2', 'type', 'Décrire une fiche', ['type'], [
    N('Le modèle de fiche', 'type décrit une fiche vide : ce qu’il faut remplir, et avec quoi.', 'Comme un formulaire à la mairie : « Nom : … », « Année : … ». Toutes les fiches de film auront la même forme.\n\nSi tu oublies une case, TypeScript te le dit.', 'type Film = { titre: string; annee: number }\nconst film: Film = { titre: "Sintel", annee: 2010 }\nconsole.log(film.titre)', 'Sintel', '`type Film = { … }` : le modèle. Un titre en texte, une année en nombre.', '`const film: Film` : une fiche remplie, qui suit ce modèle.', '`film.titre` : lis le titre.'),
    'ts-2#1',
    F('Complète le modèle d’un livre.', '[[type]] Livre = { titre: string; pages: [[number]] }\nconst l: Livre = { titre: "Atlas", pages: 80 }\nconsole.log(l.pages)', ['const', 'string'], 'type crée le modèle, et 80 est un nombre.'),
    B('TypeScript refuse une fiche. Quelle ligne corriger ?', 'type Chat = { nom: string; age: number }\nconst a: Chat = { nom: "Moka", age: 3 }\nconst b: Chat = { nom: "Rex", age: 5 }\nconsole.log(a.age + b.age)', 'const b: Chat = { nom: "Rex", age: 5 }', 'const b: Chat = { nom: "Rex", age: "5" }', '"5" est du texte, alors que le modèle demande un nombre.'),
    'ts-2#4', 'ts-2#5',
  ], ['ts-2#y0', 'ts-2#y2', 'ts-2#y3']),
  L('ts-2b', '?:', 'Une case facultative', ['?:'], [
    NA('Une case que l’on peut laisser vide', 'Un ? après le nom veut dire « pas obligatoire ».', 'Un film pas encore vu n’a pas de note. On marque la case note avec un point d’interrogation : on peut la remplir, ou pas.', ['type Film = { titre: string; note: number }\nconst film: Film = { titre: "Sintel" }\nconsole.log(film.titre)', 'Refusé : il manque la note.'], 'type Film = { titre: string; note?: number }\nconst film: Film = { titre: "Sintel" }\nconsole.log(film.note ?? "Pas encore noté")', 'Pas encore noté', '`note?: number` : la note est facultative.', 'La fiche n’a pas de note, et c’est permis.', '`?? "Pas encore noté"` : rien dans la case, donc on affiche ça.'),
    'ts-2#3',
    Q('Le modèle dit tel?: string. Quelle fiche est refusée ?', ['{}', '{ tel: "06" }', '{ tel: 6 }'], 2, 'On peut laisser la case vide, mais si on la remplit, il faut du texte.'),
    'ts-2#y1', 'ts-2#y4',
  ], ['ts-2#x0']),
  L('ts-3', '(n: …)', 'Étiqueter une fonction', ['type de l’entrée', 'type du résultat'], [
    NA('Dire ce qui entre', 'Une étiquette dans les parenthèses dit ce que la fonction accepte.', 'Une machine à café a une fente « capsules ». Elle refuse les biscuits, avant même de démarrer.', ['function double(n: number) {\n  return n * 2\n}\nconsole.log(double("5"))', 'Refusé : "5" est du texte, la machine veut un nombre.'], 'function double(n: number) {\n  return n * 2\n}\nconsole.log(double(5))', '10', '`(n: number)` : à l’entrée, un nombre.', '`double(5)` : 5 est un nombre, c’est accepté.'),
    'ts-3#2',
    N('Dire ce qui sort', 'Une étiquette après les parenthèses annonce le résultat.', 'Sur la machine, il est écrit « sort du café ». Si elle sortait de la soupe, on te préviendrait.', 'function enHeures(minutes: number): string {\n  return `${Math.floor(minutes / 60)} h ${minutes % 60}`\n}\nconsole.log(enHeures(155))', '2 h 35', '`minutes: number` : à l’entrée, un nombre.', '`): string` : à la sortie, du texte.'),
    'ts-3#1', 'ts-3#5',
  ], ['ts-3#x0', 'ts-3#y0', 'ts-3#y2', 'ts-3#y4']),
  L('ts-3b', '|', 'Seulement certains mots', ['|'], [
    NA('Une liste de mots permis', 'Le trait | veut dire « ou ».', 'Une demande est en attente ou prête. Rien d’autre. En écrivant les mots permis, tu empêches les fautes de frappe.', ['type Statut = "attente" | "prêt"\nconst s: Statut = "pré"\nconsole.log(s)', 'Refusé : "pré" n’est pas dans la liste.'], 'type Statut = "attente" | "prêt"\nconst s: Statut = "prêt"\nconsole.log(s)', 'prêt', '`type Statut` : les mots permis, séparés par `|`.', '« prêt » est dans la liste, donc c’est accepté.'),
    'ts-3#4',
    F('Complète : la direction est gauche ou droite.', '[[type]] Direction = "gauche" [[|]] "droite"\nconst d: Direction = "gauche"\nconsole.log(d)', ['&&', 'const'], 'type donne un nom, | veut dire « ou ».'),
    'ts-3#y1', 'ts-3#y3',
  ], [
    E('Écris menu(jour) : jour est "midi" ou "soir". Rends "Salade" à midi, "Soupe" le soir.', ['Donne à `jour` les deux mots permis.', 'Choisis avec `? :`.'], '', 'function menu(jour: "midi" | "soir"): string {\n  return jour === "midi" ? "Salade" : "Soupe"\n}\nconsole.log(menu("soir"))', 'jour: "midi" | "soir"', ['Soupe', ['midi donne Salade', 'menu("midi") === "Salade"'], non('"matin" est refusé', 'menu("matin")')]),
  ]),
]
