import { L, N, NA, Q, F, B, O, E, X, M, lignes, base, JN, JF } from './outils.js'
// Chapitre « Une base solide ».
export default [
  L('data-4g', 'ALTER TABLE', 'Ajouter une colonne', ['ALTER TABLE'], [
    NA('Changer un tableau rempli', 'ALTER TABLE … ADD COLUMN ajoute une colonne, sans rien effacer.', 'Tu traces une colonne de plus dans ton cahier. Les lignes déjà écrites restent.', ['SELECT * FROM utilisateurs;', 'id  nom\n1   Léa\n2   Sam\n3   Zoé'], 'ALTER TABLE utilisateurs ADD COLUMN age INTEGER DEFAULT 0;\nSELECT * FROM utilisateurs;', 'id  nom  age\n1   Léa  0\n2   Sam  0\n3   Zoé  0', '`ALTER TABLE utilisateurs` : je change ce tableau.', '`ADD COLUMN age INTEGER` : une colonne en plus.', '`DEFAULT 0` : la valeur pour les lignes déjà là.'),
    Q('Tu ajoutes une colonne. Que deviennent les lignes déjà là ?', ['Elles restent', 'Elles sont effacées'], 0, 'Elles gagnent juste une case.'),
    F('Complète pour ajouter une colonne langue aux films.', 'ALTER TABLE films\n[[ADD COLUMN]] langue [[TEXT]];', ['INSERT INTO', 'VALUES'], 'Ajouter une colonne, son nom, puis son genre.'),
    'data-4#y2',
  ], [
    E('Ajoute à utilisateurs une colonne role, un texte qui vaut membre au départ. Puis affiche les noms et les rôles.', ['`ADD COLUMN role TEXT`.', "`DEFAULT 'membre'`.", 'Affiche `nom, role`.'], '', "ALTER TABLE utilisateurs ADD COLUMN role TEXT DEFAULT 'membre';\nSELECT nom, role FROM utilisateurs;", "ALTER TABLE utilisateurs ADD COLUMN role TEXT DEFAULT 'membre';", [lignes('Tous membres', ['Léa', 'membre'], ['Sam', 'membre'], ['Zoé', 'membre'])]),
  ]),
  L('data-4h', 'BEGIN', 'Tout ou rien', ['BEGIN', 'COMMIT'], [
    N('Ouvrir un bloc', 'Après BEGIN, les changements attendent.', 'Tu remplis ton panier. Tant que tu n’as pas payé, rien n’est acheté.\n\nSi le courant coupe au milieu, la base oublie tout le bloc : pas de travail à moitié fait.', "BEGIN;\nUPDATE demandes SET etat = 'prêt' WHERE id = 1;\nSELECT titre, etat FROM demandes WHERE id = 1;\nCOMMIT;", 'titre      etat\nAgent 327  prêt', '`BEGIN;` : début du bloc.', 'Les ordres suivants vont ensemble.'),
    N('Enregistrer le bloc', 'COMMIT enregistre tout d’un coup.', 'Tu passes à la caisse : tout le panier est à toi.', "BEGIN;\nDELETE FROM demandes WHERE id = 2;\nINSERT INTO films (titre, annee) VALUES ('Spring', 2019);\nCOMMIT;\nSELECT count(*) AS films FROM films;", 'films\n5', 'Spring quitte les demandes et entre dans les films.', '`COMMIT;` : les deux changements sont gardés.'),
    Q('Le serveur s’éteint après BEGIN, avant COMMIT. Que se passe-t-il ?', ['La moitié est gardée', 'Rien n’est gardé', 'Tout est gardé'], 1, 'Tout ou rien. Sans COMMIT, rien.'),
    O('Range : on passe la demande 3 à prêt, en un bloc, puis on regarde.', "BEGIN;\nUPDATE demandes SET etat = 'prêt' WHERE id = 3;\nCOMMIT;\nSELECT etat FROM demandes WHERE id = 3;", 'Ouvrir, changer, enregistrer, regarder.'),
    'data-4#y3',
  ]),
  L('data-4i', 'CREATE INDEX', 'Trouver plus vite', ['CREATE INDEX'], [
    N('Le sommaire', 'Un index est le sommaire d’un livre : on va droit à la bonne page.', 'Sans sommaire, la base lit toutes les lignes, une par une. Avec 4 films, tu ne vois rien. Avec 100 000, tu attends.\n\nLe résultat affiché est le même. Il arrive juste plus vite.', "CREATE INDEX films_annee ON films(annee);\nSELECT titre FROM films WHERE annee = 2012;", 'titre\nTears of Steel', '`films_annee` : le nom du sommaire. C’est toi qui le choisis.', '`ON films(annee)` : la colonne où l’on cherche souvent.'),
    'data-4#3',
    Q('Pourquoi ne pas mettre un index partout ?', ['Chaque ajout devient un peu plus lent', 'C’est interdit'], 0, 'À chaque nouvelle ligne, il faut aussi mettre le sommaire à jour.'),
    F('Complète : on cherche souvent les demandes par état.', '[[CREATE INDEX]] demandes_etat\nON [[demandes(etat)]];', ['CREATE TABLE', 'etat(demandes)'], 'Le nom du sommaire, puis le tableau et sa colonne.'),
    E('Crée un index nommé films_note sur la colonne note de films.', ['Écris `CREATE INDEX`, puis son nom.', 'Dis où avec `ON films(note)`.'], '', 'CREATE INDEX films_note ON films(note);', 'CREATE INDEX nom ON tableau(colonne);', [base('L’index existe', "SELECT tbl_name FROM sqlite_master WHERE type = 'index' AND name = 'films_note'", ['films'])]),
  ]),
  L('data-4j', '?', 'SQL depuis ton serveur', ['db.prepare', '?'], [
    JN('Poser la question depuis ton code', 'db.prepare prépare la demande, .all( ) la lance et rend une liste.', 'db est ta base de données, ouverte dans ton serveur. Tu écris ta demande SQL dans un texte.', 'const films = db.prepare("SELECT titre FROM films").all()\nres.json(films)', '[{ "titre": "Sintel" }, …]', '`db.prepare("…")` : ta demande SQL.', '`.all()` : donne-moi toutes les lignes.'),
    JN('Le point d’interrogation te protège', 'Ne colle jamais ce que quelqu’un a écrit dans ta demande. Mets un ? à la place.', 'Un tricheur pourrait écrire, dans la case de recherche, un ordre qui efface ton tableau. Avec `?`, la base lit son texte comme un simple mot, jamais comme un ordre.', 'const q = req.query.q\nconst films = db.prepare("SELECT * FROM films WHERE titre = ?").all(q)\nres.json(films)', '[{ "titre": "Sintel", "annee": 2010 }]', '`titre = ?` : une place vide, gardée au chaud.', '`.all(q)` : la valeur arrive à part.'),
    'data-4#1',
    JF('Complète pour chercher les films d’une année, sans danger.', 'const an = req.query.an\nconst films = db.prepare("SELECT * FROM films WHERE annee = [[?]]").all([[an]])', ['an?', '*'], 'Une place vide dans la demande, et la valeur dans .all( ).'),
    Q('Où met-on ce que la personne a tapé ?', ['Collé dans la demande SQL', 'Dans .all( ), à part', 'Dans le nom du tableau'], 1, 'La demande garde un ?, la valeur voyage à part.'),
  ]),
]
