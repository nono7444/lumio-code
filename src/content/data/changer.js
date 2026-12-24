import { L, N, NA, Q, F, B, O, E, X, lignes, base } from './outils.js'
// Chapitre « Changer un tableau ».
export default [
  L('data-2', 'INSERT', 'Ajouter une ligne', ['INSERT INTO', 'VALUES'], [
    N('Où écrire', 'INSERT INTO ajoute une ligne dans un tableau.', 'Tu écris une nouvelle ligne dans le cahier. Entre parenthèses, tu dis quelles cases tu remplis.', "INSERT INTO utilisateurs (nom) VALUES ('Max');\nSELECT * FROM utilisateurs;", 'id  nom\n1   Léa\n2   Sam\n3   Zoé\n4   Max', '`INSERT INTO utilisateurs (nom)` : une nouvelle ligne, je remplis la case nom.', 'Le numéro 4 se met tout seul.'),
    N('Quoi écrire', 'VALUES donne les valeurs, dans le même ordre que les cases.', 'La première valeur va dans la première case, la deuxième dans la deuxième.', "INSERT INTO films (titre, annee) VALUES ('Spring', 2019);\nSELECT titre, annee FROM films WHERE annee > 2012;", 'titre              annee\nCosmos Laundromat  2015\nSpring             2019', "`'Spring'` va dans titre.", '`2019` va dans annee.'),
    X('data-2#2', { bank: ['INTO', 'VALUES', 'FROM', 'WHERE'] }),
    Q("Que range INSERT INTO films (annee, titre) VALUES (2013, 'Caminandes') ?", ['Le titre 2013', 'L’année 2013 et le titre Caminandes', 'Rien, l’ordre est faux'], 1, 'Les valeurs suivent l’ordre des cases que tu as écrites.'),
    E('Ajoute la personne Ana dans utilisateurs, puis affiche tout le tableau.', ['Ajoute avec `INSERT INTO utilisateurs (nom)`.', 'Donne la valeur avec `VALUES`.', 'Affiche tout avec l’étoile.'], '', "INSERT INTO utilisateurs (nom) VALUES ('Ana');\nSELECT * FROM utilisateurs;", 'Un texte se met entre apostrophes.', [base('Ana est enregistrée', "SELECT nom FROM utilisateurs WHERE nom = 'Ana'", ['Ana']), lignes('Quatre personnes', [1, 'Léa'], [2, 'Sam'], [3, 'Zoé'], [4, 'Ana'])]),
  ], [
    E('Ajoute le film Charge, sorti en 2022, noté 6.8. Puis affiche son titre et sa note.', ['Trois cases : titre, annee, note.', 'Trois valeurs, dans le même ordre.', 'Affiche la ligne de Charge.'], '', "INSERT INTO films (titre, annee, note) VALUES ('Charge', 2022, 6.8);\nSELECT titre, note FROM films WHERE titre = 'Charge';", 'INSERT INTO films (titre, annee, note) VALUES (…);', [base('Charge est enregistré', "SELECT annee, note FROM films WHERE titre = 'Charge'", [2022, 6.8]), lignes('Charge, 6.8', ['Charge', 6.8])]),
  ]),
  L('data-2b', 'UPDATE', 'Changer une ligne', ['UPDATE', 'SET'], [
    N('Changer un tableau', 'UPDATE change des lignes qui existent déjà.', 'Tu prends la gomme et tu réécris une case.\n\nDis toujours quelle ligne avec WHERE. Sinon, toutes les lignes changent.', "UPDATE demandes SET etat = 'prêt' WHERE id = 1;\nSELECT titre, etat FROM demandes;", 'titre      etat\nAgent 327  prêt\nSpring     prêt\nCharge     attente', '`UPDATE demandes` : je change le tableau demandes.', '`WHERE id = 1` : seulement la ligne 1.'),
    N('La nouvelle valeur', 'SET dit quelle case changer, et ce qu’on écrit dedans.', 'Tu peux changer deux cases d’un coup, avec une virgule.', "UPDATE films SET note = 9, go = 3 WHERE titre = 'Sintel';\nSELECT titre, note, go FROM films WHERE titre = 'Sintel';", 'titre   note  go\nSintel  9     3', '`SET note = 9, go = 3` : deux cases, deux nouvelles valeurs.'),
    'data-2#1',
    O('Range cette demande : Charge passe à prêt.', "UPDATE demandes\nSET etat = 'prêt'\nWHERE titre = 'Charge';", 'Quel tableau, quel changement, quelle ligne.'),
    'data-2#y1',
  ], [
    E('La personne Sam s’appelle maintenant Samuel. Change son nom, puis affiche tous les noms, triés.', ['Change avec `UPDATE utilisateurs`.', 'Donne le nouveau nom avec `SET`.', 'Vise Sam avec `WHERE`.'], '', "UPDATE utilisateurs SET nom = 'Samuel' WHERE nom = 'Sam';\nSELECT nom FROM utilisateurs ORDER BY nom;", "SET nom = 'Samuel' WHERE nom = 'Sam'", [lignes('Léa, Samuel, Zoé', ['Léa'], ['Samuel'], ['Zoé'])]),
  ]),
  L('data-2c', 'DELETE', 'Enlever une ligne', ['DELETE FROM'], [
    NA('Effacer', 'DELETE FROM enlève des lignes.', 'Tu arraches une ligne du cahier. Elle ne revient pas.\n\nSans WHERE, tu vides tout le tableau. Astuce : fais d’abord un SELECT avec le même WHERE, pour voir ce qui va partir.', ['SELECT titre FROM films;', 'titre\nBig Buck Bunny\nSintel\nTears of Steel\nCosmos Laundromat'], 'DELETE FROM films WHERE note < 6;\nSELECT titre FROM films;', 'titre\nBig Buck Bunny\nSintel\nCosmos Laundromat', '`DELETE FROM films` : j’efface dans films.', '`WHERE note < 6` : seulement ceux-là.'),
    Q('Que fait DELETE FROM films; sans WHERE ?', ['Rien', 'Il efface tous les films', 'Il efface le premier film'], 1, 'Sans WHERE, toutes les lignes sont visées.'),
    F('Complète pour effacer la demande numéro 2.', '[[DELETE FROM]] demandes\n[[WHERE]] id = 2;', ['SET', 'UPDATE'], 'Où effacer, puis quelle ligne.'),
    'data-2#x1',
  ], [
    E('Efface les demandes déjà prêtes, puis affiche les titres qui restent.', ["Vise l’état `'prêt'`.", 'Affiche les titres.'], '', "DELETE FROM demandes WHERE etat = 'prêt';\nSELECT titre FROM demandes;", "WHERE etat = 'prêt'", [lignes('Agent 327 et Charge', ['Agent 327'], ['Charge'])]),
  ]),
]
