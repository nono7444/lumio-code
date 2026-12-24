import { L, N, NA, Q, F, B, O, E, X, M, lignes } from './outils.js'
// Chapitre « Relier deux tableaux ».
export default [
  L('data-3', 'f.titre', 'De quel tableau ?', ['tableau.colonne', 'un petit nom'], [
    N('Dire de quel tableau', 'films.titre veut dire : la colonne titre du tableau films.', 'Deux Camille dans la classe ? Tu ajoutes le nom de famille. Ici, films et demandes ont chacun une colonne titre.', 'SELECT films.titre FROM films WHERE films.note > 7;', 'titre\nSintel', '`films.titre` : le tableau, un point, la colonne.'),
    N('Un petit nom', 'FROM films f : dans cette demande, films s’appelle f.', 'Un surnom, pour écrire moins. Il ne sert que dans cette demande.', 'SELECT f.titre, f.note FROM films f WHERE f.note > 7;', 'titre   note\nSintel  7.3', '`films f` : f est le surnom de films.', '`f.titre` : la colonne titre de films.'),
    Q('Après FROM utilisateurs u, comment écrire la colonne nom ?', ['u.nom', 'nom.u', 'utilisateurs-nom'], 0, 'Le surnom, un point, la colonne.'),
    F('Complète pour voir les titres des demandes.', 'SELECT [[d.titre]] FROM demandes [[d]];', ['titre.d', 'd-titre'], 'demandes reçoit le surnom d.'),
    E('Donne le surnom u à utilisateurs, et affiche les noms avec u.nom.', ['Écris `u.nom` après SELECT.', 'Écris le surnom juste après le tableau.'], 'SELECT ', 'u.nom FROM utilisateurs u ORDER BY u.id;', 'FROM utilisateurs u', [lignes('Léa, Sam, Zoé', ['Léa'], ['Sam'], ['Zoé']), { say: 'Avec le surnom u', src: /u\.nom[\s\S]*utilisateurs\s+(AS\s+)?u\b/i }], { sol: 'SELECT u.nom FROM utilisateurs u ORDER BY u.id;' }),
  ]),
  L('data-3b', 'JOIN', 'Relier deux tableaux', ['JOIN', 'ON'], [
    NA('Mettre deux tableaux ensemble', 'JOIN colle deux tableaux côte à côte.', 'Dans les demandes, on écrit seulement « personne numéro 1 ». Son nom est dans l’autre tableau.\n\nSi Léa change de nom, tu ne le corriges qu’à un endroit.', ['SELECT utilisateur_id, titre FROM demandes;', 'utilisateur_id  titre\n1               Agent 327\n1               Spring\n2               Charge'], 'SELECT u.nom, d.titre\nFROM demandes d\nJOIN utilisateurs u ON u.id = d.utilisateur_id\nORDER BY d.id;', 'nom  titre\nLéa  Agent 327\nLéa  Spring\nSam  Charge', '`FROM demandes d` : pars des demandes.', '`JOIN utilisateurs u` : ajoute les personnes.'),
    N('Comment les relier', 'ON dit quelles colonnes doivent être égales.', 'Au vestiaire, ton ticket porte le numéro de ton manteau. On relie le ticket et le manteau par ce numéro.', "SELECT d.titre, u.nom\nFROM utilisateurs u\nJOIN demandes d ON d.utilisateur_id = u.id\nWHERE u.nom = 'Sam';", 'titre   nom\nCharge  Sam', '`ON d.utilisateur_id = u.id` : le même numéro des deux côtés.', '`WHERE` vient après le JOIN.'),
    'data-3#1',
    O('Range cette demande : les titres en attente, avec le nom de la personne.', "SELECT d.titre, u.nom\nFROM demandes d\nJOIN utilisateurs u ON u.id = d.utilisateur_id\nWHERE d.etat = 'attente';", 'Un tableau, l’autre tableau, puis les lignes à garder.'),
    'data-3#x0', 'data-3#y0',
  ], ['data-3#y3']),
  L('data-3c', 'LEFT JOIN', 'Garder tout le monde', ['LEFT JOIN', 'IS NULL'], [
    NA('Personne n’est oublié', 'LEFT JOIN garde aussi ceux qui n’ont rien en face.', 'Zoé n’a rien demandé. Avec JOIN, Zoé disparaît. Avec LEFT JOIN, Zoé reste, avec une case vide.', ['SELECT u.nom, d.titre\nFROM utilisateurs u\nJOIN demandes d ON d.utilisateur_id = u.id;', 'nom  titre\nLéa  Agent 327\nLéa  Spring\nSam  Charge'], 'SELECT u.nom, d.titre\nFROM utilisateurs u\nLEFT JOIN demandes d ON d.utilisateur_id = u.id;', 'nom  titre\nLéa  Agent 327\nLéa  Spring\nSam  Charge\nZoé  NULL', '`LEFT` : gauche. On garde tout le premier tableau.', '`NULL` : la case est vide.'),
    N('Trouver les cases vides', 'IS NULL veut dire « est vide ».', 'Une case vide n’est égale à rien. On ne peut pas écrire = NULL : il faut IS NULL.', 'SELECT u.nom\nFROM utilisateurs u\nLEFT JOIN demandes d ON d.utilisateur_id = u.id\nWHERE d.id IS NULL;', 'nom\nZoé', '`d.id IS NULL` : aucune demande en face.'),
    'data-3#2',
    Q('Comment garder les lignes où note est vide ?', ['WHERE note IS NULL', 'WHERE note = NULL', "WHERE note = ''"], 0, 'Vide se teste avec IS NULL.'),
    'data-3#y1',
  ], [
    E('Affiche les noms et les titres demandés, même pour les gens sans demande. Trie par nom, puis par titre.', ['Pars des utilisateurs.', 'Relie avec `LEFT JOIN`.', 'Trie sur `u.nom, d.titre`.'], 'SELECT u.nom, d.titre\nFROM utilisateurs u\n', 'LEFT JOIN demandes d ON d.utilisateur_id = u.id\nORDER BY u.nom, d.titre;', 'LEFT JOIN demandes d ON …', [lignes('Quatre lignes, Zoé comprise', ['Léa', 'Agent 327'], ['Léa', 'Spring'], ['Sam', 'Charge'], ['Zoé', null])]),
  ]),
  L('data-3d', 'count(d.id)', 'Compter, même zéro', ['count(d.id)'], [
    NA('Compter les cases remplies', 'count(d.id) compte seulement les cases qui ne sont pas vides.', 'count(*) compte les lignes. Zoé a une ligne, mais vide : count(*) dirait 1. count(d.id) dit 0.', ['SELECT u.nom, count(*) AS nb\nFROM utilisateurs u\nLEFT JOIN demandes d ON d.utilisateur_id = u.id\nGROUP BY u.id;', 'nom  nb\nLéa  2\nSam  1\nZoé  1'], 'SELECT u.nom, count(d.id) AS nb\nFROM utilisateurs u\nLEFT JOIN demandes d ON d.utilisateur_id = u.id\nGROUP BY u.id;', 'nom  nb\nLéa  2\nSam  1\nZoé  0', '`count(d.id)` : la case vide de Zoé ne compte pas.'),
    Q('Trois lignes, dont une avec une note vide. Que donne count(note) ?', ['3', '2', '1'], 1, 'La case vide ne compte pas.'),
    B('Zoé n’a rien demandé, mais on affiche 1. Quelle ligne corriger ?', 'SELECT u.nom,\n  count(d.id) AS nb\nFROM utilisateurs u\nLEFT JOIN demandes d ON d.utilisateur_id = u.id\nGROUP BY u.id;', 'count(d.id) AS nb', 'count(*) AS nb', 'count(*) compte aussi la ligne vide de Zoé.'),
    'data-3#4',
  ]),
]
