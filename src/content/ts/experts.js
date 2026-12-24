import { L, N, NA, Q, F, B, O, E, R, X, M, ok, non } from './outils.js'
// Chapitre « Types experts ».
export default [
  L('ts-10', 'as const', 'Une liste figée', ['as const', 'typeof LISTE'], [
    NA('Cette liste ne changera jamais', 'as const fige les valeurs exactes.', 'Tu graves la liste dans la pierre. Plus personne ne peut ajouter ou changer un mot.', ['const STATUTS = ["attente", "prêt"] as const\nSTATUTS.push("fini")\nconsole.log(STATUTS.length)', 'Refusé : la liste est gravée.'], 'const STATUTS = ["attente", "prêt"] as const\nconsole.log(STATUTS.length, STATUTS[1])', '2 prêt', '`as const` : figée pour toujours. On peut encore la lire.'),
    Q('Que permet encore une liste as const ?', ['Lire ses valeurs', 'Ajouter une valeur', 'Changer la première'], 0, 'Elle se lit, mais ne se modifie plus.'),
    N('Fabriquer l’étiquette à partir de la liste', '(typeof STATUTS)[number] veut dire « un des mots de cette liste ».', 'Tu écris les mots une seule fois. TypeScript s’en sert pour créer l’étiquette. Impossible d’oublier d’en mettre une des deux à jour.', 'const STATUTS = ["attente", "prêt"] as const\ntype Statut = (typeof STATUTS)[number]\nconst s: Statut = "prêt"\nconsole.log(s)', 'prêt', '`typeof STATUTS` : l’étiquette de la liste.', '`[number]` : n’importe laquelle de ses cases.', 'Donc Statut est "attente" ou "prêt".'),
    F('Complète pour créer le type Taille.', 'const TAILLES = ["S", "M"] [[as const]]\ntype Taille = ([[typeof]] TAILLES)[number]\nconst t: Taille = "M"\nconsole.log(t)', ['as', 'keyof'], 'On fige la liste, puis on en tire le type.'),
    'ts-10#x0',
  ], ['ts-10#y0', 'ts-10#y3']),
  L('ts-10b', 'never', 'Être prévenu d’un oubli', ['never'], [
    N('Ça ne doit jamais arriver', 'never est l’étiquette d’une boîte qui doit rester vide.', 'Tu as prévu deux cas, a et b. Un jour, tu en ajoutes un troisième et tu oublies de t’en occuper. Avec `never`, TypeScript te le rappelle.', 'type S = "a" | "b"\nfunction f(s: S): number {\n  switch (s) {\n    case "a": return 1\n    case "b": return 2\n    default: {\n      const oubli: never = s\n      return oubli\n    }\n  }\n}\nconsole.log(f("b"))', '2', '`case "a"` et `case "b"` : les deux cas prévus.', '`default` : la voie de tout le reste. Normalement, personne n’y arrive.', '`const oubli: never = s` : si un cas a été oublié, cette ligne devient rouge.'),
    Q('On ajoute "c" au type S, sans toucher à la fonction. Que se passe-t-il ?', ['Rien', 'La ligne never est soulignée', 'f rend 3'], 1, '"c" arriverait dans la boîte qui doit rester vide. TypeScript te prévient.'),
    'ts-10#y1', 'ts-10#4',
  ]),
  L('ts-10c', 'satisfies', 'Vérifier sans rien perdre', ['satisfies'], [
    NA('Vérifier, mais retenir les noms', 'satisfies vérifie ta fiche, et retient exactement ce qu’elle contient.', 'Avec `Record`, TypeScript sait seulement « des noms, et des nombres ». Il ne remarque pas une faute dans un nom. `satisfies` vérifie les nombres, et se souvient en plus des noms.', ['const ports = { radarr: 7878 } satisfies Record<string, number>\nconsole.log(ports.radar)', 'Refusé : la case radar n’existe pas, c’est radarr.'], 'const ports = {\n  jellyfin: 8096,\n  radarr: 7878,\n} satisfies Record<string, number>\nconsole.log(ports.radarr + 1)', '7879', 'La fiche contient deux services et leur numéro.', '`satisfies` : chaque valeur est bien un nombre.', '`ports.radarr` : ce nom existe, on peut le lire.'),
    'ts-10#3',
    F('Complète pour vérifier que chaque valeur est du texte.', 'const mots = { oui: "yes", non: "no" } [[satisfies]] Record<string, [[string]]>\nconsole.log(mots.oui)', ['extends', 'number'], 'satisfies vérifie, et chaque valeur est du texte.'),
    'ts-10#y2',
  ]),
  L('ts-11', '[K in]', 'Une fiche à partir d’une autre', ['[K in …]', 'readonly'], [
    N('Passer sur chaque case', '[K in keyof T] prend chaque case de la fiche, l’une après l’autre.', 'Une photocopieuse qui change quelque chose au passage. Ici, toutes les cases deviennent des interrupteurs : « visible » ou non.', 'type Film = { titre: string; note: number }\ntype Visible = { [K in keyof Film]: boolean }\nconst v: Visible = { titre: true, note: false }\nconsole.log(v.titre, v.note)', 'true false', '`K in keyof Film` : K vaut titre, puis note.', '`: boolean` : chaque case contient maintenant vrai ou faux.'),
    'ts-11#3',
    N('Protéger une case', 'readonly devant une case interdit de la changer.', '`Readonly` plastifie toute la fiche. `readonly`, en minuscules, plastifie une seule ligne.', 'type Compte = { readonly id: number; nom: string }\nconst c: Compte = { id: 7, nom: "Ana" }\nc.nom = "Lou"\nconsole.log(c.id, c.nom)', '7 Lou', '`readonly id` : le numéro ne bouge plus.', 'Le nom, lui, peut encore changer.'),
    B('TypeScript refuse un changement. Quelle ligne corriger ?', 'type Colis = { readonly code: string; etat: string }\nconst c: Colis = { code: "A1", etat: "route" }\nc.etat = "livré"\nconsole.log(c.code)', 'c.etat = "livré"', 'c.code = "B2"', 'code est protégé par readonly.'),
    'ts-11#x0',
  ], ['ts-11#y1']),
  L('ts-11b', '? :', 'Un « si » pour les étiquettes', ['T extends ? :'], [
    N('Choisir une étiquette selon une question', 'T extends string ? A : B veut dire « si T est du texte, A, sinon B ».', 'Un aiguillage, mais pour les étiquettes. Rien ne se passe quand l’appli tourne : c’est TypeScript qui choisit, pendant que tu écris.\n\nC’est un outil avancé. Tu le liras plus souvent que tu ne l’écriras.', 'type Mesure<T> = T extends string ? number : boolean\nconst a: Mesure<string> = 12\nconst b: Mesure<number> = true\nconsole.log(a, b)', '12 true', '`Mesure<string>` : c’est du texte, donc number.', '`Mesure<number>` : ce n’est pas du texte, donc boolean.'),
    Q('type R<T> = T extends number ? "oui" : "non". Que vaut R<string> ?', ['"oui"', '"non"', 'string'], 1, 'string n’est pas un nombre, donc on prend ce qui suit les deux-points.'),
    F('Complète : une liste donne "plusieurs", le reste "un".', 'type Combien<T> = T [[extends]] unknown[] [[?]] "plusieurs" : "un"\nconst c: Combien<string[]> = "plusieurs"\nconsole.log(c)', ['is', '=>'], 'extends pose la question, ? sépare la réponse « oui ».'),
    'ts-11#y3',
  ]),
  L('ts-11c', 'infer', 'Attraper un morceau', ['infer'], [
    N('Regarder à l’intérieur', 'infer U attrape le morceau caché, et l’appelle U.', 'Tu secoues un paquet cadeau pour deviner ce qu’il y a dedans. « Est-ce une liste de quelque chose ? Alors, ce quelque chose, appelons-le U. »', 'type Element<T> = T extends (infer U)[] ? U : T\nconst n: Element<number[]> = 3\nconst s: Element<string> = "ok"\nconsole.log(n, s)', '3 ok', '`(infer U)[]` : une liste de quelque chose, nommé U.', '`Element<number[]>` : une liste de nombres, donc number.', '`Element<string>` : pas une liste, donc on garde string.'),
    'ts-11#2',
    F('Complète : on veut ce que contient la promesse.', 'type Contenu<T> = T extends Promise<[[infer]] U> ? [[U]] : T\nconst c: Contenu<Promise<number>> = 5\nconsole.log(c + 1)', ['keyof', 'T'], 'infer attrape le contenu sous le nom U, et on le rend.'),
    'ts-11#5',
  ], ['ts-11#y0']),
  L('ts-11d', 'onNom', 'Renommer les cases', ['void', 'renommer avec as'], [
    N('Une fonction qui ne rend rien', 'void veut dire « cette fonction ne donne pas de résultat ».', 'Une sonnette fait du bruit, mais ne te met rien dans la main.', 'function sonner(fois: number): void {\n  console.log(`Ding ${fois}`)\n}\nsonner(2)', 'Ding 2', '`: void` : elle affiche, elle ne rend rien.'),
    Q('Quelle fonction a pour résultat void ?', ['(n: number) => n * 2', '() => "Salut"', 'Une fonction qui affiche sans return'], 2, 'Elle agit, mais ne rend rien.'),
    N('Changer le nom des cases', 'as `…${ }` donne un nouveau nom à chaque case.', 'La fiche a « titre » et « note ». On fabrique automatiquement « getTitre » et « getNote », deux petites machines qui donnent ces valeurs.\n\n`Capitalize` met la première lettre en majuscule.', 'type Film = { titre: string; note: number }\ntype Lecteurs = {\n  [K in keyof Film as `get${Capitalize<K>}`]: () => Film[K]\n}\nconst l: Lecteurs = { getTitre: () => "Sintel", getNote: () => 8 }\nconsole.log(l.getTitre())', 'Sintel', '`[K in keyof Film]` : prends chaque case.', '`get${Capitalize<K>}` : change son nom, titre devient getTitre.', '`l.getTitre()` : rend Sintel.'),
    'ts-11#4',
    X('ts-11#y2', { plan: ['Parcours `K in keyof T & string` : seulement les cases dont le nom est un texte.', 'Renomme avec `as` et `Capitalize<K>`.', 'Chaque valeur est une fonction `(v: T[K]) => void`.'] }),
  ]),
]
