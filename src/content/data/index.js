// Le cours SQL et Docker, chapitre par chapitre. L'identifiant d'un chapitre ne change jamais.
import { chapitres } from '../outils.js'
import lire from './lire.js'
import changer from './changer.js'
import compter from './compter.js'
import relier from './relier.js'
import creer from './creer.js'
import solide from './solide.js'
import docker from './docker.js'
import recette from './recette.js'
import projet from './projet.js'
export default chapitres('data',
  ['lire', 'Lire un tableau', 'Débutant', lire],
  ['changer', 'Changer un tableau', 'Débutant', changer],
  ['compter', 'Compter et regrouper', 'Débutant', compter],
  ['relier', 'Relier deux tableaux', 'Intermédiaire', relier],
  ['creer', 'Créer un tableau', 'Intermédiaire', creer],
  ['solide', 'Une base solide', 'Intermédiaire', solide],
  ['docker', 'Docker, des boîtes prêtes', 'Avancé', docker],
  ['recette', 'Ta propre boîte', 'Avancé', recette],
  ['projet', 'Ta stack complète', 'Projet final', projet],
)
