// Le cours HTML et CSS, chapitre par chapitre. Le premier élément est l'identifiant du chapitre : il ne change jamais.
import pages from './pages.js'
import boites from './boites.js'
import vraiePage from './vraie-page.js'
import textes from './textes.js'
import precis from './precis.js'
import placer from './placer.js'
import poser from './poser.js'
import formulaires from './formulaires.js'
import structure from './structure.js'
import ecrans from './ecrans.js'
import mouvement from './mouvement.js'
import moderne from './moderne.js'
import projet from './projet.js'
export default [
  ['html/pages', 'Premières pages', 'Débutant', pages],
  ['html/boites', 'Couleurs et boîtes', 'Débutant', boites],
  ['html/vraie-page', 'Une vraie page', 'Débutant', vraiePage],
  ['html/textes', 'De beaux textes', 'Débutant', textes],
  ['html/precis', 'Des boîtes précises', 'Débutant', precis],
  ['html/placer', 'Mise en page', 'Intermédiaire', placer],
  ['html/poser', 'Placer où tu veux', 'Intermédiaire', poser],
  ['html/formulaires', 'Formulaires', 'Intermédiaire', formulaires],
  ['html/structure', 'La structure d’une page', 'Intermédiaire', structure],
  ['html/ecrans', 'Tous les écrans', 'Avancé', ecrans],
  ['html/mouvement', 'Mouvement', 'Expert', mouvement],
  ['html/moderne', 'CSS moderne', 'Expert', moderne],
  ['html/projet', 'Page de cinéma', 'Projet final', projet],
].map(([id, title, level, lessons]) => ({ id, title, level, lessons }))
