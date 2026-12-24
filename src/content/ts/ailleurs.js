import { L, N, NA, Q, F, B, O, E, R, X, M, ok, non } from './outils.js'
// Chapitre « Ce qui vient d’ailleurs ».
export default [
  L('ts-8', 'JSON', 'Lire du JSON', ['JSON.parse', 'as'], [
    N('Du texte qui décrit une fiche', 'JSON.parse transforme un texte en vraie fiche.', 'Internet ne transporte que du texte. Une fiche voyage donc pliée dans une enveloppe : c’est le JSON. `JSON.parse` la déplie à l’arrivée.', 'const recu: string = \'{"titre":"Sintel","note":8}\'\nconst film = JSON.parse(recu)\nconsole.log(film.titre)', 'Sintel', '`recu` n’est qu’un long texte.', '`JSON.parse(recu)` : maintenant, c’est une fiche.', 'TypeScript ne sait pas ce qu’il y a dedans : il ne peut rien vérifier.'),
    Q('JSON.parse("[1, 2, 3]").length vaut…', ['9', '3', 'Une erreur'], 1, 'Le texte est devenu une vraie liste de trois nombres.'),
    N('Faire une promesse à TypeScript', 'as Film veut dire « crois-moi, c’est un Film ».', 'Tu dis au contrôleur « j’ai mon billet », et il te laisse passer sans regarder. Pratique, mais si c’est faux, le problème arrive plus tard.', 'type Film = { titre: string }\nconst film = JSON.parse(\'{"titre":"Sintel"}\') as Film\nconsole.log(film.titre.toUpperCase())', 'SINTEL', '`as Film` : TypeScript te croit sur parole.', 'Ici c’est vrai, donc tout va bien.'),
    'ts-8#2',
    E('Lis le texte reçu, promets que c’est un Joueur, puis affiche ses points.', ['Transforme avec `JSON.parse`.', 'Ajoute `as Joueur`.'], 'type Joueur = { nom: string; points: number }\nconst recu: string = \'{"nom":"Ana","points":12}\'\n', 'const j = JSON.parse(recu) as Joueur\nconsole.log(j.points)', 'JSON.parse(recu) as Joueur', ['12', ['Lu avec JSON.parse', /JSON\.parse\(\s*recu\s*\)/], non('points est un nombre', 'const t: string = j.points')]),
  ]),
  L('ts-8b', 'unknown', 'Ne pas croire ce qui arrive', ['unknown'], [
    NA('Je ne sais pas ce que c’est', 'unknown veut dire « je dois vérifier avant de m’en servir ».', 'Tu reçois un colis sans nom. Tu l’ouvres prudemment. Une réponse d’internet, c’est pareil.\n\n`any` laisse tout passer. `unknown` t’oblige à regarder.', ['const recu: unknown = "bonjour"\nconsole.log(recu.length)', 'Refusé : on ne sait pas encore ce que c’est.'], 'const recu: unknown = "bonjour"\nif (typeof recu === "string") {\n  console.log(recu.length)\n}', '7', '`recu: unknown` : un colis fermé.', '`typeof recu === "string"` : on a regardé, c’est du texte.', 'Maintenant, on peut compter ses lettres.'),
    F('Complète pour doubler x, seulement si c’est un nombre.', 'function doubler(x: [[unknown]]): number {\n  if ([[typeof]] x === "number") return x * 2\n  return 0\n}\nconsole.log(doubler(4), doubler("a"))', ['keyof', 'number'], 'On accepte l’inconnu, puis on demande la sorte.'),
    'ts-8#y2',
    E('Écris texteOuRien(x) : x est inconnu. Rends-le si c’est du texte, sinon "".', ['Entrée : `unknown`.', 'Demande la sorte avec `typeof`.'], '', 'function texteOuRien(x: unknown): string {\n  return typeof x === "string" ? x : ""\n}\nconsole.log(texteOuRien("ok"))', 'typeof x === "string" ? x : ""', ['ok', ['Un nombre donne ""', 'texteOuRien(3) === ""'], ok('Tout est accepté à l’entrée', 'texteOuRien({ a: 1 })')]),
  ]),
  L('ts-8c', 'is', 'Un contrôleur', ['is', '.every'], [
    N('Vérifier une fois pour toutes', 'x is string veut dire « si je réponds oui, c’est bien du texte ».', 'Un contrôleur met un tampon sur ton billet. Après lui, plus personne ne te redemande rien : TypeScript fait confiance au tampon.', 'function estTexte(x: unknown): x is string {\n  return typeof x === "string"\n}\nconst recu: unknown = "Sintel"\nif (estTexte(recu)) console.log(recu.toUpperCase())', 'SINTEL', '`x is string` : ce que garantit un « oui ».', '`if (estTexte(recu))` : tamponné, on s’en sert comme d’un texte.'),
    'ts-8#3',
    N('Tous, sans exception', '.every répond true si toutes les choses conviennent.', '« Tout le monde a sa ceinture ? » Une seule personne sans ceinture, et la réponse est non.', 'console.log([4, 8].every((n) => n > 3))\nconsole.log([4, 1].every((n) => n > 3))', 'true\nfalse', '4 et 8 dépassent 3 : oui.', '1 ne dépasse pas 3 : non.'),
    Q('Quelle question pose [1, 2].every((n) => n > 1) ?', ['Y en a-t-il un au-dessus de 1 ?', 'Sont-ils tous au-dessus de 1 ?', 'Combien dépassent 1 ?'], 1, 'every veut dire « tous ». Pour « au moins un », c’est some.'),
    'ts-8#x0',
  ], ['ts-8#y3']),
  L('ts-8d', 'in', 'Vérifier une fiche', ['"case" in x', 'Number.isNaN'], [
    N('Cette case existe-t-elle ?', '"titre" in x demande si la fiche a une case titre.', 'Le contrôleur vérifie dans l’ordre : est-ce une fiche ? A-t-elle un titre ? Ce titre est-il du texte ? Au premier « non », il s’arrête.', 'type Film = { titre: string }\nfunction estFilm(x: unknown): x is Film {\n  return typeof x === "object" && x !== null\n    && "titre" in x && typeof x.titre === "string"\n}\nconsole.log(estFilm({ titre: "Sintel" }), estFilm({ nom: "Lou" }))', 'true false', '`typeof x === "object"` : c’est une fiche…', '`x !== null` : … et pas du vide.', '`"titre" in x` : elle a une case titre.', 'Et cette case contient du texte.'),
    'ts-8#1',
    N('Un nombre qui n’en est pas un', 'Number.isNaN(x) dit si un calcul a donné n’importe quoi.', 'NaN veut dire « pas un nombre ». C’est ce que tu obtiens en calculant avec du texte, par exemple. Mais `typeof NaN` répond quand même "number" !', 'const rate: number = Math.round("a" as any)\nconsole.log(typeof rate)\nconsole.log(Number.isNaN(rate))', 'number\ntrue', 'Arrondir "a" n’a pas de sens : rate vaut NaN.', 'Pourtant, sa sorte est « number ».', '`Number.isNaN` attrape ce cas.'),
    'ts-8#y0', 'ts-8#4',
  ], ['ts-8#y1']),
  L('ts-9', 'Promise', 'Une réponse plus tard', ['Promise<T>'], [
    N('Un ticket de commande', 'Promise<string> veut dire « du texte, dans un moment ».', 'Tu n’as pas encore le plat, mais le ticket dit ce que tu vas recevoir.', 'async function plat(): Promise<string> {\n  return "Pizza"\n}\nasync function main() {\n  const p = await plat()\n  console.log(p.toUpperCase())\n}\nmain()', 'PIZZA', '`async` : cette machine prend du temps.', '`Promise<string>` : elle promet du texte.', '`await plat()` : on attend, et on reçoit le texte.'),
    'ts-9#2',
    X('ts-9#3', { q: 'Complète : la fonction promet un T, et on annonce que le JSON lu est un T.', code: 'async function lire<T>(texte: string): ___<T> {\n  return JSON.parse(texte) ___ T\n}\nlire<number>("8").then((n) => console.log(n + 1))' }),
    'ts-9#x0', 'ts-9#y1',
  ], ['ts-9#y0', 'ts-9#y3']),
  L('ts-9b', 'ok / raté', 'Réussi ou raté', ['réussi ou raté', 'instanceof'], [
    N('Répondre « réussi » ou « raté »', 'Au lieu de planter, la machine dit si ça a marché.', 'Comme un résultat d’examen : soit « réussi, voici ta note », soit « raté, voici pourquoi ». Celui qui le lit doit regarder les deux cas.', 'type Resultat<T> = { ok: true; valeur: T } | { ok: false; erreur: string }\n\nfunction lire(r: Resultat<number>): string {\n  return r.ok ? String(r.valeur) : r.erreur\n}\nconsole.log(lire({ ok: true, valeur: 8 }))\nconsole.log(lire({ ok: false, erreur: "404" }))', '8\n404', '`ok: true` : réussi, avec la valeur.', '`ok: false` : raté, avec l’explication.', '`r.ok ?` : on regarde d’abord si ça a marché.'),
    'ts-9#y2',
    N('Est-ce sorti de ce moule ?', 'e instanceof Error demande « est-ce une vraie erreur ? ».', '`catch` peut attraper n’importe quoi, même un simple texte. Avant de lire `.message`, on vérifie que ça sort bien du moule Error.', 'function dire(e: unknown): string {\n  return e instanceof Error ? e.message : String(e)\n}\nconsole.log(dire(new Error("Éteint")))\nconsole.log(dire("panne"))', 'Éteint\npanne', '`e instanceof Error` : oui, on lit son message.', 'Sinon, on transforme e en texte.'),
    F('Complète pour lire l’erreur sans risque.', 'try {\n  throw new Error("Plus de place")\n} catch (e) {\n  if (e [[instanceof]] Error) console.log(e[[.message]])\n}', ['typeof', '.length'], 'On vérifie le moule, puis on lit le message.'),
    'ts-9#4',
  ]),
]
