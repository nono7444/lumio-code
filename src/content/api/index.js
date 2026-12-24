// Le cours API Jellyfin et AllDebrid, chapitre par chapitre. L'identifiant d'un chapitre ne change jamais.
import { chapitres } from '../outils.js'
import comprendre from './comprendre.js'
import appel from './appel.js'
import connexion from './connexion.js'
import jellyfin from './jellyfin.js'
import radarr from './radarr.js'
import trackers from './trackers.js'
import alldebrid from './alldebrid.js'
import solide from './solide.js'
import serveur from './serveur.js'
export default chapitres('api',
  ['comprendre', 'Comprendre une API', 'Débutant', comprendre],
  ['appel', 'Ton premier appel', 'Débutant', appel],
  ['connexion', 'Se connecter à Jellyfin', 'Intermédiaire', connexion],
  ['jellyfin', 'Jellyfin', 'Intermédiaire', jellyfin],
  ['radarr', 'Radarr, Sonarr, Prowlarr', 'Avancé', radarr],
  ['trackers', 'Les trackers', 'Avancé', trackers],
  ['alldebrid', 'AllDebrid', 'Expert', alldebrid],
  ['solide', 'Des appels solides', 'Expert', solide],
  ['serveur', 'Le serveur Lumio', 'Projet final', serveur],
)
