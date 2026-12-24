// Le cours React, chapitre par chapitre. L'identifiant d'un chapitre ne change jamais.
import { chapitres } from '../outils.js'
import composants from './composants.js'
import etat from './etat.js'
import listes from './listes.js'
import donnees from './donnees.js'
import hooks from './hooks.js'
import partager from './partager.js'
import projet from './projet.js'
export default chapitres('react',
  ['composants', 'Un écran en morceaux', 'Débutant', composants],
  ['etat', 'Un écran qui change', 'Débutant', etat],
  ['listes', 'Listes et recherche', 'Intermédiaire', listes],
  ['donnees', 'Aller chercher des données', 'Intermédiaire', donnees],
  ['hooks', 'Tes propres outils', 'Avancé', hooks],
  ['partager', 'Plusieurs écrans', 'Avancé', partager],
  ['projet', 'Vidéothèque', 'Projet final', projet],
)
