// Le cours Node et Express, chapitre par chapitre. L'identifiant d'un chapitre ne change jamais.
import { chapitres } from '../outils.js'
import routes from './routes.js'
import demande from './demande.js'
import recevoir from './recevoir.js'
import controle from './controle.js'
import appeler from './appeler.js'
import connexion from './connexion.js'
import projet from './projet.js'
export default chapitres('node',
  ['routes', 'Répondre à une appli', 'Débutant', routes],
  ['demande', 'Comprendre la demande', 'Débutant', demande],
  ['recevoir', 'Recevoir et vérifier', 'Intermédiaire', recevoir],
  ['controle', 'Contrôler l’entrée', 'Intermédiaire', controle],
  ['appeler', 'Demander à un autre serveur', 'Avancé', appeler],
  ['connexion', 'Connexion et sécurité', 'Avancé', connexion],
  ['projet', 'API des demandes', 'Projet final', projet],
)
