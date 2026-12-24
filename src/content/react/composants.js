import { L, V, VA, Q, F, B, O, R, X, main, app, VIDE, voit, dans, ui } from './outils.js'
// Chapitre « Fabriquer un écran en morceaux ».
const CADRE = `function Cadre({ titre, children }) {
  return (
    <section>
      <h2>{titre}</h2>
      {children}
    </section>
  )
}

`
export default [
  L('react-1', '<App />', 'Ton premier composant', ['un composant', '<Carte />'], [
    V('Un écran est une fonction', 'Avec React, un écran est une fonction qui rend des balises.', 'Tu connais les fonctions et les balises. Ici, on les réunit : la fonction rend un morceau de page.\n\nUne fonction comme ça s’appelle un composant. `App` est l’écran principal, celui qui s’affiche.', app('<h1>Mon cinéma</h1>'), '`export default function App()` : voici l’écran principal.', '`return <h1>Mon cinéma</h1>` : voilà ce qu’il montre.'),
    VA('Fabriquer ta propre brique', 'Tu fabriques un morceau à part, puis tu le poses avec sa propre balise.', 'Pense aux Lego. Tu construis la brique `Carte`, puis tu la poses dans l’écran avec `<Carte />`.\n\nSon nom commence toujours par une majuscule : c’est ce qui la distingue des balises HTML.', app('<h1>Mon cinéma</h1>'), `function Carte() {
  return <h2>Sintel</h2>
}

` + app('<Carte />'), '`function Carte()` : je fabrique la brique.', '`<Carte />` : je la pose. La barre à la fin ferme la balise.'),
    Q('Laquelle est une brique à toi ?', ['<Bouton />', '<button>'], 0, 'La majuscule dit à React de chercher ta fonction Bouton.'),
    F('Complète pour poser la brique Titre dans l’écran.', `function Titre() {
  return <h1>Bonsoir</h1>
}

export default function App() {
  return <[[Titre]] />
}`, ['titre', 'h1()'], 'Même nom que la fonction, avec la majuscule.'),
    B('L’écran reste vide : il manque quelque chose. Quelle ligne corriger ?', app('<h1>Bonsoir</h1>'), 'return <h1>Bonsoir</h1>', '<h1>Bonsoir</h1>', 'Sans return, la fonction ne rend rien, donc rien ne s’affiche.'),
    R('Écris un écran qui montre « Ce soir, on regarde Spring » dans un h1.', ['Garde la fonction `App`.', 'Rends un `h1` avec `return`.'], VIDE, app('<h1>Ce soir, on regarde Spring</h1>'), 'return <h1>…</h1>', dans('h1', 'Ce soir, on regarde Spring')),
    R('Fabrique une brique Pied qui montre « Fait par moi » dans un p. Pose-la dans App.', ['Écris `function Pied()`.', 'Rends le `p`.', 'Dans App, rends `<Pied />`.'], `function Pied() {
  
}

` + VIDE, `function Pied() {
  return <p>Fait par moi</p>
}

` + app('<Pied />'), '<Pied /> se pose comme une balise.', [dans('p', 'Fait par moi'), { say: 'La brique est posée', src: /<Pied\s*\/>/ }]),
  ], [
    R('Fabrique une brique Horloge qui montre « 20 h 45 » dans un b. Pose-la dans App.', ['Écris `function Horloge()`.', 'Rends le `b`.', 'Pose `<Horloge />` dans App.'], VIDE, `function Horloge() {
  return <b>20 h 45</b>
}

` + app('<Horloge />'), 'La brique s’écrit au-dessus de App.', [dans('b', '20 h 45'), { say: 'La brique est posée', src: /<Horloge\s*\/>/ }]),
    R('Écris un écran qui montre un bouton « Commencer ».', ['Rends un `button`.'], VIDE, app('<button>Commencer</button>'), 'return <button>…</button>', dans('button', 'Commencer')),
  ]),
  L('react-1b', '<main>', 'Plusieurs choses à l’écran', ['une seule boîte', '<>'], [
    VA('Tout dans une seule boîte', 'Un composant rend une seule balise. Pour en montrer plusieurs, on les met dans une boîte.', 'Tu ne peux donner qu’un colis à la fois. Si tu as deux objets, tu les mets dans le même carton.\n\nQuand il y a plusieurs lignes, on entoure tout avec des parenthèses.', app('<h1>Mon resto</h1>'), main('<h1>Mon resto</h1>\n<p>Ouvert à midi</p>'), '`return (` : le morceau tient sur plusieurs lignes.', '`<main>` : la boîte.', 'Dedans, autant d’éléments que tu veux.'),
    V('Une boîte invisible', '<> et </> font une boîte qui n’apparaît pas dans la page.', 'Parfois, tu ne veux pas ajouter une balise de plus. Cette boîte sans nom tient les choses ensemble, puis disparaît.', `function Adresse() {
  return (
    <>
      <p>12 rue du Port</p>
      <p>Brest</p>
    </>
  )
}

` + main('<h1>Mon resto</h1>\n<Adresse />'), '`<>` : j’ouvre la boîte invisible.', '`</>` : je la ferme.', '`<Adresse />` : les deux `p` arrivent directement dans le `main`.'),
    Q('Combien de balises un composant peut-il rendre tout en haut ?', ['Une seule', 'Autant qu’on veut'], 0, 'Une seule boîte, mais elle peut contenir tout le reste.'),
    O('Range cet écran : un titre, puis un texte, dans une boîte.', main('<h1>Météo</h1>\n<p>Il pleut</p>'), 'La boîte s’ouvre avant ce qu’elle contient, et se ferme après.'),
    F('Complète avec la boîte invisible.', `function Menu() {
  return (
    [[<>]]
      <p>Soupe</p>
      <p>Tarte</p>
    [[</>]]
  )
}`, ['<main>', '</main'], 'Elle s’ouvre avec <> et se ferme avec </>.'),
    X('react-1#y0', { tests: [dans('main h1', 'Mon resto'), dans('main p', 'Ouvert à midi')] }),
    R('Fabrique une brique Ligne qui montre « Une bougie » dans un p. Pose-la trois fois dans un main.', ['Écris la brique `Ligne`.', 'Dans App, ouvre un `main`.', 'Pose `<Ligne />` trois fois.'], `function Ligne() {
  
}

` + VIDE, `function Ligne() {
  return <p>Une bougie</p>
}

` + main('<Ligne />\n<Ligne />\n<Ligne />'), 'Une brique se fabrique une fois et se pose autant qu’on veut.', dans('main p', 'Une bougie', 'Une bougie', 'Une bougie')),
  ], [
    R('Montre un h1 « Gare de Lyon », un p « Voie 12 » et un bouton « Retour », dans un main.', ['Ouvre un `main`.', 'Mets les trois éléments dedans.'], VIDE, main('<h1>Gare de Lyon</h1>\n<p>Voie 12</p>\n<button>Retour</button>'), 'return ( <main> … </main> )', [dans('main h1', 'Gare de Lyon'), dans('main p', 'Voie 12'), dans('main button', 'Retour')]),
    R('La brique Heures montre deux p, « 9 h » et « 18 h », sans ajouter de boîte visible. Elle est déjà posée.', ['Ouvre avec `<>`.', 'Mets les deux `p`.', 'Ferme avec `</>`.'], `function Heures() {
  
}

` + main('<Heures />'), `function Heures() {
  return (
    <>
      <p>9 h</p>
      <p>18 h</p>
    </>
  )
}

` + main('<Heures />'), 'La boîte invisible : <> … </>', dans('main > p', '9 h', '18 h')),
  ]),
  L('react-1c', 'props', 'Régler chaque brique', ['{ valeur }', 'les réglages'], [
    VA('Montrer une valeur', 'Entre accolades, React affiche la valeur au lieu du mot.', 'Sans accolades, `titre` serait juste le mot « titre ». Avec les accolades, React va voir ce qu’il y a dans la boîte.\n\nTu connais déjà l’idée : c’est le `${ }` des textes, sans le dollar.', app('<h1>titre</h1>', "const titre = 'Sintel'"), app('<h1>{titre}</h1>', "const titre = 'Sintel'"), '`const titre` : une boîte, comme en JavaScript.', '`{titre}` : montre ce qu’il y a dedans.'),
    V('Donner des réglages', 'La même brique peut montrer un film différent à chaque fois.', 'Quand tu poses la brique, tu lui donnes un titre, comme un attribut HTML. La fonction le reçoit entre accolades.\n\nCes réglages s’appellent des props.', `function Carte({ titre }) {
  return <h2>{titre}</h2>
}

` + main('<Carte titre="Sintel" />\n<Carte titre="Spring" />'), '`<Carte titre="Sintel" />` : je pose la brique avec un réglage.', '`Carte({ titre })` : la brique le reçoit.', '`{titre}` : elle l’affiche.'),
    'react-1#2',
    Q('Que voit-on ?', ['nom', 'Léa', '{nom}'], 1, 'Les accolades montrent la valeur de nom.', app('<p>{nom}</p>', "const nom = 'Léa'")),
    B('La carte plante : elle ne trouve pas `titre`. Quelle ligne corriger ?', `function Carte({ titre }) {
  return <h2>{titre}</h2>
}
export default function App() {
  return <Carte titre="Sintel" />
}`, 'function Carte({ titre }) {', 'function Carte({ nom }) {', 'Le réglage donné s’appelle titre. La brique doit recevoir le même nom.'),
    'react-1#y1',
    R('Dans App, range « Brest » dans ville. Montre « Météo de Brest » dans un h1, en te servant de ville.', ['Crée `const ville`.', 'Montre-la avec `{ville}`.'], VIDE, app('<h1>Météo de {ville}</h1>', "const ville = 'Brest'"), 'Météo de {ville}', [dans('h1', 'Météo de Brest'), { say: 'Tu te sers de ville', src: /\{\s*ville\s*\}/ }]),
  ], [
    R('Écris une brique Contact qui reçoit nom et ville, et montre « Zoé, Nice » dans un p. Pose-la pour Zoé de Nice et Max de Lille.', ['Reçois `{ nom, ville }`.', 'Montre les deux dans le `p`.', 'Pose-la deux fois dans un `main`.'], `function Contact() {
  
}

` + VIDE, `function Contact({ nom, ville }) {
  return <p>{nom}, {ville}</p>
}

` + main('<Contact nom="Zoé" ville="Nice" />\n<Contact nom="Max" ville="Lille" />'), '<Contact nom="Zoé" ville="Nice" />', dans('p', 'Zoé, Nice', 'Max, Lille')),
    R('Écris une brique Question qui reçoit texte et le montre dans un h2 suivi de « ? ». Pose-la avec « On mange quoi ».', ['Reçois `{ texte }`.', 'Montre `{texte}` puis « ? ».', 'Pose-la dans App.'], VIDE, `function Question({ texte }) {
  return <h2>{texte} ?</h2>
}

` + app('<Question texte="On mange quoi" />'), '<h2>{texte} ?</h2>', dans('h2', 'On mange quoi ?')),
  ]),
  L('react-1d', '{5}', 'Donner un nombre, calculer', ['{5} en réglage', 'calculer dans l’écran'], [
    V('Un nombre se donne entre accolades', 'Les guillemets donnent un texte. Les accolades donnent un nombre.', '`minutes="15"` donnerait le texte « 15 ». `minutes={15}` donne le vrai nombre, avec lequel on peut calculer.', `function Film({ minutes }) {
  return <p>{minutes} min</p>
}

` + app('<Film minutes={15} />'), '`minutes={15}` : un vrai nombre.', '`{minutes} min` : le nombre, puis le mot.'),
    V('Calculer entre les accolades', 'Entre accolades, tu peux écrire un calcul, pas seulement un nom.', 'React fait le calcul, puis affiche le résultat. Tout ce que tu sais faire en JavaScript marche ici.', `function Prix({ euros }) {
  return <p>Pour deux : {euros * 2} €</p>
}

` + main('<Prix euros={6} />\n<Prix euros={11} />'), '`{euros * 2}` : React calcule 12, puis 22.'),
    Q('Comment donner l’âge 30, en nombre ?', ['age={30}', 'age="30"'], 0, 'Entre guillemets, ce serait un texte.'),
    F('Complète pour montrer le total : 3 places à 8 €.', `function Total({ places, prix }) {
  return <b>{places [[*]] prix} €</b>
}

export default function App() {
  return <Total places=[[{3}]] prix={8} />
}`, ['+', '"3"'], 'On multiplie, et un nombre se donne entre accolades.'),
    'react-1#4', 'react-1#x0',
  ], [
    R('Écris une brique Reste qui reçoit argent et depense, et montre « Reste : 35 € » dans un p. Pose-la avec 50 et 15.', ['Reçois les deux nombres.', 'Calcule `{argent - depense}`.', 'Donne les nombres entre accolades.'], `function Reste() {
  
}

` + VIDE, `function Reste({ argent, depense }) {
  return <p>Reste : {argent - depense} €</p>
}

` + app('<Reste argent={50} depense={15} />'), '{argent - depense}', [dans('p', 'Reste : 35 €'), { say: 'C’est React qui calcule', src: /-/ }]),
    R('Écris une brique Marche qui reçoit pas et montre « 4000 pas, 3 km » : 2000 pas font 1,5 km. Pose-la avec 4000 dans un p.', ['Reçois `{ pas }`.', 'Calcule `pas / 2000 * 1.5`.'], `function Marche() {
  
}

` + VIDE, `function Marche({ pas }) {
  return <p>{pas} pas, {pas / 2000 * 1.5} km</p>
}

` + app('<Marche pas={4000} />'), '{pas / 2000 * 1.5}', dans('p', '4000 pas, 3 km')),
  ]),
  L('react-1e', 'children', 'Une brique qui en entoure d’autres', ['children'], [
    VA('Ce qu’on met dedans', 'children contient tout ce qui est écrit entre l’ouverture et la fermeture de ta brique.', 'C’est un cadre photo. Le cadre est toujours le même, la photo change.\n\nIci, la brique s’ouvre et se ferme, comme une balise normale : `<Cadre>` puis `</Cadre>`.', main('<p>Il pleut</p>'), CADRE + main('<Cadre titre="Météo">\n  <p>Il pleut</p>\n</Cadre>\n<Cadre titre="Menu">\n  <p>Soupe</p>\n</Cadre>'), '`<Cadre titre="Météo">` : j’ouvre le cadre.', '`<p>Il pleut</p>` : ce que je mets dedans.', '`{children}` : le cadre l’affiche à cet endroit.'),
    Q('Que contient children ici ?', ['titre', 'Le bouton', 'Le mot Carte'], 1, 'Tout ce qui est entre l’ouverture et la fermeture.', '<Carte titre="Jeu">\n  <button>Jouer</button>\n</Carte>'),
    F('Complète pour que l’encadré montre ce qu’on met dedans.', `function Encadre({ [[children]] }) {
  return <article>{[[children]]}</article>
}`, ['titre', 'article'], 'children se reçoit comme un réglage, et s’affiche entre accolades.'),
    'react-1#y3',
    R('Écris une brique Page qui montre un h1 « Lumio », puis ce qu’on met dedans. App l’utilise déjà.', ['Reçois `{ children }`.', 'Montre le `h1`, puis `{children}`.', 'Une seule boîte autour.'], `function Page() {
  
}

` + app('<Page><p>Bienvenue</p></Page>'), `function Page({ children }) {
  return (
    <main>
      <h1>Lumio</h1>
      {children}
    </main>
  )
}

` + app('<Page><p>Bienvenue</p></Page>'), '{children} se met là où le contenu doit arriver.', [dans('h1', 'Lumio'), dans('p', 'Bienvenue')]),
  ], [
    R('Écris une brique Important qui met ce qu’on lui donne dans un b, dans un p. App l’utilise déjà.', ['Reçois `{ children }`.', 'Mets-le dans un `b`, lui-même dans un `p`.'], `function Important() {
  
}

` + main('<Important>Ferme la porte</Important>\n<Important>Éteins la lumière</Important>'), `function Important({ children }) {
  return <p><b>{children}</b></p>
}

` + main('<Important>Ferme la porte</Important>\n<Important>Éteins la lumière</Important>'), '<p><b>{children}</b></p>', dans('p b', 'Ferme la porte', 'Éteins la lumière')),
  ]),
  L('react-1f', 'className', 'Mettre du CSS', ['className', '<style> dans React'], [
    V('class devient className', 'Dans React, la classe s’écrit className.', 'Le mot `class` sert déjà à autre chose en JavaScript. React a donc choisi `className`. Le reste ne change pas : c’est le nom que ton CSS cherche.', main('<p className="note">Pense au pain</p>'), '`className="note"` : le paragraphe porte la classe note.', 'Rien ne change encore à l’écran : il manque le CSS. C’est juste après.'),
    VA('Ton CSS, dans l’écran', 'On met une balise style, avec le CSS dans un texte entre accolades.', 'C’est le même CSS que d’habitude. On l’écrit dans un texte, entre accents graves, car ses accolades à lui gêneraient React.\n\nDans une vraie appli, il est souvent dans un fichier à part.', main('<p className="note">Pense au pain</p>'), 'const css = `\n  .note { background: gold; padding: 16px; }\n`\n\n' + main('<style>{css}</style>\n<p className="note">Pense au pain</p>'), '`const css` : le CSS, rangé dans un texte.', '`<style>{css}</style>` : je le pose dans l’écran.', '`.note` : il s’applique au `className="note"`.'),
    'react-1#3',
    F('Complète pour que le titre soit rouge.', 'const css = `.[[alerte]] { color: red; }`\n\nexport default function App() {\n  return (\n    <main>\n      <style>{css}</style>\n      <h1 [[className]]="alerte">Attention</h1>\n    </main>\n  )\n}', ['class', 'h1'], 'Le nom est le même des deux côtés : .alerte dans le CSS, className="alerte" dans l’écran.'),
    B('Le fond doré n’apparaît pas. Quelle ligne corriger ?', main('<style>{css}</style>\n<p className="note">Pain</p>'), '<style>{css}</style>', '<style>css</style>', 'Sans accolades, React met le mot « css » au lieu de ton CSS.'),
    R('Le CSS est prêt. Montre deux p : « Payé » avec la classe ok, « En retard » avec la classe non.', ['Pose `<style>{css}</style>`.', 'Donne la bonne `className` à chaque `p`.'], 'const css = `\n  .ok { color: green; }\n  .non { color: red; }\n`\n\n' + main(''), 'const css = `\n  .ok { color: green; }\n  .non { color: red; }\n`\n\n' + main('<style>{css}</style>\n<p className="ok">Payé</p>\n<p className="non">En retard</p>'), '<p className="ok">Payé</p>', [dans('p', 'Payé', 'En retard'), ui('Payé est vert, En retard est rouge', 'getComputedStyle(t.all("p")[0]).color === "rgb(0, 128, 0)" && getComputedStyle(t.all("p")[1]).color === "rgb(255, 0, 0)"')]),
    R('Écris une brique Badge qui reçoit texte et le montre dans un b, avec la classe badge. Pose-la pour « Neuf ». Le CSS est prêt.', ['Reçois `{ texte }`.', 'Mets `className="badge"` sur le `b`.', 'Pose-la dans App.'], 'const css = `.badge { background: navy; color: white; padding: 8px; }`\n\nfunction Badge() {\n  \n}\n\n' + main('<style>{css}</style>\n'), 'const css = `.badge { background: navy; color: white; padding: 8px; }`\n\nfunction Badge({ texte }) {\n  return <b className="badge">{texte}</b>\n}\n\n' + main('<style>{css}</style>\n<Badge texte="Neuf" />'), '<b className="badge">{texte}</b>', [dans('b', 'Neuf'), ui('Le fond est bleu nuit', 'getComputedStyle(t.q("b")).backgroundColor === "rgb(0, 0, 128)"')]),
  ], [
    R('Écris le CSS toi-même : la classe carte a un fond pink et 20px de vide à l’intérieur. Mets-la sur un p « Bon anniversaire ».', ['Écris `.carte { … }` dans `css`.', 'Pose `<style>{css}</style>`.', 'Donne la classe au `p`.'], 'const css = `\n  \n`\n\n' + main('<style>{css}</style>\n'), 'const css = `\n  .carte { background: pink; padding: 20px; }\n`\n\n' + main('<style>{css}</style>\n<p className="carte">Bon anniversaire</p>'), '.carte { background: pink; padding: 20px; }', [dans('p', 'Bon anniversaire'), ui('Fond rose et 20 de vide', 'getComputedStyle(t.q("p")).backgroundColor === "rgb(255, 192, 203)" && getComputedStyle(t.q("p")).paddingTop === "20px"')]),
  ]),
  L('react-1g', '? : et &&', 'Montrer ou cacher', ['? : dans l’écran', '&& dans l’écran'], [
    V('Choisir entre deux', 'Entre accolades, ? : choisit ce qui s’affiche.', 'Tu connais `condition ? oui : non`. Dans l’écran, il choisit entre deux textes, ou entre deux balises.', `function Porte({ ouverte }) {
  return <p>{ouverte ? "Entre" : "Fermé"}</p>
}

` + main('<Porte ouverte={true} />\n<Porte ouverte={false} />'), '`ouverte ? … : …` : si c’est vrai, le premier. Sinon, le deuxième.'),
    V('Afficher ou rien', '&& affiche seulement si c’est vrai. Sinon, rien.', 'Parfois, il n’y a pas de deuxième choix : soit le mot est là, soit il n’y est pas.\n\nLis-le comme « si c’est neuf, alors montre ça ».', `function Film({ titre, neuf }) {
  return <p>{titre} {neuf && <b>Nouveau</b>}</p>
}

` + main('<Film titre="Charge" neuf={true} />\n<Film titre="Sintel" neuf={false} />'), '`neuf && <b>Nouveau</b>` : le `b` n’existe que si neuf est vrai.'),
    'react-2#2',
    Q('Que voit-on si vide vaut false ?', ['false', 'Rien', 'Panier vide'], 1, 'Avec &&, quand c’est faux, React n’affiche rien du tout.', '{vide && <p>Panier vide</p>}'),
    'react-1#y2',
    R('Écris une brique Message qui reçoit nom et lu. Elle montre le nom dans un p, suivi d’un b « Nouveau » seulement si lu est faux. App l’utilise déjà.', ['Montre `{nom}` dans le `p`.', 'Ajoute `{!lu && <b>Nouveau</b>}`.'], `function Message({ nom, lu }) {
  
}

` + main('<Message nom="Léa" lu={true} />\n<Message nom="Sam" lu={false} />'), `function Message({ nom, lu }) {
  return <p>{nom} {!lu && <b>Nouveau</b>}</p>
}

` + main('<Message nom="Léa" lu={true} />\n<Message nom="Sam" lu={false} />'), '! veut dire « le contraire ».', [ui('Deux messages', 't.all("p").length === 2'), dans('b', 'Nouveau'), ui('C’est Sam qui est nouveau', 't.all("p")[1].textContent.includes("Nouveau")')]),
  ], [
    R('Écris une brique Note qui reçoit points et montre « Réussi » à partir de 10, « À revoir » en dessous, dans un p. App l’utilise déjà.', ['Compare avec `points >= 10`.', 'Choisis avec `? :`.'], `function Note({ points }) {
  
}

` + main('<Note points={14} />\n<Note points={7} />'), `function Note({ points }) {
  return <p>{points >= 10 ? "Réussi" : "À revoir"}</p>
}

` + main('<Note points={14} />\n<Note points={7} />'), 'points >= 10 ? … : …', dans('p', 'Réussi', 'À revoir')),
    R('Écris une brique Colis qui montre « Colis » dans un p, et un p « Fragile » en plus si fragile est vrai. App l’utilise déjà.', ['Une seule boîte autour.', 'Le deuxième `p` arrive avec `&&`.'], `function Colis({ fragile }) {
  
}

` + main('<Colis fragile={true} />'), `function Colis({ fragile }) {
  return (
    <section>
      <p>Colis</p>
      {fragile && <p>Fragile</p>}
    </section>
  )
}

` + main('<Colis fragile={true} />'), '{fragile && <p>Fragile</p>}', [dans('p', 'Colis', 'Fragile'), { say: 'Fragile dépend du réglage', src: /fragile\s*(&&|\?)/ }]),
  ]),
]
