import { L, N, NA, Q, F, B, O, E, X, M, lignes } from './outils.js'
// Chapitre « Compter et regrouper ».
export default [
  L('data-2d', 'count( )', 'Compter les lignes', ['count( )', 'AS'], [
    NA('Combien', 'count(*) compte les lignes.', 'Au lieu de voir toutes les fiches, tu demandes juste combien il y en a.', ['SELECT titre FROM films;', 'titre\nBig Buck Bunny\nSintel\nTears of Steel\nCosmos Laundromat'], 'SELECT count(*) FROM films;', 'count(*)\n4', '`count(*)` : compte toutes les lignes.'),
    N('Donner un nom au résultat', 'AS donne un nom à la colonne.', 'Tu colles une étiquette sur le résultat. C’est plus clair, et ton code peut le retrouver.', 'SELECT count(*) AS total FROM films;', 'total\n4', '`AS total` : la colonne s’appelle total.'),
    Q('Que donne SELECT count(*) FROM utilisateurs WHERE id > 1 ?', ['3', '2', 'Léa'], 1, 'On garde Sam et Zoé, puis on compte.'),
    F('Complète pour compter les demandes, dans une colonne nombre.', 'SELECT [[count(*)]] [[AS]] nombre\nFROM demandes;', ['WHERE', 'SET'], 'Le calcul, puis son étiquette.'),
    'data-2#y0', 'data-2#x0',
  ], ['data-2#y2', 'data-2#4']),
  L('data-2e', 'sum( ) et avg( )', 'Total et moyenne', ['sum( )', 'avg( )'], [
    N('Additionner', 'sum additionne toute une colonne.', 'Le bas du ticket de caisse.', 'SELECT sum(go) AS total FROM films WHERE go > 1.3;', 'total\n3.5', '`sum(go)` : 1.4 + 2.1.'),
    N('Faire la moyenne', 'avg donne la moyenne d’une colonne.', 'Comme ta moyenne à l’école : on additionne, puis on partage.', 'SELECT avg(note) AS moyenne FROM films WHERE annee > 2009 AND annee < 2013;', 'moyenne\n6.5', '`avg(note)` : la moyenne de 7.3 et 5.7.'),
    M('Associe chaque calcul à sa question.', ['count(*)', 'Combien de films ?'], ['sum(go)', 'Quelle place en tout ?'], ['avg(note)', 'Quelle note moyenne ?']),
    F('Complète pour connaître la note moyenne.', 'SELECT [[avg]](note) AS moyenne FROM films;', ['sum', 'count'], 'avg vient de « average », la moyenne.'),
    E('Affiche la place totale (go) des deux films de moins de 1.3 Go.', ['Additionne `go`.', 'Garde les films de moins de 1.3.'], 'SELECT ', 'sum(go) FROM films WHERE go < 1.3;', 'sum(go), puis WHERE.', [lignes('1.9', [1.9])]),
  ], [
    E('Affiche la moyenne des années des films sortis après 2011.', ['Calcule avec `avg(annee)`.', 'Garde avec `WHERE`.'], 'SELECT ', 'avg(annee) FROM films WHERE annee > 2011;', 'avg(annee)', [lignes('2013.5', [2013.5])]),
  ]),
  L('data-2f', 'round( )', 'Arrondir, trouver le plus grand', ['round( )', 'max( )'], [
    NA('Arrondir', 'round(…, 1) garde un seul chiffre après la virgule.', 'Une note de 6.5 est plus facile à lire que 6.466666666666666.\n\nTu peux mettre un calcul dans un autre : d’abord la moyenne, puis l’arrondi.', ['SELECT avg(note) AS moyenne FROM films WHERE annee < 2015;', 'moyenne\n6.466666666666666'], 'SELECT round(avg(note), 1) AS moyenne FROM films WHERE annee < 2015;', 'moyenne\n6.5', '`avg(note)` se calcule en premier.', '`round(…, 1)` arrondit le résultat.'),
    N('Le plus grand', 'max donne la plus grande valeur.', 'min fait l’inverse : il donne la plus petite.', 'SELECT max(note) AS record FROM films;', 'record\n7.3', '`max(note)` : la meilleure note.'),
    Q('Que donne round(3.14159, 2) ?', ['3', '3.14', '3.1'], 1, 'Le 2 : deux chiffres après la virgule.'),
    'data-2#y3',
    E('Affiche l’année du film le plus récent.', ['La plus grande année : `max`.'], 'SELECT ', 'max(annee) FROM films;', 'max(annee)', [lignes('2015', [2015])]),
  ]),
  L('data-2g', 'GROUP BY', 'Faire des paquets', ['GROUP BY'], [
    NA('Un paquet par valeur', 'GROUP BY fait des paquets, puis compte chacun.', 'Tu as un sac de billes de couleur. Tu fais un tas par couleur, puis tu comptes chaque tas. Ici, on fait un tas par état.', ['SELECT titre, etat FROM demandes;', 'titre      etat\nAgent 327  attente\nSpring     prêt\nCharge     attente'], 'SELECT etat, count(*) AS nb FROM demandes GROUP BY etat;', 'etat     nb\nattente  2\nprêt     1', '`GROUP BY etat` : un tas par état.', '`count(*)` : compte chaque tas.'),
    Q('Combien de lignes donne GROUP BY utilisateur_id sur les demandes de Léa (2) et de Sam (1) ?', ['1', '2', '3'], 1, 'Un tas pour Léa, un tas pour Sam.'),
    O('Range cette demande : le nombre de demandes par personne, la plus gourmande en premier.', 'SELECT utilisateur_id, count(*) AS nb\nFROM demandes\nGROUP BY utilisateur_id\nORDER BY nb DESC;', 'On fait les paquets, puis on les trie.'),
    E('Affiche chaque état avec son nombre de demandes, trié par état.', ['Montre `etat` et `count(*)`.', 'Fais un paquet par état.', 'Trie par état.'], 'SELECT ', 'etat, count(*) FROM demandes GROUP BY etat ORDER BY etat;', 'GROUP BY etat, puis ORDER BY etat.', [lignes('attente 2, prêt 1', ['attente', 2], ['prêt', 1])]),
  ], [
    E('Affiche chaque utilisateur_id avec son nombre de demandes en attente, trié par utilisateur_id.', ["Garde d’abord l’état `'attente'`.", 'Fais un paquet par personne.', 'Trie.'], 'SELECT ', "utilisateur_id, count(*) FROM demandes WHERE etat = 'attente' GROUP BY utilisateur_id ORDER BY utilisateur_id;", 'WHERE vient avant GROUP BY.', [lignes('Une chacun', [1, 1], [2, 1])]),
  ]),
  L('data-2h', 'HAVING', 'Garder certains paquets', ['HAVING', 'DISTINCT'], [
    NA('Trier les paquets', 'HAVING garde seulement certains paquets.', 'WHERE choisit des billes, avant de faire les tas. HAVING choisit des tas, une fois qu’ils sont faits.', ['SELECT etat, count(*) AS nb FROM demandes GROUP BY etat;', 'etat     nb\nattente  2\nprêt     1'], 'SELECT etat, count(*) AS nb FROM demandes GROUP BY etat HAVING count(*) > 1;', 'etat     nb\nattente  2', '`HAVING count(*) > 1` : les tas de plus d’une demande.'),
    NA('Sans répéter', 'DISTINCT ne montre chaque valeur qu’une fois.', 'Léa a fait deux demandes, mais c’est une seule personne.', ['SELECT utilisateur_id FROM demandes;', 'utilisateur_id\n1\n1\n2'], 'SELECT DISTINCT utilisateur_id FROM demandes;', 'utilisateur_id\n1\n2', '`DISTINCT` : chaque numéro une seule fois.'),
    Q('Tu veux garder les paquets de 3 lignes ou plus. Quel mot ?', ['WHERE', 'HAVING'], 1, 'Pour des paquets : HAVING. Pour des lignes : WHERE.'),
    F('Complète pour garder les personnes qui ont fait au moins 2 demandes.', 'SELECT utilisateur_id FROM demandes\nGROUP BY utilisateur_id\n[[HAVING]] count(*) >= 2;', ['WHERE', 'DISTINCT'], 'On trie des paquets, donc HAVING.'),
    'data-3#y2',
  ], [
    E('Affiche les états différents des demandes, triés, sans répéter.', ['Utilise `DISTINCT`.', 'Trie par état.'], 'SELECT ', 'DISTINCT etat FROM demandes ORDER BY etat;', 'SELECT DISTINCT etat', [lignes('attente, prêt', ['attente'], ['prêt'])]),
  ]),
]
