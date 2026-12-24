# Lumio Code

Appli iPhone (React + Capacitor) pour apprendre à coder en français, de débutant à expert.

- **10 cursus, 609 leçons** : HTML et CSS, JavaScript, TypeScript, Python, puis Terminal et Git, Node et Express, SQL et Docker, API Jellyfin et AllDebrid, React, appli mobile et TV.
- **Atelier** : HTML, JavaScript, TypeScript, Python, SQL et React Native, plus un terminal d'exercice.
- Projets finaux, révision des erreurs, un diplôme par cursus.

## Installer
FlareStore, ajouter la source :
`https://github.com/nono7444/lumio-code/releases/latest/download/altstore.json`

Chaque envoi sur `main` recompile l'appli (onglet Actions, environ 10 minutes).

## Essayer sur ordinateur
```bash
npm install
npm run runtime   # une fois : prépare l'aperçu React Native
npm run dev
```

## Où modifier
- `src/content/` : les leçons, un dossier par cursus (`src/content/html/`), un fichier par chapitre. `banque.js` garde les exercices d’avant le découpage
- Règle des leçons : deux nouveautés au plus, contrôlées par `node outils-test/nouveautes.mjs html`. `node outils-test/jouer.cjs html` joue les leçons en entier
- `src/screens/` : les écrans
- `src/styles.css` : le design
- `src/run/` : ce qui fait tourner le code (JS, TypeScript, Python, SQL, React, terminal)

Les serveurs des exercices (Jellyfin, Radarr, AllDebrid…) sont imités dans `src/run/net.js`. Les clés qu'on y voit sont fausses.

## Tester
`node outils-test/pont.cjs <server.js du serveur Lumio>` essaie le pont iPhone ↔ ordinateur (`src/sync.js`, `src/fusion.js`).
`outils-test/` contient les robots qui rejouent les cours (Python et Playwright). Les chemins `/home/claude/` sont à adapter.
