import { L, YN } from './outils.js'
// Chapitre « Ta stack complète ».
export default [
  L('data-7', 'projet', 'Projet final : ta stack', [], [
    YN('Ce que tu vas construire', 'Un seul fichier qui allume Jellyfin, Radarr et ton serveur Lumio ensemble.', 'Quatre étapes : le tableau des notes, la liste des demandes, les trois boîtes, puis on allume tout.\n\nTu connais déjà tous les mots.', 'services:\n  jellyfin:\n    image: jellyfin/jellyfin\n  lumio:\n    build: ./lumio\n    env_file: .env\n    depends_on:\n      - jellyfin', 'Tout démarre avec une seule commande', '`build: ./lumio` : fabrique la boîte avec ta recette.', '`env_file: .env` : prends les mots de passe dans ce fichier.', '`depends_on` : allume jellyfin d’abord.'),
    'data-7#1', 'data-7#2', 'data-7#3', 'data-7#4',
  ]),
]
