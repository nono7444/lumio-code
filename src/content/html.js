export default [
  { id: 'html-1', key: '<h1>', title: 'Ta première page', steps: [
    { t: 'info', title: 'Une page web, c’est du texte rangé dans des boîtes', text: 'Chaque boîte s’appelle une balise. Elle s’ouvre avec `<h1>` et se ferme avec `</h1>`. La barre / veut dire « fin ».\n\nLe navigateur lit les balises et sait quoi afficher : `h1` est le grand titre de la page.', code: '<h1>Ma vidéothèque</h1>', view: true },
    { t: 'choice', q: 'Quelle balise ferme un grand titre ?', opts: ['<h1>', '</h1>', '<h1/>', '<fin h1>'], a: 1, why: 'La barre / juste après le chevron < marque la fermeture.' },
    { t: 'info', title: 'Un paragraphe avec <p>', text: '`<p>` sert au texte normal. `p` est le début du mot « paragraphe ».\n\nLe titre annonce, le paragraphe explique.', code: '<h1>Dune</h1>\n<p>Un film de science-fiction de 2021.</p>', view: true },
    { t: 'fill', q: 'Complète pour afficher un titre puis un paragraphe.', code: '<___>Akira</h1>\n<p>Néo-Tokyo, 2019.</___>', bank: ['h1', 'p', '/p', 'titre'], a: ['h1', 'p'], why: 'La balise qui ouvre et celle qui ferme portent le même nom.' },
    { t: 'bug', q: 'Une balise est mal fermée. Sur quelle ligne ?', code: '<h1>Mes séries</h1>\n<p>Ce soir, on regarde quoi ?<p>\n<p>Reprendre l’épisode 4</p>', line: 2, why: 'Le paragraphe se termine par <p> au lieu de </p> : la barre a été oubliée.' },
    { t: 'code', q: 'À toi. Écris un grand titre « Lumio », puis en dessous un paragraphe « Mes films et mes séries ».', start: '', sol: '<h1>Lumio</h1>\n<p>Mes films et mes séries</p>', hint: 'Commence par <h1>Lumio</h1>, va à la ligne, puis fais pareil avec p.', tests: [
      { say: 'Un titre h1 qui contient Lumio', dom: (c) => /lumio/i.test(c.text('h1')) && /<\/h1>/i.test(c.html) },
      { say: 'Un paragraphe avec le texte demandé', dom: (c) => /films.+s[ée]ries/i.test(c.text('p')) && /<\/p>/i.test(c.html) }] },
  ] },
  { id: 'html-2', key: '<ul>', title: 'Listes, images et liens', steps: [
    { t: 'info', title: 'Une liste : <ul> et <li>', text: '`<ul>` est la liste entière. Chaque élément va dans un `<li>`, à l’intérieur.\n\nUne boîte dans une boîte : c’est comme ça que toutes les pages sont construites.', code: '<ul>\n  <li>Films</li>\n  <li>Séries</li>\n</ul>', view: true },
    { t: 'order', q: 'Remets dans l’ordre : la liste d’abord, la phrase ensuite.', lines: ['<ul>', '  <li>Demandes en cours</li>', '</ul>', '<p>1 demande</p>'], why: 'ul s’ouvre, contient li, puis se ferme avant le paragraphe.' },
    { t: 'info', title: 'Les attributs donnent des détails', text: 'Certaines balises ont besoin d’une précision, écrite dans la balise : `nom="valeur"`.\n\nPour un lien `<a>`, l’attribut `href` donne l’adresse à ouvrir.', code: '<a href="https://jellyfin.org">Ouvrir Jellyfin</a>', view: true },
    { t: 'fill', q: 'Complète ce lien : l’attribut qui donne l’adresse, puis la balise qui ferme.', code: '<a ___="https://github.com">Mon code</___>', bank: ['href', 'a', 'link', 'src'], a: ['href', 'a'], why: 'href porte l’adresse, et la balise a se referme avec </a>.' },
    { t: 'match', q: 'Associe chaque balise à son rôle.', pairs: [['<li>', 'Un élément de liste'], ['<a>', 'Un lien'], ['<img>', 'Une image'], ['<p>', 'Un paragraphe']] },
    { t: 'choice', q: 'Dans <img src="affiche.jpg" alt="Affiche de Dune">, à quoi sert alt ?', opts: ['À choisir la taille', 'À décrire l’image si elle ne s’affiche pas', 'À changer la couleur'], a: 1, why: 'alt est aussi lu à voix haute aux personnes qui ne voient pas l’écran.' },
    { t: 'code', q: 'Crée une liste avec trois films de ton choix.', start: '<ul>\n  \n</ul>', sol: '<ul>\n  <li>Dune</li>\n  <li>Akira</li>\n  <li>Heat</li>\n</ul>', hint: 'Trois lignes <li>…</li> entre <ul> et </ul>.', tests: [
      { say: 'Trois li dans la liste', dom: (c) => c.all('ul > li').length === 3 },
      { say: 'Aucun élément vide', dom: (c) => c.all('li').length > 0 && c.all('li').every((l) => l.textContent.trim()) }] },
  ] },
  { id: 'html-3', key: '{ }', title: 'Le CSS : habiller la page', steps: [
    { t: 'info', title: 'HTML dit quoi, CSS dit comment', text: 'Le CSS s’écrit dans une balise `<style>`. On choisit une balise, on ouvre des accolades, on donne des réglages :\n\n`color` est la couleur du texte, `background` celle du fond. Chaque réglage finit par un point-virgule.', code: '<style>\n  h1 {\n    color: white;\n    background: crimson;\n  }\n</style>\n<h1>Ce soir</h1>', view: true },
    { t: 'fill', q: 'Complète le CSS pour que le texte des paragraphes devienne doré.', code: 'p {\n  ___: gold___\n}', bank: ['color', ';', 'texte', ','], a: ['color', ';'], why: 'color règle la couleur du texte et ; termine le réglage.' },
    { t: 'info', title: 'Une classe pour viser un seul élément', text: 'Tu donnes un nom avec `class="carte"`. En CSS, tu le reprends avec un point devant : `.carte`.\n\n`padding` ajoute de l’espace à l’intérieur, `border-radius` arrondit les coins.', code: '<style>\n  .carte {\n    background: #22252b;\n    color: white;\n    padding: 20px;\n    border-radius: 16px;\n  }\n</style>\n<div class="carte">Dune, 2 h 35</div>', view: true },
    { t: 'match', q: 'Associe le réglage à son effet.', pairs: [['padding', 'Espace à l’intérieur'], ['margin', 'Espace à l’extérieur'], ['border-radius', 'Coins arrondis'], ['font-size', 'Taille du texte']] },
    { t: 'bug', q: 'La carte ne change pas de couleur. Quelle ligne corriger ?', code: '<style>\n  carte {\n    background: teal;\n  }\n</style>\n<div class="carte">Akira</div>', line: 2, why: 'Il manque le point : une classe s’écrit .carte en CSS.' },
    { t: 'code', q: 'Donne à la classe carte un fond de couleur, 24px d’espace intérieur et des coins arrondis de 16px.', start: '<style>\n  .carte {\n    color: white;\n    \n  }\n</style>\n<div class="carte">Heat, 1995</div>', sol: '<style>\n  .carte {\n    color: white;\n    background: teal;\n    padding: 24px;\n    border-radius: 16px;\n  }\n</style>\n<div class="carte">Heat, 1995</div>', hint: 'Trois lignes : background, padding, border-radius. Chacune finit par un point-virgule.', tests: [
      { say: 'Un fond de couleur', dom: (c) => !!(c.prop('.carte', 'background-color') || c.prop('.carte', 'background')) },
      { say: 'padding de 24px', dom: (c) => c.prop('.carte', 'padding') === '24px' },
      { say: 'border-radius de 16px', dom: (c) => c.prop('.carte', 'border-radius') === '16px' }] },
  ] },
]
