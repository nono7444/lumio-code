// Les « clients » : chacun demande sa page. Films libres et adresses inventées seulement.
// [nom, titre, phrase, deuxième phrase, quatre éléments, texte du bouton ou du lien, image, description de l'image]
const T = (nom, titre, p, p2, l, btn, img, alt) => ({ nom, titre, p, p2, l, btn, img, alt })
export const themes = [
  T('Un café', 'Café du port', 'Ouvert tous les jours dès 7 heures.', 'Le chocolat chaud est fait maison.', ['Café', 'Thé', 'Chocolat', 'Jus'], 'Voir la carte', 'cafe.jpg', 'Une tasse de café fumante'),
  T('Un ciné-club', 'Big Buck Bunny', 'Un gros lapin se venge avec humour.', 'Un film libre de 10 minutes.', ['Lapin', 'Écureuil', 'Papillon', 'Pomme'], 'Lancer le film', 'lapin.jpg', 'Un gros lapin gris dans un pré'),
  T('Un club de foot', 'FC des Lilas', 'Entraînement le mercredi à 18 heures.', 'Les débutants sont les bienvenus.', ['Gardien', 'Défense', 'Milieu', 'Attaque'], 'Rejoindre le club', 'ballon.jpg', 'Un ballon sur la pelouse'),
  T('Un refuge', 'Refuge des Tilleuls', 'Des animaux cherchent une famille.', 'Viens les voir le samedi.', ['Chats', 'Chiens', 'Lapins', 'Poules'], 'Adopter', 'chat.jpg', 'Un chat roux qui dort'),
  T('Une pizzeria', 'Pizza Rosa', 'Des pizzas cuites au feu de bois.', 'Livraison gratuite le lundi.', ['Reine', 'Végé', 'Calzone', 'Burrata'], 'Commander', 'pizza.jpg', 'Une pizza sortie du four'),
  T('Une agence de voyage', 'Week-end à Lisbonne', 'Trois jours au soleil, au bord du fleuve.', 'Le tramway jaune passe partout.', ['Avion', 'Hôtel', 'Visite', 'Plage'], 'Réserver', 'tramway.jpg', 'Un tramway jaune dans une rue en pente'),
  T('Un jardinier', 'Mon potager', 'Tout ce qui pousse ce mois-ci.', 'On arrose le soir, jamais à midi.', ['Tomates', 'Salades', 'Radis', 'Fraises'], 'Voir le jardin', 'tomates.jpg', 'Des tomates bien rouges'),
  T('Un groupe de musique', 'Les Ondes Bleues', 'En concert vendredi à 20 heures.', 'Les portes ouvrent à 19 heures.', ['Chant', 'Guitare', 'Basse', 'Batterie'], 'Prendre ma place', 'scene.jpg', 'Une scène éclairée en bleu'),
  T('Une appli météo', 'Météo de la semaine', 'Du soleil jusqu’à jeudi.', 'Prends un parapluie vendredi.', ['Lundi', 'Mardi', 'Mercredi', 'Jeudi'], 'Voir demain', 'soleil.jpg', 'Un ciel bleu sans nuage'),
  T('Un réparateur de vélos', 'Atelier Pédale', 'Ton vélo réparé en une heure.', 'Le devis est gratuit.', ['Freins', 'Pneus', 'Chaîne', 'Lumières'], 'Prendre rendez-vous', 'velo.jpg', 'Un vélo rouge contre un mur'),
  T('Un créateur de jeux', 'Pixel Quest', 'Un jeu d’aventure en dix niveaux.', 'La sauvegarde est automatique.', ['Forêt', 'Désert', 'Volcan', 'Château'], 'Jouer', 'heros.jpg', 'Un petit héros en pixels'),
  T('Un club d’astronomie', 'Nuit des étoiles', 'On regarde le ciel tous ensemble.', 'Pense à prendre un pull.', ['Lune', 'Mars', 'Saturne', 'Jupiter'], 'Venir', 'lune.jpg', 'La pleine lune'),
  T('Une boulangerie', 'Au bon pain', 'Le pain sort du four à 6 heures.', 'Fermé le lundi.', ['Baguette', 'Brioche', 'Croissant', 'Tarte'], 'Voir les prix', 'pain.jpg', 'Des baguettes dorées'),
  T('Un guide de montagne', 'Le tour du lac', 'Une marche facile de deux heures.', 'De bonnes chaussures suffisent.', ['Départ', 'Forêt', 'Cascade', 'Refuge'], 'Voir le trajet', 'lac.jpg', 'Un lac entouré de montagnes'),
  T('Une amie', 'Les 30 ans de Léa', 'La fête commence samedi à 19 heures.', 'C’est une surprise, chut !', ['Gâteau', 'Ballons', 'Musique', 'Cadeaux'], 'Je viens', 'gateau.jpg', 'Un gâteau avec des bougies'),
  T('Une bibliothèque', 'Bibliothèque du quartier', 'Emprunte cinq livres à la fois.', 'Tu les gardes trois semaines.', ['Romans', 'BD', 'Sciences', 'Voyages'], 'Chercher un livre', 'livres.jpg', 'Une étagère pleine de livres'),
  T('Une radio', 'Radio Matin', 'Les infos et la musique dès 6 heures.', 'Écoute aussi en différé.', ['Infos', 'Météo', 'Musique', 'Jeux'], 'Écouter', 'micro.jpg', 'Un micro de studio'),
  T('Un salon de coiffure', 'Salon Mèche', 'Coupe et brushing sans rendez-vous.', 'Le mardi, c’est moins cher.', ['Coupe', 'Couleur', 'Barbe', 'Soin'], 'Voir les tarifs', 'ciseaux.jpg', 'Des ciseaux de coiffeur'),
  T('Un aquarium', 'Le monde bleu', 'Plus de 200 poissons à découvrir.', 'Le repas des requins est à 15 heures.', ['Requins', 'Raies', 'Méduses', 'Tortues'], 'Acheter un billet', 'meduse.jpg', 'Une méduse lumineuse'),
  T('Un skatepark', 'Skatepark du canal', 'Des rampes pour tous les niveaux.', 'Le casque est obligatoire.', ['Rampe', 'Bowl', 'Rail', 'Marches'], 'Voir les horaires', 'skate.jpg', 'Une planche de skate usée'),
  T('Un cinéma en plein air', 'Sintel', 'Une fille part à la recherche de son dragon.', 'Un film libre de 15 minutes.', ['Dragon', 'Neige', 'Village', 'Désert'], 'Voir la séance', 'dragon.jpg', 'Un petit dragon blessé'),
  T('Un garage', 'Garage Central', 'Révision complète dans la journée.', 'On te prête une voiture.', ['Vidange', 'Pneus', 'Batterie', 'Phares'], 'Demander un prix', 'voiture.jpg', 'Une voiture bleue au garage'),
  T('Un musée', 'Musée des machines', 'Des robots et des horloges à toucher.', 'Gratuit le premier dimanche du mois.', ['Robots', 'Horloges', 'Moteurs', 'Automates'], 'Préparer ma visite', 'robot.jpg', 'Un vieux robot en métal'),
  T('Un fan de science-fiction', 'Tears of Steel', 'Des robots envahissent Amsterdam.', 'Un film libre de 12 minutes.', ['Robots', 'Ponts', 'Lasers', 'Équipe'], 'Regarder', 'pont.jpg', 'Un pont d’Amsterdam la nuit'),
]
// [fond, en français, texte, en français] : toujours lisible.
export const palettes = [
  ['navy', 'bleu marine', 'white', 'blanc'], ['teal', 'bleu-vert', 'white', 'blanc'], ['indigo', 'indigo', 'white', 'blanc'], ['crimson', 'rouge vif', 'white', 'blanc'],
  ['gold', 'doré', 'black', 'noir'], ['black', 'noir', 'gold', 'doré'], ['darkgreen', 'vert foncé', 'ivory', 'ivoire'], ['purple', 'violet', 'white', 'blanc'],
  ['tomato', 'rouge tomate', 'black', 'noir'], ['maroon', 'bordeaux', 'ivory', 'ivoire'], ['pink', 'rose', 'navy', 'bleu marine'], ['skyblue', 'bleu ciel', 'navy', 'bleu marine'],
  ['khaki', 'kaki clair', 'darkgreen', 'vert foncé'], ['lavender', 'lavande', 'indigo', 'indigo'], ['orange', 'orange', 'black', 'noir'], ['beige', 'beige', 'maroon', 'bordeaux'],
  ['turquoise', 'turquoise', 'black', 'noir'], ['midnightblue', 'bleu nuit', 'gold', 'doré'],
]
