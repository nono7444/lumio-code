// Le cours Terminal et Git, chapitre par chapitre. L'identifiant d'un chapitre ne change jamais.
import { chapitres } from '../outils.js'
import dossiers from './dossiers.js'
import fichiers from './fichiers.js'
import chercher from './chercher.js'
import scripts from './scripts.js'
import quotidien from './quotidien.js'
import equipe from './equipe.js'
import git from './git.js'
import branches from './branches.js'
import projet from './projet.js'
export default chapitres('term',
  ['dossiers', 'Se déplacer', 'Débutant', dossiers],
  ['fichiers', 'S’occuper des fichiers', 'Débutant', fichiers],
  ['chercher', 'Chercher et trier', 'Intermédiaire', chercher],
  ['scripts', 'Scripts et droits', 'Intermédiaire', scripts],
  ['quotidien', 'Prendre soin de sa machine', 'Avancé', quotidien],
  ['git', 'Git : des photos du projet', 'Avancé', git],
  ['branches', 'Git : essayer sans casser', 'Avancé', branches],
  ['equipe', 'Git : travailler à plusieurs', 'Expert', equipe],
  ['projet', 'Mise à jour sûre', 'Projet final', projet],
)
