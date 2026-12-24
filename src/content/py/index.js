// Le cours Python, chapitre par chapitre. L'identifiant d'un chapitre ne change jamais.
import { chapitres } from '../outils.js'
import bases from './bases.js'
import listes from './listes.js'
import commandes from './commandes.js'
import fiches from './fiches.js'
import fichiers from './fichiers.js'
import erreurs from './erreurs.js'
import raccourcis from './raccourcis.js'
import gestes from './gestes.js'
import pratique from './pratique.js'
import dates from './dates.js'
import moules from './moules.js'
import emballer from './emballer.js'
import vrai from './vrai.js'
import { internet, serveur } from './internet.js'
import projet from './projet.js'
export default chapitres('py',
  ['bases', 'Premiers pas', 'Débutant', bases],
  ['listes', 'Listes et boucles', 'Débutant', listes],
  ['commandes', 'Textes et commandes', 'Débutant', commandes],
  ['fiches', 'Fiches et JSON', 'Intermédiaire', fiches],
  ['fichiers', 'Les fichiers', 'Intermédiaire', fichiers],
  ['erreurs', 'Quand ça casse', 'Intermédiaire', erreurs],
  ['raccourcis', 'Raccourcis et tris', 'Avancé', raccourcis],
  ['gestes', 'Machines plus souples', 'Avancé', gestes],
  ['pratique', 'Des gestes tout prêts', 'Avancé', pratique],
  ['dates', 'Dates, chemins et tableaux', 'Avancé', dates],
  ['moules', 'Des moules à objets', 'Avancé', moules],
  ['emballer', 'Emballer une machine', 'Expert', emballer],
  ['vrai', 'Un vrai projet', 'Expert', vrai],
  ['internet', 'Parler aux serveurs', 'Expert', internet],
  ['serveur', 'Ton serveur en Python', 'Expert', serveur],
  ['projet', 'Ranger les vidéos', 'Projet final', projet],
)
