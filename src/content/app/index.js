// Le cours Appli mobile et TV, chapitre par chapitre. L'identifiant d'un chapitre ne change jamais.
import { chapitres } from '../outils.js'
import ecrans from './ecrans.js'
import toucher from './toucher.js'
import serveur from './serveur.js'
import lecteur from './lecteur.js'
import tele from './tele.js'
import naviguer from './naviguer.js'
import cinema from './cinema.js'
import telecommande from './telecommande.js'
import vivant from './vivant.js'
import fabriquer from './fabriquer.js'
import projet from './projet.js'
export default chapitres('app',
  ['ecrans', 'Tes premiers écrans', 'Débutant', ecrans],
  ['toucher', 'Toucher et faire défiler', 'Débutant', toucher],
  ['serveur', 'Parler à ton serveur', 'Intermédiaire', serveur],
  ['lecteur', 'Lire un film', 'Avancé', lecteur],
  ['tele', 'Sur la télé', 'Avancé', tele],
  ['naviguer', 'Plusieurs écrans', 'Avancé', naviguer],
  ['cinema', 'Un lecteur complet', 'Avancé', cinema],
  ['telecommande', 'La télé, comme les grands', 'Avancé', telecommande],
  ['vivant', 'Une appli vivante', 'Avancé', vivant],
  ['fabriquer', 'De ton Mac au téléphone', 'Avancé', fabriquer],
  ['projet', 'Ton Lumio', 'Projet final', projet],
)
