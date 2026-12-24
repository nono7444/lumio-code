// Le cours TypeScript, chapitre par chapitre. L'identifiant d'un chapitre ne change jamais.
import { chapitres } from '../outils.js'
import types from './types.js'
import listes from './listes.js'
import verifier from './verifier.js'
import trous from './trous.js'
import modeles from './modeles.js'
import ailleurs from './ailleurs.js'
import vrai from './vrai.js'
import experts from './experts.js'
import autres from './autres.js'
import projet from './projet.js'
export default chapitres('ts',
  ['types', 'Les étiquettes', 'Débutant', types],
  ['listes', 'Listes et fiches libres', 'Débutant', listes],
  ['verifier', 'Plusieurs sortes', 'Intermédiaire', verifier],
  ['trous', 'Des types à trous', 'Intermédiaire', trous],
  ['modeles', 'Partir d’un modèle', 'Avancé', modeles],
  ['ailleurs', 'Ce qui vient d’ailleurs', 'Avancé', ailleurs],
  ['experts', 'Types experts', 'Expert', experts],
  ['vrai', 'Un vrai projet', 'Expert', vrai],
  ['autres', 'Le code des autres', 'Expert', autres],
  ['projet', 'Client Radarr', 'Projet final', projet],
)
