import { L, V, N, X, rn, vue } from './outils.js'
// Projet final : ton Lumio.
const sh = (s) => ({ ...s, lang: 'sh' })
export default [
  L('app-7', 'projet', 'Projet final : ton Lumio', [], [
    V('Ce que tu vas construire', 'Ta propre appli Lumio : les films, leur fiche, la lecture, puis la télé.', 'Tu as déjà appris chaque morceau. Maintenant, on les assemble.', rn('View', 'Text') + vue('<Text style={{ fontSize: 40 }}>Lumio</Text>', '', "flex: 1, justifyContent: 'center', alignItems: 'center'"), 'Pour l’instant, juste le mot Lumio au milieu de l’écran.'),
    X('app-7#1', { plan: ['Garde le numéro du film ouvert, `null` au départ.', '`null` : montre la grille. Sinon : montre la fiche.', 'La fiche demande /api/films/ suivi du numéro.', '« Retour » remet `null`.'] }),
    X('app-7#2', { plan: ['Demande l’adresse et l’endroit où reprendre.', 'Dans le lecteur : `setInterval(…, 200)` envoie `POST` sur /api/position.', 'En partant, arrête-le : `return () => clearInterval(t)`', '« Arrêter » enlève le lecteur de l’écran.'] }),
    X('app-7#3', { plan: ['Demande les films, puis mets-les côte à côte.', 'Le premier : `hasTVPreferredFocus`', 'Au OK, demande /api/films/ suivi du numéro et de /lecture.', 'Montre le film avec `VideoView`.'] }),
    sh(N('Sortir ton appli d’ici', 'Tu crées le projet sur ton Mac, et GitHub fabrique l’appli.', 'Tu colles ton code dans `App.js`. Tu remplaces l’adresse d’exercice `http://lumio:3456` par celle de ton vrai serveur.\n\nTon Mac est trop ancien pour fabriquer l’appli lui-même. GitHub s’en charge, comme pour tes autres applis.', 'npx create-expo-app lumio --template blank\nnpx expo install expo-video expo-secure-store\ngit push', undefined, 'La première ligne crée le projet.', 'La deuxième ajoute le lecteur vidéo et le coffre.', 'La dernière envoie le tout sur GitHub.')),
    sh(N('La version pour la télé', 'Le même code donne une appli de télé, avec un réglage au moment de la fabriquer.', 'Pour la télé, on part d’un modèle qui connaît la télécommande. Ensuite, un seul mot, `EXPO_TV=1`, dit « fabrique la version télé ».\n\nSans lui, tu obtiens la version téléphone.', 'npx create-expo-app LumioTV -e with-tv\nEXPO_TV=1 npx expo prebuild --clean', undefined, 'La première ligne crée un projet prêt pour la télé.', '`EXPO_TV=1` : cette fois, pour la télé.')),
  ]),
]
