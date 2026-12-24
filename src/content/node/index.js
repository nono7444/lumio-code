// Le cours Node et Express, chapitre par chapitre. L'identifiant d'un chapitre ne change jamais.
import { chapitres } from '../outils.js'
import routes from './routes.js'
import demande from './demande.js'
import recevoir from './recevoir.js'
import controle from './controle.js'
import appeler from './appeler.js'
import connexion from './connexion.js'
import verifier from './verifier.js'
import ranger from './ranger.js'
import tester from './tester.js'
import direct from './direct.js'
import ligne from './ligne.js'
import projet from './projet.js'
export default chapitres('node',
  ['routes', 'Répondre à une appli', 'Débutant', routes],
  ['demande', 'Comprendre la demande', 'Débutant', demande],
  ['recevoir', 'Recevoir et vérifier', 'Intermédiaire', recevoir],
  ['controle', 'Contrôler l’entrée', 'Intermédiaire', controle],
  ['appeler', 'Demander à un autre serveur', 'Avancé', appeler],
  ['connexion', 'Connexion et sécurité', 'Avancé', connexion],
  ['verifier', 'Des règles claires', 'Avancé', verifier],
  ['ranger', 'Ranger le serveur', 'Avancé', ranger],
  ['tester', 'Tester et protéger', 'Avancé', tester],
  ['direct', 'En direct et avec des fichiers', 'Avancé', direct],
  ['ligne', 'Prêt pour la vraie vie', 'Avancé', ligne],
  ['projet', 'API des demandes', 'Projet final', projet],
)
