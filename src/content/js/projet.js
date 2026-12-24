import { L, N, NA, Q, F, B, O, E, R, X, M } from './outils.js'
// Chapitre « Moteur de recherche ».
export default [
  L('js-11g', 'é = e', 'Oublier les accents', ['.replace', '.normalize'], [
    N('Remplacer un morceau', '.replace échange un morceau de texte contre un autre.', 'Comme « Rechercher et remplacer » dans un traitement de texte. Entre `/ /`, tu décris ce que tu cherches. La lettre g à la fin veut dire « partout ».', 'const nom = "big.buck.bunny"\nconsole.log(nom.replace(".", " "))\nconsole.log(nom.replace(/[.]/g, " "))', 'big buck.bunny\nbig buck bunny', 'Avec un simple texte, seul le premier point est remplacé.', 'Avec `/[.]/g`, tous les points sont remplacés.'),
    Q('Que donne "a-b-c".replace(/-/g, "") ?', ['ab-c', 'abc', 'a b c'], 1, 'Tous les tirets sont remplacés par rien.'),
    N('Séparer la lettre de son accent', '.normalize("NFD") décolle les accents des lettres.', 'Le « é » devient un « e » suivi d’un petit accent tout seul. On peut alors jeter les accents avec `replace`.\n\n`\\p{M}` veut dire « n’importe quel accent ». Pas besoin de le retenir : tu peux le recopier.', 'const s = "Été"\nconsole.log(s.length)\nconsole.log(s.normalize("NFD").length)\nconsole.log(s.normalize("NFD").replace(/\\p{M}/gu, ""))', '3\n5\nEte', '« Été » a 3 lettres.', 'Une fois décollés, les 2 accents comptent aussi : 5.', 'On les remplace par rien : il reste Ete.'),
    F('Complète pour enlever les accents de « café ».', 'const mot = "café"\nconsole.log(mot[[.normalize]]("NFD")[[.replace]](/\\p{M}/gu, ""))', ['.split', '.trim'], 'On décolle les accents, puis on les remplace par rien.'),
    E('Écris sansAccent(texte) : "Élève" donne "Eleve".', ['Décolle avec `normalize("NFD")`.', 'Enlève avec `replace(/\\p{M}/gu, "")`.'], '', 'const sansAccent = texte => texte.normalize("NFD").replace(/\\p{M}/gu, "")\nconsole.log(sansAccent("Élève"))', 'texte.normalize("NFD").replace(/\\p{M}/gu, "")', [['Élève donne Eleve', 'sansAccent("Élève") === "Eleve"'], ['ça donne ca', 'sansAccent("ça") === "ca"']]),
  ], [
    E('Écris titreDe(fichier) : "cosmos_laundromat" donne "cosmos laundromat". Tous les _ deviennent des espaces.', ['Remplace partout, avec la lettre g.'], '', 'const titreDe = fichier => fichier.replace(/_/g, " ")\nconsole.log(titreDe("cosmos_laundromat"))', 'replace(/_/g, " ")', [['cosmos_laundromat', 'titreDe("cosmos_laundromat") === "cosmos laundromat"'], ['Plusieurs _', 'titreDe("a_b_c") === "a b c"']]),
  ]),
  L('js-12', 'projet', 'Projet final : recherche', [], [
    N('Ce que tu vas construire', 'Un moteur de recherche pour tes films, qui comprend même sans les accents.', 'Si tu tapes « ete », il doit trouver « Été ». Tu vas écrire quatre petites machines, l’une après l’autre. Tu connais déjà tous les mots : rien de nouveau ici.', 'const s = "Éternel Été"\nconsole.log(s.normalize("NFD").replace(/\\p{M}/gu, "").toLowerCase())', 'eternel ete', 'On part de « Éternel Été ».', 'On sépare les accents des lettres, puis on les enlève.', 'On met tout en minuscules.'),
    'js-12#1', 'js-12#2', 'js-12#3', 'js-12#4',
  ]),
]
