// Le cours React, chapitre par chapitre. L'identifiant d'un chapitre ne change jamais.
import { chapitres } from '../outils.js'
import composants from './composants.js'
import etat from './etat.js'
import listes from './listes.js'
import donnees from './donnees.js'
import hooks from './hooks.js'
import partager from './partager.js'
import forme from './forme.js'
import vraiprojet from './vraiprojet.js'
import pages from './pages.js'
import charger from './charger.js'
import solide from './solide.js'
import projet from './projet.js'
export default chapitres('react',
  ['composants', 'Un écran en morceaux', 'Débutant', composants],
  ['etat', 'Un écran qui change', 'Débutant', etat],
  ['listes', 'Listes et recherche', 'Intermédiaire', listes],
  ['donnees', 'Aller chercher des données', 'Intermédiaire', donnees],
  ['hooks', 'Tes propres outils', 'Avancé', hooks],
  ['partager', 'Plusieurs écrans', 'Avancé', partager],
  ['forme', 'De vrais formulaires', 'Avancé', forme],
  ['vraiprojet', 'Un vrai projet', 'Avancé', vraiprojet],
  ['pages', 'Un site à plusieurs pages', 'Avancé', pages],
  ['charger', 'Des données toujours fraîches', 'Avancé', charger],
  ['solide', 'Des écrans solides', 'Avancé', solide],
  ['projet', 'Vidéothèque', 'Projet final', projet],
)
