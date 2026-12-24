// Les clients des mini-projets de code : chacun tient un petit magasin, avec six choses à vendre.
// [qui, nom, les choses au pluriel, une chose, la liste]. `cle` : le même mot au pluriel, sans accent, pour une adresse ou un tableau.
const C = (q, n, les, un, cle, l) => ({ q, n, les, un, cle, l })
export const clients = [
  C('Un café', 'Café du port', 'boissons', 'une boisson', 'boissons', ['Thé', 'Chocolat', 'Expresso', 'Limonade', 'Sirop', 'Cidre']),
  C('Une pizzeria', 'Pizza Rosa', 'pizzas', 'une pizza', 'pizzas', ['Reine', 'Calzone', 'Burrata', 'Marina', 'Royale', 'Parma']),
  C('Une boulangerie', 'Au bon pain', 'pains', 'un pain', 'pains', ['Baguette', 'Brioche', 'Croissant', 'Fougasse', 'Tarte', 'Chausson']),
  C('Un vidéoclub', 'Ciné Lune', 'films', 'un film', 'films', ['Sintel', 'Spring', 'Charge', 'Agent 327', 'Glass Half', 'Hero']),
  C('Un jardinier', 'Mon potager', 'légumes', 'un légume', 'legumes', ['Tomate', 'Radis', 'Courge', 'Poireau', 'Navet', 'Carotte']),
  C('Un réparateur de vélos', 'Atelier Pédale', 'pièces', 'une pièce', 'pieces', ['Frein', 'Pneu', 'Chaîne', 'Selle', 'Guidon', 'Sonnette']),
  C('Une librairie', 'La page 12', 'livres', 'un livre', 'livres', ['Roman', 'Atlas', 'Poésie', 'Cuisine', 'Conte', 'Manga']),
  C('Un club de jeux', 'Pixel Quest', 'jeux', 'un jeu', 'jeux', ['Dames', 'Échecs', 'Tarot', 'Domino', 'Loto', 'Belote']),
  C('Un fleuriste', 'Rose et Lilas', 'fleurs', 'une fleur', 'fleurs', ['Rose', 'Tulipe', 'Iris', 'Lilas', 'Pivoine', 'Muguet']),
  C('Un marchand de glaces', 'La boule bleue', 'parfums', 'un parfum', 'parfums', ['Vanille', 'Fraise', 'Citron', 'Mangue', 'Cassis', 'Menthe']),
  C('Un magasin de musique', 'Les Ondes Bleues', 'instruments', 'un instrument', 'instruments', ['Guitare', 'Flûte', 'Violon', 'Tambour', 'Piano', 'Harpe']),
  C('Un magasin de sport', 'FC des Lilas', 'équipements', 'un équipement', 'equipements', ['Ballon', 'Maillot', 'Raquette', 'Casque', 'Gants', 'Palmes']),
  C('Une papeterie', 'Le crayon vert', 'fournitures', 'une fourniture', 'fournitures', ['Stylo', 'Cahier', 'Gomme', 'Règle', 'Colle', 'Trousse']),
  C('Une fromagerie', 'La meule', 'fromages', 'un fromage', 'fromages', ['Comté', 'Brie', 'Munster', 'Chèvre', 'Cantal', 'Morbier']),
  C('Un bricoleur', 'La boîte à outils', 'outils', 'un outil', 'outils', ['Marteau', 'Pince', 'Scie', 'Tournevis', 'Perceuse', 'Mètre']),
  C('Un marchand de fruits', 'Le panier', 'fruits', 'un fruit', 'fruits', ['Pomme', 'Poire', 'Kiwi', 'Banane', 'Prune', 'Melon']),
  C('Un magasin de jouets', 'Le petit train', 'jouets', 'un jouet', 'jouets', ['Train', 'Poupée', 'Puzzle', 'Toupie', 'Robot', 'Yoyo']),
  C('Une crêperie', 'Chez Léon', 'crêpes', 'une crêpe', 'crepes', ['Sucre', 'Caramel', 'Complète', 'Forestière', 'Miel', 'Nutty']),
  C('Un magasin de vêtements', 'Fil rouge', 'habits', 'un habit', 'habits', ['Pull', 'Jupe', 'Manteau', 'Chemise', 'Écharpe', 'Bonnet']),
  C('Un camping', 'Le tour du lac', 'activités', 'une activité', 'activites', ['Canoë', 'Tennis', 'Pêche', 'Balade', 'Escalade', 'Voile']),
  C('Un magasin de lampes', 'Belle étoile', 'lampes', 'une lampe', 'lampes', ['Lune', 'Néon', 'Bougie', 'Lanterne', 'Spot', 'Globe']),
  C('Une cantine', 'La table ronde', 'plats', 'un plat', 'plats', ['Soupe', 'Gratin', 'Couscous', 'Lasagnes', 'Omelette', 'Quiche']),
  C('Un parc', 'Le monde bleu', 'attractions', 'une attraction', 'attractions', ['Manège', 'Toboggan', 'Labyrinthe', 'Aquarium', 'Volière', 'Tyrolienne']),
  C('Un magasin d’ordinateurs', 'Clic et Clac', 'appareils', 'un appareil', 'appareils', ['Écran', 'Clavier', 'Souris', 'Manette', 'Webcam', 'Routeur']),
]
export const GENS = ['Léa', 'Sam', 'Zoé', 'Max', 'Inès', 'Tom', 'Ana', 'Lou', 'Noé', 'Mia', 'Hugo', 'Jade', 'Paul', 'Rose', 'Yanis', 'Lina']
// Un texte sans accent ni majuscule, pour un nom de fichier ou une adresse.
export const plat = (s) => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/g, '-')
