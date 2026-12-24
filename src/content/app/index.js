// Le cours Appli mobile et TV, chapitre par chapitre. L'identifiant d'un chapitre ne change jamais.
import { chapitres } from '../outils.js'
import ecrans from './ecrans.js'
import toucher from './toucher.js'
import serveur from './serveur.js'
import lecteur from './lecteur.js'
import tele from './tele.js'
import projet from './projet.js'
export default chapitres('app',
  ['ecrans', 'Tes premiers écrans', 'Débutant', ecrans],
  ['toucher', 'Toucher et faire défiler', 'Débutant', toucher],
  ['serveur', 'Parler à ton serveur', 'Intermédiaire', serveur],
  ['lecteur', 'Lire un film', 'Avancé', lecteur],
  ['tele', 'Sur la télé', 'Avancé', tele],
  ['projet', 'Ton Lumio', 'Projet final', projet],
)
