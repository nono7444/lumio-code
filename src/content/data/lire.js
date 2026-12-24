import { L, N, NA, Q, F, B, O, E, X, M, lignes } from './outils.js'
// Chapitre « Lire un tableau ».
export default [
  L('data-1', 'SELECT', 'Demander une colonne', ['SELECT', 'FROM'], [
    N('Choisir quoi voir', 'SELECT dit la colonne que tu veux voir.', 'Une base de données range tout dans des tableaux, comme un cahier avec des colonnes.\n\nLe tableau films a une colonne titre, une colonne annee, une colonne note et une colonne go (la place prise).', 'SELECT titre FROM films;', 'titre\nBig Buck Bunny\nSintel\nTears of Steel\nCosmos Laundromat', '`SELECT titre` : montre la colonne titre.', '`;` : fin de la demande.'),
    N('Choisir où chercher', 'FROM dit dans quel tableau chercher.', 'Tu as plusieurs cahiers sur ton bureau. FROM, c’est le cahier que tu ouvres.\n\nIci, le tableau utilisateurs contient les gens de la maison.', 'SELECT nom FROM utilisateurs;', 'nom\nLéa\nSam\nZoé', '`FROM utilisateurs` : ouvre le tableau utilisateurs.'),
    Q('Que montre SELECT annee FROM films ?', ['Les titres des films', 'Les années des films', 'Toutes les colonnes'], 1, 'Le mot après SELECT est la colonne montrée.'),
    F('Complète pour voir les notes des films.', '[[SELECT]] note\n[[FROM]] films;', ['films', 'titre'], 'SELECT quoi, puis FROM où.'),
    E('Affiche la colonne titre du tableau demandes.', ['Écris la colonne après `SELECT`.', 'Écris le tableau après `FROM`.'], 'SELECT ', 'titre FROM demandes;', 'SELECT titre FROM …', [lignes('Les trois demandes', ['Agent 327'], ['Spring'], ['Charge'])]),
  ], [
    E('Affiche les années de tous les films.', ['La colonne s’appelle `annee`.', 'Le tableau s’appelle `films`.'], 'SELECT ', 'annee FROM films;', 'La colonne, puis le tableau.', [lignes('Les quatre années', [2008], [2010], [2012], [2015])]),
  ]),
  L('data-1b', 'SELECT *', 'Plusieurs colonnes', ['la virgule', 'SELECT *'], [
    NA('Deux colonnes', 'Une virgule entre deux colonnes les montre toutes les deux.', 'Comme une liste de courses : du pain, du lait.', ['SELECT titre FROM films;', 'titre\nBig Buck Bunny\nSintel\nTears of Steel\nCosmos Laundromat'], 'SELECT titre, annee FROM films;', 'titre              annee\nBig Buck Bunny     2008\nSintel             2010\nTears of Steel     2012\nCosmos Laundromat  2015', '`titre, annee` : deux colonnes, dans cet ordre.'),
    N('Tout voir', 'L’étoile * veut dire « toutes les colonnes ».', 'Pratique pour découvrir un tableau que tu ne connais pas.', 'SELECT * FROM utilisateurs;', 'id  nom\n1   Léa\n2   Sam\n3   Zoé', '`*` : montre chaque colonne.', 'id est le numéro de la ligne. Chaque personne a le sien.'),
    Q('Tu veux seulement le titre et la note. Qu’écris-tu ?', ['SELECT titre, note', 'SELECT titre note', 'SELECT *'], 0, 'Une virgule entre chaque colonne.'),
    B('On veut le titre et l’année. La base répond : syntax error. Quelle ligne corriger ?', 'SELECT\n  titre,\n  annee\nFROM films;', 'annee', 'annee,', 'Pas de virgule après la dernière colonne.'),
    E('Affiche le titre et l’état de chaque demande.', ['Les colonnes : `titre` et `etat`.', 'Mets une virgule entre les deux.'], 'SELECT ', 'titre, etat FROM demandes;', 'SELECT titre, etat', [lignes('Titre et état', ['Agent 327', 'attente'], ['Spring', 'prêt'], ['Charge', 'attente'])]),
  ], [
    E('Affiche toutes les colonnes de utilisateurs, sans écrire leurs noms.', ['Utilise l’étoile.'], 'SELECT ', '* FROM utilisateurs;', 'SELECT * FROM …', [lignes('Numéro et nom', [1, 'Léa'], [2, 'Sam'], [3, 'Zoé'])]),
  ]),
  L('data-1c', 'WHERE', 'Garder certaines lignes', ['WHERE', '> et <'], [
    NA('Trier les lignes à garder', 'WHERE garde seulement les lignes qui t’intéressent.', 'Un videur à l’entrée : il laisse passer seulement ceux qui remplissent la condition.', ['SELECT titre FROM films;', 'titre\nBig Buck Bunny\nSintel\nTears of Steel\nCosmos Laundromat'], 'SELECT titre FROM films WHERE annee > 2010;', 'titre\nTears of Steel\nCosmos Laundromat', '`WHERE annee > 2010` : garde les films sortis après 2010.'),
    N('Comparer des nombres', '< veut dire plus petit, > veut dire plus grand.', 'La pointe montre toujours le plus petit.\n\nAjoute = pour garder aussi la limite : `>= 7` veut dire « 7 ou plus ».', 'SELECT titre, note FROM films WHERE note >= 7;', 'titre              note\nSintel             7.3\nCosmos Laundromat  7', '`note >= 7` : 7 passe, 6.4 ne passe pas.'),
    Q('Que garde WHERE annee < 2010 ?', ['Les films de 2010', 'Les films d’avant 2010', 'Les films d’après 2010'], 1, '< : plus petit. 2010 n’est pas compris.'),
    F('Complète pour voir les films de 1 Go ou moins.', 'SELECT titre FROM films\n[[WHERE]] go [[<=]] 1;', ['>=', 'FROM'], 'WHERE garde des lignes, <= veut dire « ou moins ».'),
    E('Affiche les titres des films notés moins de 6.', ['Choisis titre dans films.', 'Garde avec `WHERE note < 6`.'], 'SELECT ', 'titre FROM films WHERE note < 6;', 'WHERE note < 6', [lignes('Tears of Steel', ['Tears of Steel'])]),
  ], [
    E('Affiche le titre et la taille (go) des films de plus de 1.3 Go.', ['Deux colonnes : `titre, go`.', 'Garde avec `WHERE go > 1.3`.'], 'SELECT ', 'titre, go FROM films WHERE go > 1.3;', 'Un nombre à virgule s’écrit avec un point.', [lignes('Sintel et Tears of Steel', ['Sintel', 1.4], ['Tears of Steel', 2.1])]),
  ]),
  L('data-1d', "'texte'", 'Chercher un mot', ['WHERE … =', "'texte'"], [
    N('Exactement pareil', '= garde les lignes où la valeur est exactement celle-là.', 'Tu demandes le film sorti en 2010. Pas avant, pas après.\n\nEn SQL, on compare avec un seul =.', 'SELECT titre FROM films WHERE annee = 2010;', 'titre\nSintel', '`annee = 2010` : pile 2010.'),
    N('Un texte entre apostrophes', 'Un texte se met entre deux apostrophes.', 'Sans apostrophes, la base croit que Sintel est le nom d’une colonne. Elle ne la trouve pas.', "SELECT annee FROM films WHERE titre = 'Sintel';", 'annee\n2010', "`'Sintel'` : un texte, pas une colonne."),
    'data-1#3',
    Q('Comment trouver les demandes de l’état prêt ?', ['WHERE etat = prêt', "WHERE etat = 'prêt'", "WHERE 'etat' = prêt"], 1, 'La colonne est nue, le texte est entre apostrophes.'),
    E('Affiche les titres des demandes à l’état attente.', ['Choisis titre dans demandes.', "Garde avec `etat = 'attente'`."], 'SELECT ', "titre FROM demandes WHERE etat = 'attente';", "WHERE etat = 'attente'", [lignes('Agent 327 et Charge', ['Agent 327'], ['Charge'])]),
  ], [
    E('Affiche la note de Big Buck Bunny.', ['Choisis `note` dans films.', 'Garde la ligne avec le bon titre.'], 'SELECT ', "note FROM films WHERE titre = 'Big Buck Bunny';", 'Le titre entre apostrophes.', [lignes('6.4', [6.4])]),
  ]),
  L('data-1e', 'ORDER BY', 'Mettre dans l’ordre', ['ORDER BY', 'DESC'], [
    NA('Trier', 'ORDER BY range les lignes selon une colonne.', 'Comme des livres sur une étagère : par titre, de A à Z. Pour des nombres, du plus petit au plus grand.', ['SELECT titre FROM films;', 'titre\nBig Buck Bunny\nSintel\nTears of Steel\nCosmos Laundromat'], 'SELECT titre FROM films ORDER BY titre;', 'titre\nBig Buck Bunny\nCosmos Laundromat\nSintel\nTears of Steel', '`ORDER BY titre` : de A à Z.'),
    N('À l’envers', 'DESC range du plus grand au plus petit.', 'DESC vient de « descendre ». Tu l’écris juste après la colonne.', 'SELECT titre, note FROM films ORDER BY note DESC;', 'titre              note\nSintel             7.3\nCosmos Laundromat  7\nBig Buck Bunny     6.4\nTears of Steel     5.7', '`note DESC` : la meilleure note en premier.'),
    'data-1#2',
    O('Range cette demande : les films notés 7 ou plus, le meilleur en premier.', 'SELECT titre, note\nFROM films\nWHERE note >= 7\nORDER BY note DESC;', 'Quoi, où, lesquelles, puis dans quel ordre.'),
    'data-1#y0', 'data-1#x0',
  ], ['data-1#4', 'data-1#y1']),
  L('data-1f', 'LIMIT', 'Garder les premiers', ['LIMIT'], [
    NA('Les premiers seulement', 'LIMIT 2 garde les deux premières lignes.', 'Un podium : tu tries d’abord, puis tu gardes les meilleurs. LIMIT se met toujours à la fin.', ['SELECT titre FROM films ORDER BY note DESC;', 'titre\nSintel\nCosmos Laundromat\nBig Buck Bunny\nTears of Steel'], 'SELECT titre FROM films ORDER BY note DESC LIMIT 2;', 'titre\nSintel\nCosmos Laundromat', '`ORDER BY note DESC` : le mieux noté en premier.', '`LIMIT 2` : deux lignes, pas plus.'),
    'data-1#1',
    Q('Comment avoir le film le plus ancien ?', ['ORDER BY annee LIMIT 1', 'ORDER BY annee DESC LIMIT 1', 'LIMIT 1 ORDER BY annee'], 0, 'Du plus petit au plus grand, puis une seule ligne. LIMIT vient en dernier.'),
    'data-1#x1',
  ], [
    E('Affiche les titres des deux films les plus légers.', ['Trie sur `go`.', 'Garde deux lignes.'], 'SELECT ', 'titre FROM films ORDER BY go LIMIT 2;', 'Pas de DESC : le plus petit vient en premier.', [lignes('Big Buck Bunny, puis Cosmos Laundromat', ['Big Buck Bunny'], ['Cosmos Laundromat'])]),
  ]),
  L('data-1g', 'AND et OR', 'Deux conditions', ['AND', 'OR'], [
    N('Et', 'AND garde la ligne si les deux conditions sont vraies.', 'Pour entrer, il faut un billet et une pièce d’identité. Il manque une des deux ? Tu restes dehors.', 'SELECT titre FROM films WHERE note >= 7 AND annee < 2012;', 'titre\nSintel', 'Sintel est noté 7.3 et date de 2010 : les deux sont vrais.', 'Cosmos Laundromat est bien noté, mais trop récent.'),
    N('Ou', 'OR garde la ligne si au moins une condition est vraie.', 'Tu peux payer en carte ou en espèces. Une des deux suffit.', 'SELECT titre FROM films WHERE annee = 2008 OR annee = 2015;', 'titre\nBig Buck Bunny\nCosmos Laundromat', 'Un film ne sort pas deux fois : ici, AND ne donnerait rien.'),
    Q('Tu veux les films légers et bien notés. Quel mot ?', ['AND', 'OR'], 0, 'Il faut les deux à la fois.'),
    F('Complète : les films de moins de 1 Go, ou de plus de 2 Go.', 'SELECT titre FROM films\nWHERE go < 1 [[OR]] go > 2;', ['AND', 'FROM'], 'Une taille ne peut pas être sous 1 et au-dessus de 2 en même temps.'),
    E('Affiche les titres des demandes de la personne 1 qui sont en attente.', ['La personne : `utilisateur_id = 1`.', "L’état : `etat = 'attente'`.", 'Il faut les deux.'], 'SELECT ', "titre FROM demandes WHERE utilisateur_id = 1 AND etat = 'attente';", 'Relie les deux conditions avec AND.', [lignes('Agent 327', ['Agent 327'])]),
  ], [
    E('Affiche les titres des films notés plus de 7, ou sortis avant 2009.', ['Une condition sur `note`.', 'Une condition sur `annee`.', 'Une seule suffit : `OR`.'], 'SELECT ', 'titre FROM films WHERE note > 7 OR annee < 2009;', 'note > 7 OR annee < 2009', [lignes('Big Buck Bunny et Sintel', ['Big Buck Bunny'], ['Sintel'])]),
  ]),
  L('data-1h', 'BETWEEN et LIKE', 'Entre deux, ou qui contient', ['BETWEEN', 'LIKE'], [
    N('Entre deux nombres', 'BETWEEN 2009 AND 2013 garde de 2009 à 2013.', 'Les deux bouts sont compris.', 'SELECT titre, annee FROM films WHERE annee BETWEEN 2009 AND 2013;', 'titre           annee\nSintel          2010\nTears of Steel  2012', '`BETWEEN 2009 AND 2013` : plus court que deux comparaisons.'),
    N('Qui contient', 'LIKE cherche un morceau de texte.', '% veut dire « n’importe quoi ici ». `%steel%` : quelque chose, puis steel, puis quelque chose.\n\nC’est la barre de recherche de ton appli.', "SELECT titre FROM films WHERE titre LIKE '%steel%';", 'titre\nTears of Steel', "`'%steel%'` : steel, n’importe où dans le titre.", 'Majuscule ou minuscule, peu importe.'),
    M('Associe chaque recherche à ce qu’elle garde.', ["LIKE 'S%'", 'Commence par S'], ["LIKE '%S'", 'Finit par S'], ["LIKE '%S%'", 'Contient S']),
    'data-1#y2', 'data-1#y3',
  ], [
    E('Affiche les titres des films qui commencent par C.', ["Cherche avec `LIKE`.", 'Le `%` se met après la lettre.'], 'SELECT ', "titre FROM films WHERE titre LIKE 'C%';", "LIKE 'C%'", [lignes('Cosmos Laundromat', ['Cosmos Laundromat'])]),
  ]),
]
