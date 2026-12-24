// Le cours JavaScript, chapitre par chapitre. L'identifiant d'un chapitre ne change jamais.
import { chapitres } from '../outils.js'
import bases from './bases.js'
import choisir from './choisir.js'
import listes from './listes.js'
import fonctions from './fonctions.js'
import fiches from './fiches.js'
import transformer from './transformer.js'
import boite from './boite.js'
import pages from './pages.js'
import attendre from './attendre.js'
import formulaire from './formulaire.js'
import serveur from './serveur.js'
import avance from './avance.js'
import classes from './classes.js'
import ranger from './ranger.js'
import formes from './formes.js'
import jeu from './jeu.js'
import projet from './projet.js'
export default chapitres('js',
  ['bases', 'Les bases', 'Débutant', bases],
  ['choisir', 'Décider', 'Débutant', choisir],
  ['listes', 'Listes et boucles', 'Débutant', listes],
  ['fonctions', 'Fonctions', 'Intermédiaire', fonctions],
  ['fiches', 'Les fiches', 'Intermédiaire', fiches],
  ['transformer', 'Transformer une liste', 'Intermédiaire', transformer],
  ['boite', 'Compléter sa boîte à outils', 'Intermédiaire', boite],
  ['pages', 'Agir sur une page', 'Avancé', pages],
  ['attendre', 'Attendre une réponse', 'Avancé', attendre],
  ['formulaire', 'Formulaires et souvenirs', 'Avancé', formulaire],
  ['avance', 'Fonctions avancées', 'Expert', avance],
  ['classes', 'Classes et demandes groupées', 'Expert', classes],
  ['serveur', 'Demander à un serveur', 'Expert', serveur],
  ['ranger', 'Ranger et vérifier son code', 'Expert', ranger],
  ['formes', 'Chercher et aller vite', 'Expert', formes],
  ['jeu', 'Les bases d’un jeu', 'Expert', jeu],
  ['projet', 'Moteur de recherche', 'Projet final', projet],
)
