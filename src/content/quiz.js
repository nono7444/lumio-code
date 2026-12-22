// Questions en plus pour les leçons qui expliquent sans code : assez pour refaire des séries.
import { Q, F, M, O } from './make.js'
export default {
  'api-13': [
    Q('Qui commence toujours la conversation ?', ['Le serveur', 'Le client', 'Les deux en même temps'], 1, 'Une API attend qu’on lui pose une question.'),
    Q('« Voici la liste des films » : c’est…', ['Une requête', 'Une réponse'], 1, 'C’est ce qui revient après la demande.'),
    Q('« Donne-moi les films de 2010 » : c’est…', ['Une requête', 'Une réponse'], 0, 'C’est la demande envoyée par ton appli.'),
    Q('Ton iPhone affiche les films rangés sur ton serveur. Qui est le client ?', ['L’appli sur l’iPhone', 'Jellyfin', 'Le film'], 0, 'Le client est celui qui demande.'),
    Q('Jellyfin est éteint. Que se passe-t-il quand ton appli demande les films ?', ['Elle les reçoit quand même', 'Personne ne répond au guichet', 'Les films sont effacés'], 1, 'Pas de serveur, pas de réponse. Ton appli doit prévoir un message pour ce cas.'),
    Q('Une application météo affiche la température. D’où vient-elle, le plus souvent ?', ['D’une API météo', 'De l’appareil photo', 'Elle la devine'], 0, 'L’appli demande à un serveur météo, qui répond avec les chiffres.'),
    Q('Dans Lumio, à qui parle ton appli ?', ['À Jellyfin, Radarr et AllDebrid un par un', 'À ton serveur Lumio', 'À personne'], 1, 'Le serveur Lumio s’occupe des autres guichets.'),
    M('Au guichet, qui est qui ?', [['Le visiteur', 'Ton appli'], ['Le guichet', 'L’API'], ['Les bureaux', 'Jellyfin'], ['Le papier rendu', 'La réponse']]),
    O('Range une conversation avec une API.', ['Le client pose sa question', 'Le serveur prépare la réponse', 'Le serveur répond', 'Le client utilise la réponse'], 'Question, travail, réponse, utilisation.'),
  ],
  'api-14': [
    Q('Dans http://sonarr:8989/series, quelle est la route ?', ['sonarr', ':8989', '/series'], 2, 'La route vient après la porte, et commence par /.'),
    Q('À quoi sert le « ? » dans une adresse ?', ['À poser une question à quelqu’un', 'À annoncer les précisions', 'À faire joli'], 1, 'Tout ce qui suit est de la forme nom=valeur.'),
    Q('Tu veux ajouter une deuxième précision. Quel signe mets-tu devant ?', ['?', '&', '/'], 1, '« ? » pour la première, « & » pour les suivantes.'),
    F('Demande 10 films qui contiennent « silo ».', '"/Items?limit=10___searchTerm=___"', ['&', 'silo', '?', '10'], ['&', 'silo'], '& ajoute une précision, searchTerm donne le texte.'),
    M('Associe chaque signe à son rôle.', [[':', 'Avant la porte'], ['/', 'Avant la route'], ['?', 'Avant la première précision'], ['&', 'Avant les suivantes']]),
  ],
  'api-16': [
    Q('Tu veux supprimer ton doute : « ce film est-il dans ma bibliothèque ? ». GET ou POST ?', ['GET', 'POST'], 0, 'Tu lis une information, tu n’envoies rien.'),
    Q('Tu envoies une demande de film à Radarr. GET ou POST ?', ['GET', 'POST'], 1, 'Tu donnes quelque chose au serveur : un film à ajouter.'),
    Q('Tu reçois 401. Que fais-tu ?', ['J’attends', 'Je vérifie ma clé', 'Je redémarre le serveur'], 1, '401 veut dire « je ne sais pas qui tu es ».'),
    Q('Tu reçois 404. Que vérifies-tu ?', ['L’adresse', 'La clé', 'Le Wi-Fi'], 0, 'Le serveur a répondu, mais rien n’existe à cette adresse. Souvent, c’est une faute de frappe.'),
    Q('Un code commence par 2. Bonne ou mauvaise nouvelle ?', ['Bonne', 'Mauvaise'], 0, '200, 201, 204 : tout va bien.'),
    Q('Un code commence par 5. À qui la faute ?', ['À ma demande', 'Au serveur'], 1, 'Ta demande est arrivée, mais le serveur a eu un problème.'),
    F('Complète les deux verbes : lire, puis envoyer.', '___ /movie   → donne-moi les films\n___ /movie   → prends ce film', ['GET', 'POST', 'JSON', '200'], ['GET', 'POST'], 'GET lit, POST envoie.'),
  ],
}
