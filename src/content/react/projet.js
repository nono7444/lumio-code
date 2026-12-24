import { L, V, X, app } from './outils.js'
// Projet final : la vidéothèque.
const plans = [
  ['Garde le texte tapé et la liste.', 'Dans `useEffect`, lance un minuteur : `setTimeout(…, 300)`', 'Quand il sonne, demande les films avec `api`.', 'Si on tape encore, annule-le : `return () => clearTimeout(t)`', 'Termine `useEffect` par `[q]`.'],
  ['Garde le numéro du film ouvert, `null` au départ.', '`null` : montre la liste. Sinon : montre la fiche.', 'La fiche demande /api/films/ suivi du numéro.', 'Les genres : `film.genres.join(", ")`', '« Retour » remet `null`.'],
  ['Garde le titre tapé et la liste des demandes.', 'Titre vide : ne fais rien.', 'Envoie `POST` sur /api/demandes avec `{ titre }`.', 'Ajoute la réponse à la liste : `setListe(l => [...l, d])`', 'Vide la case : `setTitre("")`'],
]
export default [
  L('react-7', 'projet', 'Projet final : vidéothèque', [], [
    V('Ce que tu vas construire', 'La version web de ton Lumio, en trois étapes.', 'D’abord la recherche, ensuite la fiche d’un film, enfin les demandes de la famille.\n\nIl n’y a rien de nouveau ici : tu réunis tout ce que tu as appris. La fonction `api` est déjà écrite.', app('<h1>Vidéothèque</h1>'), 'Pour l’instant, juste un titre. À toi de remplir.'),
    X('react-7#1', { plan: plans[0] }), X('react-7#2', { plan: plans[1] }), X('react-7#3', { plan: plans[2] }),
  ]),
]
