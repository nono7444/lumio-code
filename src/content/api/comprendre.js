import { L, N, P, A, Q, F, B, O, E, X, M, T } from './outils.js'
const FILM = 'const film = {\n  Name: "Sintel",\n  ProductionYear: 2010\n}\n'
const REP = 'const reponse = {\n  TotalRecordCount: 2,\n  Items: [\n    { Name: "Sintel" },\n    { Name: "Big Buck Bunny" }\n  ]\n}\n'
// Chapitre « Comprendre une API ». Une seule image du début à la fin : le guichet.
export default [
  L('api-13', 'API', 'C’est quoi, une API ?', ['API'], [
    P('Une API est un guichet', 'Une API te permet de demander quelque chose à un programme, sans entrer dedans.', 'Pense à un guichet, à la mairie. Tu ne vas pas fouiller dans les bureaux. Tu fais ta demande au guichet, et on te rapporte ton papier.\n\nJellyfin range tes films. Son API est son guichet : ton appli lui demande la liste, il la rapporte.', [['Ton appli', 'Bonjour, je voudrais la liste des films.'], ['Jellyfin', 'La voici : Sintel, Big Buck Bunny.']]),
    'api-13#1',
    M('Associe chaque personne à son rôle.', ['Ton appli', 'Demande la liste'], ['L’API', 'Reçoit la demande'], ['Jellyfin', 'Range les films']),
    'api-13#6',
  ], ['api-13#q9', 'api-13#q13', 'api-13#q14', 'api-13#q15', 'api-13#q17']),
  L('api-13b', 'requête', 'Demande et réponse', ['requête', 'réponse'], [
    P('La requête', 'La requête est ta demande.', 'C’est toujours toi qui commences. Une API ne parle que si on lui pose une question.', [['Ton appli', 'Requête : combien de films as-tu ?']]),
    P('La réponse', 'La réponse est ce qui revient.', 'Une requête, une réponse, et c’est fini. Pour savoir autre chose, tu refais une requête.', [['Ton appli', 'Requête : combien de films as-tu ?'], ['Jellyfin', 'Réponse : 4.']]),
    Q('« Voici les 4 films » : c’est une requête ou une réponse ?', ['Une requête', 'Une réponse'], 1, 'C’est ce qui revient.'),
    Q('Tu ne demandes rien. Que fait l’API ?', ['Elle ne dit rien', 'Elle envoie les films toute seule'], 0, 'Pas de requête, pas de réponse.'),
    'api-13#5',
  ], ['api-13#q1', 'api-13#q2', 'api-13#q7', 'api-13#q11', 'api-13#q12']),
  L('api-13c', 'client', 'Qui parle à qui', ['client', 'serveur'], [
    P('Le client', 'Le client est celui qui demande.', 'Au restaurant, le client commande. Ici, c’est ton appli.', [['Client (ton appli)', 'Je voudrais les films.']]),
    P('Le serveur', 'Le serveur est celui qui répond.', 'Un programme peut faire les deux. Ton serveur Lumio répond à ton appli, et il demande à Jellyfin : ton appli n’a qu’une seule personne à qui parler.', [['Ton appli', 'Je veux voir mes films.'], ['Serveur Lumio', 'Je demande à Jellyfin.'], ['Jellyfin', 'Voici la liste.'], ['Serveur Lumio', 'Tiens, elle est à toi.']]),
    'api-13#3',
    Q('Quand Lumio demande la liste à Jellyfin, qui est le client ?', ['Jellyfin', 'Le serveur Lumio', 'Ton appli'], 1, 'Celui qui demande est le client. Ici, c’est Lumio.'),
    O('Range le voyage d’une demande.', 'Ton appli demande à Lumio\nLumio demande à Jellyfin\nJellyfin répond à Lumio\nLumio répond à ton appli', 'L’aller, puis le retour, par le même chemin.'),
  ], ['api-13#q0', 'api-13#q3', 'api-13#q4', 'api-13#q5', 'api-13#q6', 'api-13#q8', 'api-13#q10', 'api-13#q16', 'api-13#q18', 'api-13#q19']),
  L('api-14', 'URL', 'Lire une adresse', ['la machine et la porte', 'la route'], [
    A('Où aller', 'Le début de l’adresse dit à quelle machine parler, et par quelle porte.', 'La machine, c’est l’immeuble. Le nombre après les deux points, c’est la porte. On l’appelle le port.', [['http://jellyfin', 'La machine à qui tu parles'], [':8096', 'Sa porte, appelée port']]),
    A('Ce que tu veux', 'La fin de l’adresse dit ce que tu veux. Elle s’appelle la route.', 'Une fois à la porte, tu dis « les films, s’il te plaît ». Même porte, autre route : autre chose.', [['http://jellyfin', 'La machine'], [':8096', 'La porte'], ['/Items', 'La route : les films']]),
    'api-14#1', 'api-14#2',
    F('Complète l’adresse des utilisateurs de Jellyfin.', 'const adresse = "http://jellyfin[[:8096]][[/Users]]"', ['/8096', ':Users'], 'La porte après deux points, la route après une barre.'),
    'api-14#y0',
  ], ['api-14#y3', 'api-14#q0']),
  L('api-14b', '?limit=5', 'Préciser sa demande', ['?', '&'], [
    A('Une précision', 'Après le « ? », tu ajoutes une précision.', 'Au guichet, tu ne dis pas seulement « les films », mais « les films, cinq au maximum ». La précision s’écrit nom=valeur.', [['/Items', 'Les films'], ['?', 'Voici une précision'], ['limit=5', 'Cinq au maximum']]),
    A('Encore une', '« & » ajoute une autre précision.', '« & » veut dire « et ». Un seul ? au début, puis des & entre les précisions.', [['/Items', 'Les films'], ['?limit=5', 'Cinq au maximum'], ['&', 'Et aussi'], ['searchTerm=sintel', 'Dont le titre contient « sintel »']]),
    'api-14#5', 'api-14#4', 'api-14#6', 'api-14#7',
  ], ['api-14#y1', 'api-14#y2', 'api-14#q1', 'api-14#q2', 'api-14#q3', 'api-14#q4']),
  L('api-15', 'JSON', 'Lire une réponse', ['JSON'], [
    N('La réponse est une fiche', 'Le JSON est une fiche : un nom à gauche, une valeur à droite.', 'Les API répondent presque toutes en JSON. Tu sais déjà le lire : le nom de la fiche, un point, puis le nom de l’information.\n\nAttention aux majuscules : Jellyfin écrit `Name`, avec un grand N.', FILM + 'console.log(film.Name)', 'Sintel', '`film` est la fiche.', '`film.Name` va chercher ce qui est écrit à droite de `Name`.'),
    'api-15#1', 'api-15#2',
    E('Affiche une phrase : Sintel est sorti en 2010.', ['Prends `Name` et `ProductionYear` dans la fiche.', 'Écris la phrase avec `${ }`.'], FILM, 'console.log(`${film.Name} est sorti en ${film.ProductionYear}`)', '`${film.Name} est sorti en …`', 'Sintel est sorti en 2010'),
    'api-15#y0',
  ]),
  L('api-15b', 'Items[0]', 'Une liste dans la réponse', ['Items'], [
    N('Une liste de fiches', 'Items est la liste des films. Tu avances un pas à la fois.', 'Jellyfin range tes films dans une liste appelée `Items`, et leur nombre dans `TotalRecordCount`.\n\nD’abord la réponse, puis `Items`, puis `[0]`, puis `Name`.', REP + 'console.log(reponse.Items[0].Name)', 'Sintel', '`reponse.Items` est la liste des films.', '`[0]` prend le premier. On compte à partir de zéro.', '`.Name` lit son titre.'),
    'api-15#4', 'api-15#5', 'api-15#6', 'api-15#7', 'api-15#y1',
  ], ['api-15#y2', 'api-15#y3']),
]
