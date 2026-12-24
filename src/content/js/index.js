// Le cours JavaScript, chapitre par chapitre. L'identifiant d'un chapitre ne change jamais.
import { chapitres } from '../outils.js'
import bases from './bases.js'
import choisir from './choisir.js'
import listes from './listes.js'
import fonctions from './fonctions.js'
import fiches from './fiches.js'
import transformer from './transformer.js'
import pages from './pages.js'
import attendre from './attendre.js'
import avance from './avance.js'
import classes from './classes.js'
import projet from './projet.js'
export default chapitres('js',
  ['bases', 'Les bases', 'Débutant', bases],
  ['choisir', 'Décider', 'Débutant', choisir],
  ['listes', 'Listes et boucles', 'Débutant', listes],
  ['fonctions', 'Fonctions', 'Intermédiaire', fonctions],
  ['fiches', 'Les fiches', 'Intermédiaire', fiches],
  ['transformer', 'Transformer une liste', 'Intermédiaire', transformer],
  ['pages', 'Agir sur une page', 'Avancé', pages],
  ['attendre', 'Attendre une réponse', 'Avancé', attendre],
  ['avance', 'Fonctions avancées', 'Expert', avance],
  ['classes', 'Classes et demandes groupées', 'Expert', classes],
  ['projet', 'Moteur de recherche', 'Projet final', projet],
)
