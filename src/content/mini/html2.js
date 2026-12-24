// Mini-projets HTML et CSS, suite : les dix chapitres ajoutés. Mêmes règles que html.js : seulement des mots déjà vus.
import { flat } from '../../run/page.js'
import { G, P, cap, own, COL, st, pal, px, bord, h1, h2, p, ul, img, button, pad, box, cells, rule, page, flex, grid, field, story, play, L, one, note, carte, order, say, CLAIR, SOMBRE, pareil } from './html.js'

const pseudo = (c, e, quoi, k) => c.d.defaultView.getComputedStyle(e, '::' + quoi).getPropertyValue(k).trim()
// Une règle pour un état qu'on ne voit pas au repos (clavier, faute, fenêtre ouverte) : on lit ce qu'elle dit.
const lue = (c, sel, marque, k, v, cond) => c.every(sel, (e) => c.rules.some((r) => {
  if (!r.sel.includes(marque) || (cond ? !cond.test(r.cond) : r.cond.trim())) return false
  try { if (!e.matches(r.sel.replaceAll(marque, '').trim() || '*')) return false } catch { return false }
  const i = c.d.createElement('i'), val = r.style.getPropertyValue(k) || (k === 'background' && r.style.getPropertyValue('background-color')); if (!val) return false
  c.d.body.append(i); i.style.transition = 'none'; const vu = k === 'background' ? 'background-color' : k
  i.style.setProperty(k, val); const a = c.cs(i, vu); i.style.setProperty(k, v); const b = c.cs(i, vu); i.remove(); return a === b
}))
const etat = (sel, who, marque, quand, decl) => rule(sel + marque, decl, Object.entries(decl).map(([k, v]) => G(`${cap(who)}, ${quand} : ${P[k][0](v)}`, (c) => lue(c, sel, marque, k, v))), [`Écris une règle \`${sel}${marque} { }\`, sans espace avant les deux-points. ${Object.keys(decl).map((k) => P[k][1]).join(' ')}`])
const degrade = (sel, who, a, b) => rule(sel, { background: `linear-gradient(${a}, ${b})` }, [G(`${cap(who)} : fond en dégradé, de \`${a}\` à \`${b}\``, (c) => pareil(c, sel, 'background', `linear-gradient(${a}, ${b})`, 'background-image'))], ['Un dégradé s’écrit `background: linear-gradient(couleur, couleur)`.'])
const fond = (sel, who, src) => rule(sel, { 'background-image': `url("${src}")`, 'background-size': 'cover' }, [G(`${cap(who)} : la photo \`${src}\` en fond`, (c) => c.every(sel, (e) => c.cs(e, 'background-image').includes(src))), G('La photo couvre toute la boîte', (c) => c.is(sel, 'background-size', 'cover'))], [`\`background-image: url("${src}")\` pose la photo. \`background-size: cover\` lui fait couvrir la boîte.`])
const milieu = (sel, who, w) => rule(sel, { 'max-width': w, margin: '0 auto' }, [G(`${cap(who)} : ${w} de large au plus`, (c) => c.is(sel, 'max-width', w)), G(`${cap(who)} : au milieu quand l’écran est large`, (c) => c.at(1200, () => c.every(sel, (e) => { const l = parseFloat(c.cs(e, 'margin-left')); return l > 5 && Math.abs(l - parseFloat(c.cs(e, 'margin-right'))) < 1 })))], ['`max-width` fixe la plus grande largeur.', '`margin: 0 auto` partage le vide à gauche et à droite.'])
const police = (nom, sel, who, r) => { const s = r.pick(['monospace', 'serif', 'sans-serif']), f = nom.toLowerCase() + '.woff2'; return { css: [['@font-face', { 'font-family': nom, src: `url("${f}")` }], [sel, { 'font-family': `${nom}, ${s}` }]], goals: [
  G(`Une police à toi : le nom \`${nom}\`, le fichier \`${f}\``, (c) => new RegExp(`@font-face\\s*\\{(?=[^}]*font-family:\\s*["']?${nom})[^}]*url\\(\\s*["']?${f}`, 'i').test(c.css)),
  G(`${cap(who)} : lettres \`${nom}\`, avec \`${s}\` en secours`, (c) => P['font-family'][2](c, sel, `${nom}, ${s}`))], steps: ['Présente la police dans `@font-face { }` : `font-family`, puis `src: url("…")`.', `Sur \`${sel}\`, écris son nom, une virgule, puis le secours.`] } }
const LETTRES = ['Georgia, serif', 'Verdana, sans-serif', 'Courier, monospace', 'Arial, sans-serif']
const plein = (l, cls) => ({ html: l.map((x) => `<div class="${cls}">${x}</div>`).join('\n'), goals: [G(`${l.length} boîtes \`div\` de classe \`${cls}\` : ${l.join(', ')}`, (c) => l.every((x) => c.has('div.' + cls, x)) && c.all('div.' + cls).length === l.length)], steps: [`Chaque boîte est un \`<div class="${cls}">\`.`] })
const LONG = (t) => `${t.p} ${t.p2} ${t.l.join('. ')}. ${t.p} ${t.p2}`
const jours = (t) => ({ html: [t.p, t.p2, ...t.l, t.p, t.p2, ...t.l].map((x) => `<p>${x}</p>`).join('\n'), goals: [G('Au moins huit textes `p`, pour pouvoir défiler', (c) => c.all('p').length >= 8)], steps: ['Écris au moins huit petits textes `<p>`. Tu peux répéter les mêmes.'] })
const bulle = (nom, btn, txt) => ({ html: `<button popovertarget="${nom}">${btn}</button>\n<div id="${nom}" popover>${txt}</div>`, goals: [
  G(`Une fenêtre \`div\` nommée \`${nom}\`, cachée au départ : « ${txt} »`, (c) => c.has(`div#${nom}[popover]`, txt)), G(`Un bouton « ${btn} » qui l’ouvre`, (c) => c.all(`button[popovertarget="${nom}"]`).some((b) => own(b) === flat(btn)))], steps: [`La fenêtre : \`<div id="${nom}" popover>\`.`, `Le bouton : \`popovertarget="${nom}"\`, sans dièse.`] })

// Un fichier entier : <!doctype html>, la tête et le corps.
const TETE = {
  charset: { html: '<meta charset="utf-8">', goals: [G('Le réglage des accents, `utf-8`', (c) => /<meta\s+charset\s*=\s*["']?utf-?8/i.test(c.code))], steps: ['Les accents : `<meta charset="utf-8">`.'] },
  ecran: { html: '<meta name="viewport" content="width=device-width, initial-scale=1">', goals: [G('Le réglage pour le téléphone', (c) => c.all('meta[name=viewport]').some((m) => /initial-scale\s*=\s*1/.test(m.content) && /width\s*=\s*device-width/.test(m.content)))], steps: ['Le téléphone : `<meta name="viewport" content="width=device-width, initial-scale=1">`.'] },
}
const onglet = (x) => ({ html: `<title>${x}</title>`, goals: [G(`L’onglet s’appelle « ${x} »`, (c) => c.all('title').some((e) => own(e) === flat(x)))], steps: ['Le nom de l’onglet va dans `<title>`, dans la tête.'] })
const relie = (f) => ({ html: `<link rel="stylesheet" href="${f}">`, goals: [G(`Le fichier de style \`${f}\` est relié`, (c) => c.all('link[rel=stylesheet]').some((l) => l.getAttribute('href') === f))], steps: [`Relie le style : \`<link rel="stylesheet" href="${f}">\`, dans la tête.`] })
const memo = (x) => ({ html: `<!-- ${x} -->`, goals: [G(`Une note cachée dans le code : « ${x} »`, (c) => [...c.code.matchAll(/<!--([\s\S]*?)-->/g)].some((m) => flat(m[1]) === flat(x)))], steps: ['Une note pour toi s’écrit entre `<!--` et `-->`.'] })
const LANGUES = [['fr', 'français', null], ['en', 'anglais', 'Welcome'], ['es', 'espagnol', 'Hola'], ['it', 'italien', 'Benvenuti']]
const doc = (t, ask, tete, corps, lang = LANGUES[0]) => {
  const css = corps.flatMap((x) => x.css || []), style = css.length && page('', '', ...corps.filter((x) => x.css)).sol.match(/^<style>[\s\S]*?<\/style>/)[0], dedans = corps.map((x) => x.html).filter(Boolean).join('\n')
  const parts = [...(tete || []), ...corps]
  return { title: t.titre, ask: say(t, ask), goals: [
    G('La première ligne annonce une page web : `<!doctype html>`', (c) => /^\s*<!doctype html>/i.test(c.code)),
    G(`Toute la page est dans \`html\`, en ${lang[1]} (\`${lang[0]}\`)`, (c) => new RegExp(`<html[^>]*\\slang\\s*=\\s*["']?${lang[0]}\\b[^>]*>[\\s\\S]*</html>\\s*$`, 'i').test(c.code)),
    ...(tete ? [G('Une tête `head`, puis un corps `body`', (c) => /<head>[\s\S]*<\/head>\s*<body>[\s\S]*<\/body>/i.test(c.code))] : []),
    ...(style ? [G('Le style est dans la tête', (c) => /<head>[\s\S]*<style>[\s\S]*<\/head>/i.test(c.code))] : []),
    ...parts.flatMap((x) => x.goals || [])],
  steps: ['Commence par `<!doctype html>`.', `Ouvre \`<html lang="${lang[0]}">\`, et ferme-le tout à la fin.`, ...(tete ? ['Dedans, écris `<head>` pour les réglages, puis `<body>` pour ce qu’on voit.'] : []), ...new Set(parts.flatMap((x) => x.steps || []))],
  sol: `<!doctype html>\n<html lang="${lang[0]}">\n${tete ? `<head>\n${pad([...tete.map((x) => x.html), ...(style ? [style] : [])].join('\n'))}\n</head>\n<body>\n${pad(dedans)}\n</body>` : pad(dedans)}\n</html>` }
}

// Formulaires, vidéo, tableau, icônes
const zone = (i, x) => ({ html: `<label for="${i}">${x}</label>\n<textarea id="${i}"></textarea>`, goals: [G(`Une grande case \`textarea\` reliée à son texte « ${x} »`, (c) => c.all('label').some((l) => own(l) === flat(x) && l.control?.localName === 'textarea'))], steps: ['La grande case : `<textarea id="…"></textarea>`, avec un `label` dont le `for` est le même mot.'] })
const choix = (i, x, l) => ({ html: `<label for="${i}">${x}</label>\n<select id="${i}">\n${l.map((y) => `  <option>${y}</option>`).join('\n')}\n</select>`, goals: [G(`Une liste \`select\` reliée à son texte « ${x} », avec : ${l.join(', ')}`, (c) => c.all('label').some((e) => own(e) === flat(x) && e.control?.localName === 'select' && l.every((y) => [...e.control.options].some((o) => own(o) === flat(y)))))], steps: ['La liste : `<select id="…">`, avec une `<option>` par choix.'] })
const ronds = (nom, l) => ({ html: l.map((x) => `<label>\n  <input type="radio" name="${nom}">\n  ${x}\n</label>`).join('\n'), goals: [G(`${l.length} ronds du même groupe \`${nom}\`, un seul choix possible : ${l.join(', ')}`, (c) => l.every((x) => c.all('label').some((e) => own(e) === flat(x) && e.control?.type === 'radio' && e.control.name === nom)))], steps: [`Chaque rond : un \`<label>\`, dedans \`<input type="radio" name="${nom}">\`, puis le texte.`] })
const oblige = (i, x, type) => { const f = field(i, x, type); return { ...f, html: f.html.replace(/>$/, ' required>'), goals: [...f.goals, G(`La case « ${x} » est obligatoire`, (c) => c.all('label').some((l) => own(l) === flat(x) && l.control?.required))], steps: [...f.steps, 'Pour rendre une case obligatoire, ajoute `required`.'] } }
const boiteForm = (t, ...x) => box('form', '', [...x, button(t.btn)], 'Un formulaire `form`')
const video = (t, w) => { const n = t.img.replace('.jpg', ''); return { html: `<video src="${n}.mp4" poster="${t.img}"${w ? ` width="${w}"` : ''} controls></video>`, goals: [G(`Une vidéo \`${n}.mp4\`, avec l’affiche \`${t.img}\``, (c) => c.all('video').some((v) => v.getAttribute('src') === n + '.mp4' && v.getAttribute('poster') === t.img)), G('La vidéo a ses boutons', (c) => c.every('video', (v) => v.controls)), ...(w ? [G(`La vidéo fait ${w} de large`, (c) => c.every('video', (v) => v.getAttribute('width') === String(w)))] : [])], steps: ['`<video>` prend `src` pour le fichier et `poster` pour l’affiche.', 'Ajoute `controls` pour les boutons, et ferme avec `</video>`.'] } }
const figure = (t, x) => ({ html: `<figure>\n  <img src="${t.img}" alt="${t.alt}">\n  <figcaption>${x}</figcaption>\n</figure>`, goals: [G(`Dans une \`figure\` : l’image \`${t.img}\`, décrite par « ${t.alt} »`, (c) => c.all('figure img').some((i) => i.getAttribute('src') === t.img && flat(i.alt).includes(flat(t.alt)))), G(`Sa légende : « ${x} »`, (c) => c.has('figure figcaption', x))], steps: ['Ouvre `<figure>`, mets l’image, puis la légende dans `<figcaption>`.'] })
const mots = (cls, a, b, c2) => ({ html: `<p><span class="${cls}">${a}</span> ${b}<br>${c2}</p>`, goals: [G(`Un texte \`p\` : « ${a} ${b} », puis « ${c2} » à la ligne`, (c) => c.all('p').some((e) => own(e) === flat(a + b + c2) && e.querySelector('br'))), G(`« ${a} » est dans un \`span\` de classe \`${cls}\``, (c) => c.all('p span.' + cls).some((e) => own(e) === flat(a)))], steps: ['Tout est dans un seul `<p>`. `<br>` passe à la ligne.', `Entoure le mot avec \`<span class="${cls}">\`.`] })
const ICONES = [['lecture', 'M6 4l14 8-14 8z'], ['arrêt', 'M5 5h14v14h-14z'], ['plus', 'M10 4h4v6h6v4h-6v6h-4v-6h-6v-4h6z'], ['losange', 'M12 2l10 10-10 10-10-10z'], ['maison', 'M12 3l9 8h-3v9h-12v-9h-3z']]
const icone = ([nom, d], w, lien) => ({ html: `<${lien.tag}${lien.att || ''}>\n  <svg viewBox="0 0 24 24" width="${w}" height="${w}" fill="currentColor">\n    <path d="${d}"></path>\n  </svg>${lien.txt ? '\n  ' + lien.txt : ''}\n</${lien.tag}>`, goals: [
  G(`${lien.dit}${lien.txt ? ` « ${lien.txt} »` : ''}, avec l’icône ${nom} dedans : un \`path\` avec \`d="${d}"\``, (c) => c.all(`${lien.tag} svg[viewBox="0 0 24 24"] path`).some((e) => e.getAttribute('d').replace(/\s+/g, ' ').trim() === d && own(e.closest(lien.tag)) === flat(lien.txt || ''))),
  G(`L’icône fait ${w} sur ${w}`, (c) => c.every('svg', (e) => e.getAttribute('width') === String(w) && e.getAttribute('height') === String(w))), G('Elle prend la couleur du texte', (c) => c.every('svg', (e) => c.cs(e, 'fill') === c.cs(e.parentElement, 'color')) && /currentcolor/i.test(c.code)), ...(lien.goals || [])], steps: ['L’icône : `<svg viewBox="0 0 24 24" width="…" height="…" fill="currentColor">`.', 'Dedans : `<path d="…"></path>`. Recopie le dessin de la demande.', ...(lien.steps || [])] })
const cases = (l) => ({ html: `<table>\n${l.map((x) => `  <td>${x}</td>`).join('\n')}\n</table>`, goals: [G(`Un tableau avec ${l.length} cases : ${l.join(', ')}`, (c) => c.all('table td').length === l.length && l.every((x) => c.has('table td', x)))], steps: ['Ouvre `<table>`, puis écris chaque case dans `<td>`.'] })
const tableau = (tetes, lignes) => ({ html: `<table>\n  <tr>\n${tetes.map((x) => `    <th>${x}</th>`).join('\n')}\n  </tr>\n${lignes.map((l) => `  <tr>\n${l.map((x) => `    <td>${x}</td>`).join('\n')}\n  </tr>`).join('\n')}\n</table>`, goals: [G(`Un tableau, avec les titres ${tetes.join(' et ')}`, (c) => tetes.every((x) => c.has('table tr th', x))), ...lignes.map((l, i) => G(`Ligne ${i + 1} : ${l.join(', ')}`, (c) => { const tr = c.all('table tr')[i + 1]; return tr && [...tr.querySelectorAll('td')].map(own).join('|') === l.map(flat).join('|') }))], steps: ['Une ligne est un `<tr>`. La première contient les titres, dans des `<th>`.', 'Les autres lignes contiennent des `<td>`.'] })
const tiroir = (x, y) => ({ html: `<details>\n  <summary>${x}</summary>\n  <p>${y}</p>\n</details>`, goals: [G(`Un tiroir fermé, avec l’étiquette « ${x} » et le texte « ${y} » dedans`, (c) => c.all('details').some((d) => !d.open && own(d.querySelector('summary') || {}) === flat(x) && [...d.querySelectorAll('p')].some((e) => own(e) === flat(y))))], steps: ['Ouvre `<details>`. L’étiquette va dans `<summary>`, la réponse dans `<p>`.'] })
const prixDe = (r, l) => l.map((x) => [x, `${r.pick([5, 7, 8, 9, 12, 14, 15, 18, 20, 25])} euros`])
// Une boîte posée dans une autre.
const pose = (cls, dehors, dedans, decl, who) => [box('div', cls, dehors), st('.' + cls, { position: 'relative' }, 'la grande boîte'), st('.' + dedans, { position: 'absolute', ...decl }, who)]

export const recipes = {
  // Une vraie page
  'html-3g': [
    (t, r) => { const g = r.pick(LANGUES); return doc(t, `veut un vrai fichier de page, en ${g[1]}.`, null, [h1(g[2] || t.titre), ...(g[2] ? [h2(t.titre)] : [p(t.p)])], g) },
    (t, r) => doc(t, 'veut un vrai fichier, avec un titre et une liste.', null, [h1(t.titre), ul(L(t, r, r.pick([2, 3])))]),
    (t, r) => { const g = r.pick(LANGUES.slice(1)); return doc(t, `reçoit des visiteurs d’ailleurs. Fais la page en ${g[1]}.`, null, [h1(g[2]), img(t.img, t.alt)], g) },
  ],
  'html-3h': [
    (t, r) => doc(t, 'veut une page bien rangée : le style dans la tête, le reste dans le corps.', [], [h1(t.titre), p(t.p), st('h1', { color: r.pick(['teal', 'crimson', 'navy', 'purple', 'green']) })]),
    (t, r) => doc(t, 'veut une page colorée et bien rangée.', [], [h1(t.titre), ul(L(t, r, 2)), st('body', pal(r))]),
    (t, r) => doc(t, 'veut un titre bien visible, dans un fichier propre.', [], [h1(t.titre), p(t.p2), st('h1', { ...pal(r), padding: px(r, 12, 16, 20) })]),
  ],
  'html-3i': [
    (t) => doc(t, 'veut son nom dans l’onglet, et des accents bien écrits.', [TETE.charset, onglet(t.titre)], [h1(t.titre), p(t.p)]),
    (t, r) => { const x = r.pick(t.l); return doc(t, 'veut une page pour une seule chose, avec un onglet à son nom.', [TETE.charset, onglet(x)], [h1(x), p(t.p2), button(t.btn)]) },
    (t, r) => doc(t, 'veut une page avec un onglet, une image et une liste.', [TETE.charset, onglet(t.titre)], [h1(t.titre), img(t.img, t.alt), ul(L(t, r, 2))]),
  ],
  'html-3j': [
    (t) => doc(t, 'veut une page qui se lit bien sur téléphone.', [TETE.charset, TETE.ecran, onglet(t.titre)], [h1(t.titre), p(t.p), button(t.btn)]),
    (t, r) => doc(t, 'veut une page pour téléphone, avec un peu de couleur.', [TETE.charset, TETE.ecran, onglet(t.titre)], [h1(t.titre), ul(L(t, r, 3)), st('body', pal(r))]),
    (t, r) => { const x = r.pick(t.l); return doc(t, 'veut une petite page à ouvrir dans la rue, sur son téléphone.', [TETE.charset, TETE.ecran, onglet(x)], [h1(x), p(t.p2)]) },
  ],
  'html-3k': [
    (t, r) => doc(t, 'range son style dans un fichier à part.', [TETE.charset, onglet(t.titre), relie(r.pick(['style.css', 'site.css', 'page.css']))], [h1(t.titre), memo(r.pick(['La phrase du jour', 'À changer demain', 'Le texte du client'])), p(t.p)]),
    (t, r) => doc(t, 'veut deux notes cachées pour s’y retrouver, et le style dans un fichier.', [TETE.charset, onglet(t.titre), relie(`${r.pick(['style', 'couleurs', 'boutique'])}.css`)], [memo('Le haut'), h1(t.titre), memo(r.pick(['La liste', 'Le choix', 'Les noms'])), ul(L(t, r, 2))]),
  ],
  'html/vraie-page': [
    (t, r) => doc(t, 'veut un fichier complet, prêt à être mis en ligne.', [TETE.charset, TETE.ecran, onglet(t.titre)], [memo('Le haut de la page'), h1(t.titre), img(t.img, t.alt), p(t.p), button(t.btn), st('body', pal(r)), st('button', { padding: px(r, 12, 16), 'border-radius': px(r, 8, 12) })]),
    (t, r) => doc(t, 'veut un fichier complet, avec son style à part.', [TETE.charset, TETE.ecran, onglet(t.titre), relie(r.pick(['style.css', 'site.css']))], [h1(t.titre), p(t.p), memo(r.pick(['Ce qu’on propose', 'Notre choix'])), ul(t.l), button(t.btn)]),
  ],

  // De beaux textes
  'html-3l': [
    (t, r) => page(t.titre, say(t, 'veut un titre avec du caractère.'), h1(t.titre), p(t.p), st('h1', { 'font-family': r.pick(LETTRES), 'font-weight': r.pick(['300', '800', '900']) })),
    (t, r) => page(t.titre, say(t, 'veut deux sortes de lettres.'), h1(t.titre), p(t.p2), st('h1', { 'font-family': LETTRES[0], 'font-weight': r.pick(['300', '400', '900']) }), st('p', { 'font-family': r.pick(LETTRES.slice(1)) })),
    (t, r) => page(t.titre, say(t, 'veut une phrase plus forte que l’autre.'), note('fort', t.p), p(t.p2), st('.fort', { 'font-weight': r.pick(['600', '700', '800']), 'font-size': px(r, 20, 22, 24), 'font-family': r.pick(LETTRES) }, 'le texte `fort`')),
  ],
  'html-3m': [
    (t, r) => page(t.titre, say(t, 'veut un grand titre serré, et un texte qui respire.'), h1(t.titre), p(`${t.p} ${t.p2}`), st('h1', { 'font-size': px(r, 40, 44, 48), 'letter-spacing': r.pick(['-1px', '-2px']) }), st('p', { 'line-height': r.pick(['1.5', '1.6', '1.7', '1.8']) })),
    (t, r) => { const x = r.pick(['Nouveau', 'Ce mois-ci', 'À voir']); return page(t.titre, say(t, 'veut un petit mot très espacé au-dessus du titre.'), note('mot', x), h1(t.titre), st('.mot', { 'letter-spacing': px(r, 3, 4, 5, 6) }, 'le petit mot'), st('h1', { 'line-height': r.pick(['1', '1.1', '1.2']) })) },
  ],
  'html-3n': [
    (t, r) => page(t.titre, say(t, 'veut un accueil centré, aux lignes bien équilibrées.'), h1(t.p), p(t.p2), st('h1', { 'text-align': 'center', 'text-wrap': 'balance', color: r.pick(['navy', 'teal', 'crimson', 'purple']) }), st('p', { 'text-align': 'center' })),
    (t, r) => page(t.titre, say(t, 'veut un titre équilibré, et sa note à droite.'), h2(t.p), note('note', t.titre), st('h2', { 'font-size': px(r, 26, 28, 30, 32), 'text-wrap': 'balance' }), st('.note', { 'text-align': 'right' }, 'la note')),
  ],
  'html-3o': [
    (t, r) => page(t.titre, say(t, 'a sa propre police, et l’envoie avec son site.'), h1(t.titre), p(t.p), police(r.pick(['Machine', 'Plume', 'Ronde', 'Affiche', 'Craie']), 'h1', 'le titre', r), st('h1', { 'font-size': r.pick(['2rem', '2.5rem', '3rem']) })),
    (t, r) => page(t.titre, say(t, 'veut des tailles qui suivent les réglages du téléphone.'), h1(t.titre), h2(t.p), p(t.p2), st('h1', { 'font-size': r.pick(['2.5rem', '3rem', '4rem']) }), st('h2', { 'font-size': r.pick(['1.5rem', '1.75rem', '2rem']) }), police(r.pick(['Encre', 'Soleil', 'Rivage']), 'h2', 'le petit titre', r)),
  ],
  'html/textes': [
    (t, r) => page(t.titre, say(t, 'veut l’entrée d’un beau magazine.'), note('mot', r.pick(['Dossier', 'À la une', 'Portrait'])), h1(t.titre), p(`${t.p} ${t.p2}`), st('.mot', { 'letter-spacing': px(r, 3, 4, 5), 'font-weight': '700' }, 'le petit mot'), police(r.pick(['Plume', 'Affiche', 'Craie']), 'h1', 'le titre', r), st('h1', { 'font-size': r.pick(['2.5rem', '3rem']), 'text-wrap': 'balance' }), st('p', { 'line-height': r.pick(['1.6', '1.7', '1.8']) })),
    (t, r) => page(t.titre, say(t, 'veut une affiche centrée, à lire de loin.'), h1(t.titre), h2(t.p), st('body', { ...pal(r), 'text-align': 'center', 'font-family': r.pick(LETTRES) }), st('h1', { 'font-size': r.pick(['3rem', '3.5rem', '4rem']), 'letter-spacing': r.pick(['-1px', '-2px']), 'font-weight': '900' }), st('h2', { 'text-wrap': 'balance', 'line-height': r.pick(['1.2', '1.3', '1.4']) })),
  ],

  // Des boîtes précises
  'html-3p': [
    (t, r) => { const n = r.pick([20, 35, 40, 55, 60, 75, 80]); return page(t.titre, say(t, `veut une jauge remplie à ${n} %.`), h1(t.titre), box('div', 'jauge', [one('plein', String(n))]), st('.jauge', bord(r), 'la jauge'), st('.plein', { ...pal(r), width: n + '%' }, 'la partie pleine')) },
    (t, r) => page(t.titre, say(t, 'veut une image de la bonne largeur.'), h1(t.titre), img(t.img, t.alt), st('img', { width: r.pick(['50%', '80%', '100%', '200px', '240px', '260px']), 'border-radius': px(r, 8, 12, 16) }, 'l’image')),
    (t, r) => page(t.titre, say(t, 'veut un bouton très large, sur une carte étroite.'), carte(p(t.p), button(t.btn)), st('.carte', { ...pal(r), width: px(r, 220, 240, 260), padding: px(r, 16, 20) }, 'la carte'), st('button', { width: '100%', padding: px(r, 10, 12, 14) })),
  ],
  'html-3q': [
    (t, r) => page(t.titre, say(t, 'veut une page centrée, même sur un grand écran.'), box('div', 'page', [h1(t.titre), p(t.p)]), milieu('.page', 'la page', px(r, 280, 300, 320, 340)), st('.page', { ...pal(r), padding: px(r, 16, 20, 24) }, 'la page')),
    (t, r) => page(t.titre, say(t, 'veut une fiche au milieu, avec sa liste.'), carte(h2(t.titre), ul(L(t, r, 3))), st('body', { background: r.pick(['lavender', 'beige', 'ivory']) }), milieu('.carte', 'la carte', px(r, 240, 260, 300)), st('.carte', { background: 'white', 'border-radius': px(r, 12, 16, 20) }, 'la carte')),
  ],
  'html-3r': [
    (t, r) => { const n = px(r, 80, 96, 100, 120); return page(t.titre, say(t, 'veut une photo toute ronde.'), img(t.img, t.alt), h1(t.titre), st('img', { width: n, height: n, 'object-fit': 'cover' }, 'l’image'), rule('img', { 'border-radius': '50%' }, [G('L’image est ronde (`50%`)', (c) => c.every('img', (e) => ['50%', parseFloat(n) / 2 + 'px'].includes(c.cs(e, 'border-top-left-radius'))))], ['Des coins à `50%` font un rond.'])) },
    (t, r) => page(t.titre, say(t, 'veut un grand bandeau photo, pas écrasé.'), img(t.img, t.alt), h1(t.titre), p(t.p), st('img', { width: '100%', height: px(r, 120, 140, 160, 180), 'object-fit': 'cover', 'border-radius': px(r, 8, 12, 16) }, 'l’image')),
  ],
  'html-3s': [
    (t, r) => page(t.titre, say(t, 'veut son règlement dans une petite boîte qui défile.'), h2(t.titre), one('regles', LONG(t)), st('.regles', { ...pal(r), height: px(r, 70, 80, 90, 100), overflow: 'auto', 'margin-top': px(r, 12, 16, 20, 24) }, 'la boîte')),
    (t, r) => page(t.titre, say(t, 'veut de l’air entre les morceaux de sa page.'), h1(t.titre), carte(p(LONG(t))), button(t.btn), st('.carte', { background: pal(r).background, height: px(r, 80, 100, 120), overflow: 'auto', 'margin-bottom': px(r, 16, 20, 24, 32) }, 'la carte'), st('h1', { 'margin-bottom': px(r, 6, 8, 10) })),
  ],
  'html-3t': [
    (t, r) => page(t.titre, say(t, 'veut une bannière en dégradé, avec une ombre.'), one('banniere', t.titre), degrade('.banniere', 'la bannière', r.pick(SOMBRE), r.pick(['mediumpurple', 'crimson', 'teal', 'slateblue'])), st('.banniere', { color: 'white', padding: px(r, 24, 30, 40), 'box-shadow': `0 ${r.pick([6, 8, 10])}px ${r.pick([20, 24, 30])}px gray` }, 'la bannière')),
    (t, r) => page(t.titre, say(t, 'veut une carte qui flotte au-dessus d’un ciel.'), degrade('body', 'toute la page', r.pick(['skyblue', 'orange', 'pink']), r.pick(['white', 'ivory', 'lavender'])), carte(h2(t.titre), p(t.p2)), st('.carte', { background: 'white', padding: px(r, 16, 20, 24), 'border-radius': px(r, 12, 16, 20), 'box-shadow': `0 ${r.pick([4, 6, 8])}px ${r.pick([12, 16, 20])}px silver` }, 'la carte')),
  ],
  'html-3u': [
    (t, r) => page(t.titre, say(t, 'veut sa photo derrière le titre.'), box('div', 'une', [h1(t.titre)]), fond('.une', 'la boîte', t.img), st('.une', { color: 'white', padding: px(r, 40, 50, 60, 70), 'border-radius': px(r, 12, 16, 20) }, 'la boîte')),
    (t, r) => page(t.titre, say(t, 'veut sa photo derrière une phrase et un bouton.'), box('div', 'affiche', [h2(t.p), button(t.btn)]), fond('.affiche', 'l’affiche', t.img), st('.affiche', { color: 'white', height: px(r, 160, 200, 240) }, 'l’affiche'), st('button', { ...pal(r), padding: px(r, 10, 12, 14) })),
  ],
  'html/precis': [
    (t, r) => page(t.titre, say(t, 'veut une page de profil soignée.'), carte(img(t.img, t.alt), h1(t.titre), p(t.p), button(t.btn)), degrade('body', 'toute la page', r.pick(['skyblue', 'pink', 'gold']), 'white'), milieu('.carte', 'la carte', px(r, 280, 300, 320)), st('.carte', { background: 'white', padding: px(r, 20, 24), 'box-shadow': `0 ${r.pick([6, 8])}px ${r.pick([20, 24])}px gray` }, 'la carte'), st('img', { width: '100%', height: px(r, 120, 140), 'object-fit': 'cover' }, 'l’image'), st('button', { width: '100%', 'margin-top': px(r, 8, 12) })),
    (t, r) => page(t.titre, say(t, 'veut une grande photo d’accueil, et ses infos dans une boîte qui défile.'), box('div', 'une', [h1(t.titre)]), one('infos', LONG(t)), fond('.une', 'la photo', t.img), st('.une', { color: 'white', height: px(r, 160, 200, 220) }, 'la photo'), milieu('.infos', 'la boîte', px(r, 300, 320, 340)), st('.infos', { ...pal(r), height: px(r, 80, 90, 100), overflow: 'auto', padding: px(r, 12, 16) }, 'la boîte')),
  ],

  // Placer où tu veux
  'html-5d': [
    (t, r) => page(t.titre, say(t, 'veut un badge dans le coin de l’écran.'), h1(t.titre), p(t.p), one('badge', r.pick(['Promo', 'Nouveau', 'Complet', '3'])), st('.badge', { ...pal(r), padding: px(r, 6, 8, 10), position: 'absolute', top: px(r, 8, 10, 12, 16), right: px(r, 8, 10, 12, 16) }, 'le badge')),
    (t, r) => page(t.titre, say(t, 'veut son bouton tout en haut, à droite.'), h1(t.titre), ul(L(t, r, 3)), button(t.btn), st('button', { ...pal(r), position: 'absolute', top: px(r, 12, 16, 20), right: px(r, 12, 16, 20), 'border-radius': px(r, 8, 12, 20) })),
  ],
  'html-5e': [
    (t, r) => page(t.titre, say(t, 'veut le titre posé sur sa photo, en bas à gauche.'), ...pose('affiche', [img(t.img, t.alt), one('titre', t.titre)], 'titre', { ...pal(r), left: px(r, 8, 12, 16), bottom: px(r, 8, 12, 16) }, 'le titre'), st('img', { width: '100%' }, 'l’image')),
    (t, r) => page(t.titre, say(t, 'veut une étiquette sur le coin de sa carte.'), ...pose('carte', [h2(t.titre), p(t.p), one('prix', `${r.pick([9, 12, 15, 19, 25])} €`)], 'prix', { ...pal(r), bottom: px(r, 8, 10, 12), right: px(r, 8, 10, 12) }, 'le prix'), st('.carte', { background: 'lavender', padding: px(r, 20, 24, 30) }, 'la grande boîte')),
  ],
  'html-5f': [
    (t, r) => { const v = r.pick(['teal', 'navy', 'purple', 'maroon']); return page(t.titre, say(t, 'veut un voile coloré, avec le titre par-dessus.'), ...pose('une', [h2(t.titre), one('voile', '')].map((x, i) => (i ? { html: '<div class="voile"></div>', goals: [G('Dans la grande boîte, une boîte `div` vide de classe `voile`', (c) => c.q('.une > div.voile'))], steps: ['Le voile est un `<div class="voile"></div>` vide.'] } : x)), 'voile', { inset: '0' }, 'le voile'), degrade('.voile', 'le voile', v, 'black'), st('.une', { height: px(r, 120, 140, 160, 180) }, 'la grande boîte'), st('h2', { position: 'absolute', color: 'white', 'z-index': r.pick(['2', '3', '5']) })) },
    (t, r) => { const [a, b] = L(t, r, 2), x = pal(r), y = pal(r); return page(t.titre, say(t, 'veut deux cartes l’une sur l’autre, la première devant.'), one('devant', a), one('derriere', b), st('.devant', { ...x, position: 'absolute', top: '20px', left: '20px', padding: px(r, 24, 30, 36), 'z-index': r.pick(['2', '3', '4']) }, 'la carte de devant'), st('.derriere', { ...y, position: 'absolute', top: px(r, 45, 50, 55), left: px(r, 50, 60, 70), padding: px(r, 24, 30, 36), 'z-index': '1' }, 'la carte de derrière')) },
  ],
  'html-5g': [
    (t, r) => page(t.titre, say(t, 'veut un menu qui reste collé en haut quand on défile.'), one('menu', t.l.join(', ')), jours(t), st('.menu', { ...pal(r), padding: px(r, 10, 12, 14), position: 'sticky', top: '0' }, 'le menu')),
    (t, r) => page(t.titre, say(t, 'veut un bouton toujours à portée de pouce.'), h1(t.titre), jours(t), button(t.btn), st('button', { ...pal(r), padding: px(r, 12, 14, 16), position: 'fixed', bottom: px(r, 12, 16, 20), right: px(r, 12, 16, 20) })),
    (t, r) => page(t.titre, say(t, 'veut une barre fixe en bas, comme dans une appli.'), one('barre', t.l.join(', ')), jours(t), st('.barre', { ...pal(r), padding: px(r, 12, 14, 16), position: 'fixed', bottom: '0', left: '0', right: '0' }, 'la barre')),
  ],
  'html-5h': [
    (t, r) => { const l = L(t, r, 2); return page(t.titre, say(t, 'veut deux boutons de même largeur, côte à côte.'), h2(t.p), box('div', 'choix', l.map(button)), flex('.choix', 'la boîte `choix`', { gap: px(r, 8, 10, 12) }), st('button', { flex: '1', padding: px(r, 12, 14, 16) }, 'chaque bouton')) },
    (t, r) => page(t.titre, say(t, 'veut des étiquettes qui passent à la ligne.'), h1(t.titre), cells('tags', t.l), flex('.tags', 'la boîte `tags`', { gap: px(r, 6, 8, 10) }), st('.tags', { 'flex-wrap': 'wrap' }, 'la boîte `tags`'), st('b', { ...pal(r), padding: px(r, 10, 12, 16), 'border-radius': px(r, 12, 16, 20) })),
  ],
  'html-5i': [
    (t, r) => { const n = r.pick([2, 3]), [a, b, ...x] = t.l; return page(t.titre, say(t, 'veut une grille avec une grande case et une haute.'), box('div', 'grille', [one('large', a), one('haute', b), ...x.map((y) => one('case', y))]), grid('.grille', n, px(r, 8, 10, 12)), st('.large', { background: pal(r).background, 'grid-column': 'span 2' }, 'la case `large`'), st('.haute', { background: pal(r).background, 'grid-row': 'span 2' }, 'la case `haute`')) },
    (t, r) => page(t.titre, say(t, 'veut une grande photo au milieu de ses mots.'), box('div', 'mur', [img(t.img, t.alt), ...L(t, r, 3).map((x) => one('mot', x))]), grid('.mur', 3, px(r, 6, 8, 10)), st('img', { width: '100%', 'grid-column': 'span 2', 'grid-row': 'span 2' }, 'l’image')),
  ],
  'html/poser': [
    (t, r) => page(t.titre, say(t, 'veut un petit écran d’appli : une barre, une affiche avec son badge.'), one('barre', t.titre), ...pose('affiche', [img(t.img, t.alt), one('badge', r.pick(['Nouveau', 'Direct', 'Promo']))], 'badge', { ...pal(r), top: px(r, 8, 12), left: px(r, 8, 12), padding: px(r, 6, 8) }, 'le badge'), st('img', { width: '100%' }, 'l’image'), jours(t), st('.barre', { ...pal(r), padding: px(r, 10, 12), position: 'sticky', top: '0', 'z-index': '2' }, 'la barre')),
    (t, r) => page(t.titre, say(t, 'veut une page bento, avec un bouton toujours visible.'), box('div', 'bento', [one('large', t.titre), one('haute', t.l[0]), ...t.l.slice(1).map((y) => one('case', y))]), grid('.bento', 3, px(r, 8, 10)), st('.large', { background: pal(r).background, 'grid-column': 'span 2' }, 'la case `large`'), st('.haute', { background: pal(r).background, 'grid-row': 'span 2' }, 'la case `haute`'), button(t.btn), st('button', { position: 'fixed', bottom: px(r, 12, 16), right: px(r, 12, 16), padding: px(r, 12, 14) })),
  ],

  // Formulaires complets
  'html-6f': [
    (t, r) => page(t.titre, say(t, 'veut une liste de choix et une place pour écrire.'), h1(t.titre), choix('choix', r.pick(['Ton choix', 'Ta préférence', 'Que veux-tu ?']), L(t, r, 3)), zone('mot', r.pick(['Ton message', 'Remarque', 'Une question ?']))),
    (t, r) => page(t.titre, say(t, 'veut un formulaire pour les demandes.'), boiteForm(t, field('nom', 'Nom', 'text'), choix('sujet', 'Sujet', L(t, r, 2)), zone('texte', r.pick(['Demande', 'Détails', 'Message']))), st('button', { ...pal(r), padding: px(r, 10, 12, 14) })),
  ],
  'html-6g': [
    (t, r) => page(t.titre, say(t, 'veut un vote : un seul choix possible.'), h2(r.pick(['Ton préféré ?', 'Que choisis-tu ?', 'Et toi ?'])), boiteForm(t, ronds('vote', L(t, r, 3)))),
    (t, r) => page(t.titre, say(t, 'veut un formulaire qu’on ne peut pas envoyer vide.'), h1(t.titre), boiteForm(t, oblige('nom', 'Nom', 'text'), oblige('mail', 'E-mail', 'email'), ronds('jour', r.pick([['Samedi', 'Dimanche'], ['Matin', 'Soir'], ['Oui', 'Non']])))),
  ],
  'html-6h': [
    (t, r) => page(t.titre, say(t, 'veut qu’on voie où l’on est, au clavier.'), h1(t.titre), ...L(t, r, 2).map(button), st('button', { ...pal(r), padding: px(r, 12, 14, 16) }, 'chaque bouton'), etat('button', 'chaque bouton', ':focus-visible', 'au clavier', { outline: `${r.pick([3, 4, 5])}px solid ${r.pick(['orange', 'crimson', 'blue', 'purple'])}` })),
    (t, r) => page(t.titre, say(t, 'veut des cases bien visibles au clavier.'), boiteForm(t, field('nom', 'Nom', 'text'), field('mail', 'E-mail', 'email')), st('input', { padding: px(r, 10, 12), 'border-radius': px(r, 8, 10) }, 'chaque case'), etat('input', 'chaque case', ':focus-visible', 'quand on écrit dedans', { outline: `${r.pick([2, 3, 4])}px solid ${r.pick(['teal', 'indigo', 'tomato', 'green'])}` })),
  ],
  'html-6i': [
    (t, r) => page(t.titre, say(t, 'veut prévenir quand une case est mal remplie.'), h1(t.titre), boiteForm(t, oblige('mail', 'E-mail', 'email')), st('input', { padding: px(r, 10, 12, 14) }, 'la case'), etat('input', 'la case', ':user-invalid', 'mal remplie', { border: `${r.pick([2, 3])}px solid ${r.pick(['red', 'crimson', 'tomato'])}`, background: r.pick(['pink', 'ivory', 'khaki']) })),
    (t, r) => page(t.titre, say(t, 'veut un formulaire clair, avec les fautes en couleur.'), boiteForm(t, oblige('nom', 'Nom', 'text'), oblige('places', 'Nombre de places', 'number')), etat('input', 'chaque case', ':user-invalid', 'mal remplie', { background: r.pick(['pink', 'orange', 'gold', 'khaki']) }), etat('input', 'chaque case', ':focus-visible', 'au clavier', { outline: `${r.pick([2, 3, 4])}px solid ${r.pick(['blue', 'teal', 'purple'])}` })),
  ],
  'html/champs': [
    (t, r) => page(t.titre, say(t, 'veut un formulaire de réservation complet.'), h1(t.titre), boiteForm(t, oblige('nom', 'Nom', 'text'), oblige('mail', 'E-mail', 'email'), choix('choix', 'Ton choix', L(t, r, 3)), ronds('moment', r.pick([['Matin', 'Soir'], ['Samedi', 'Dimanche']])), zone('mot', 'Remarque')), etat('input', 'chaque case', ':user-invalid', 'mal remplie', { border: `2px solid ${r.pick(['red', 'crimson'])}` }), etat('button', 'le bouton', ':focus-visible', 'au clavier', { outline: `${r.pick([3, 4])}px solid ${r.pick(['orange', 'blue', 'teal'])}` })),
    (t, r) => page(t.titre, say(t, 'veut un petit sondage, dans une jolie carte.'), box('div', 'carte', [h2(t.titre), boiteForm(t, ronds('avis', ['Super', 'Bien', 'Bof']), choix('quoi', 'Le meilleur', t.l), zone('idee', 'Une idée ?'), oblige('mail', 'E-mail', 'email'))]), st('.carte', { background: 'lavender', padding: px(r, 16, 20, 24), 'border-radius': px(r, 12, 16) }, 'la carte'), etat('input', 'chaque case', ':user-invalid', 'mal remplie', { background: r.pick(['pink', 'orange']) }), etat('button', 'le bouton', ':focus-visible', 'au clavier', { outline: `3px solid ${r.pick(['navy', 'crimson', 'green'])}` })),
  ],

  // Du contenu riche
  'html-7e': [
    (t, r) => page(t.titre, say(t, 'veut sa vidéo, avec les boutons.'), h1(t.titre), video(t, r.pick([240, 260, 280, 300])), p(t.p)),
    (t, r) => page(t.titre, say(t, 'veut une vidéo sur toute la largeur.'), video(t), h2(t.titre), p(t.p2), st('video', { width: '100%', 'border-radius': px(r, 8, 12, 16, 20) }, 'la vidéo')),
  ],
  'html-7f': [
    (t, r) => page(t.titre, say(t, 'veut une photo avec sa légende.'), h1(t.titre), figure(t, t.p2), st('img', { width: r.pick(['100%', '80%', '240px']) }, 'l’image')),
    (t, r) => page(t.titre, say(t, 'veut une légende discrète et centrée.'), figure(t, t.titre), p(t.p), st('figcaption', { color: r.pick(['gray', 'brown', 'teal', 'navy']), 'text-align': 'center' }, 'la légende')),
  ],
  'html-7g': [
    (t, r) => { const a = r.pick([9, 12, 15, 19, 24, 29]); return page(t.titre, say(t, 'veut un gros prix.'), h1(t.titre), mots('prix', String(a), 'euros', `au lieu de ${a + 10}`), st('.prix', { 'font-size': r.pick(['2rem', '3rem', '4rem']), 'font-weight': '800' }, 'le prix')) },
    (t, r) => { const x = r.pick(t.l); return page(t.titre, say(t, 'veut un seul mot en couleur, puis une adresse à la ligne.'), mots('mot', x, 'chez nous', `${r.pick([3, 8, 12, 27])} rue des Lilas`), st('.mot', { color: r.pick(['crimson', 'teal', 'purple', 'navy']), 'font-weight': '700' }, 'le mot')) },
  ],
  'html-7h': [
    (t, r) => page(t.titre, say(t, 'veut un bouton avec une icône.'), h1(t.titre), icone(r.pick(ICONES), r.pick([20, 24, 28, 32]), { tag: 'button', txt: t.btn, dit: 'Un bouton `button`' }), st('button', { color: r.pick(['navy', 'crimson', 'teal', 'purple']), padding: px(r, 12, 14, 16) })),
    (t, r) => page(t.titre, say(t, 'veut une icône devant une phrase.'), icone(r.pick(ICONES), r.pick([24, 32, 40, 48]), { tag: 'p', txt: t.p, dit: 'Un texte `p`' }), st('p', { color: r.pick(['crimson', 'teal', 'green', 'indigo', 'brown']) })),
  ],
  'html-7i': [
    (t, r) => page(t.titre, say(t, 'veut un petit tableau d’une ligne.'), h1(t.titre), cases(prixDe(r, L(t, r, 2)).flat()), st('td', { border: `${r.pick([1, 2])}px solid ${r.pick(['gray', 'navy', 'teal'])}`, padding: px(r, 8, 10, 12) }, 'chaque case')),
    (t, r) => page(t.titre, say(t, 'veut ses mots rangés dans des cases colorées.'), p(t.p), cases(L(t, r, r.pick([3, 4]))), st('td', { ...pal(r), padding: px(r, 10, 12, 16) }, 'chaque case')),
  ],
  'html-7j': [
    (t, r) => page(t.titre, say(t, 'veut ses prix dans un tableau.'), h1(t.titre), tableau([r.pick(['Nom', 'Choix', 'Article']), 'Prix'], prixDe(r, L(t, r, r.pick([2, 3])))), st('td', { padding: px(r, 8, 10, 12) }, 'chaque case')),
    (t, r) => page(t.titre, say(t, 'veut ses horaires dans un tableau.'), tableau(['Quoi', 'Quand'], L(t, r, 2).map((x) => [x, `${r.pick([8, 9, 10, 14, 16, 18])} h`])), st('th', { ...pal(r), padding: px(r, 8, 10, 12) }, 'chaque titre de colonne'), st('td', { border: '1px solid gray' }, 'chaque case')),
  ],
  'html-7k': [
    (t, r) => page(t.titre, say(t, 'veut des questions qui se déplient.'), h1(t.titre), tiroir('C’est quand ?', t.p), tiroir(r.pick(['Autre chose ?', 'Le détail', 'Bon à savoir']), t.p2)),
    (t, r) => page(t.titre, say(t, 'cache ses détails dans un tiroir coloré.'), h2(t.titre), tiroir(r.pick(['En savoir plus', 'Voir la suite', 'Lire']), t.p), st('summary', { ...pal(r), padding: px(r, 10, 12, 14), 'border-radius': px(r, 8, 10, 12) }, 'l’étiquette')),
  ],
  'html/contenu': [
    (t, r) => page(t.titre, say(t, 'veut la page complète de son film.'), h1(t.titre), video(t), figure(t, t.p2), tableau(['Choix', 'Prix'], prixDe(r, L(t, r, 2))), tiroir('Questions', t.p), st('video', { width: '100%' }, 'la vidéo'), st('td', { padding: px(r, 8, 10), border: '1px solid gray' }, 'chaque case')),
    (t, r) => page(t.titre, say(t, 'veut une page de tarifs.'), h1(t.titre), mots('prix', String(r.pick([9, 12, 15, 19])), 'euros', 'par mois'), icone(r.pick(ICONES), 24, { tag: 'button', txt: t.btn, dit: 'Un bouton `button`' }), tableau(['Choix', 'Prix'], prixDe(r, L(t, r, 2))), tiroir('Bon à savoir', t.p2), st('.prix', { 'font-size': '3rem' }, 'le prix'), st('button', { color: r.pick(['navy', 'teal', 'crimson']) })),
  ],

  // Les finitions
  'html-11e': [
    (t, r) => { const x = r.pick(['→ ', '• ', 'Nouveau : ', '✓ ']); return page(t.titre, say(t, 'veut un signe devant chaque ligne, posé par le style.'), h1(t.titre), ul(t.l), avant('li', 'chaque ligne de la liste', 'before', x), rule('li::before', { color: 'crimson' }, [G('Ce signe est rouge vif (`crimson`)', (c) => c.every('li', (e) => pseudo(c, e, 'before', 'color') === c.color('crimson')))], ['Le signe a ses réglages : `color`, dans la même règle.'])) },
    (t, r) => page(t.titre, say(t, 'veut « € » après chaque prix, sans l’écrire dans la page.'), plein([r.pick([5, 6, 7]), r.pick([12, 14]), r.pick([20, 25])].map(String), 'prix'), avant('.prix', 'chaque prix', 'after', ' €'), st('.prix', { ...pal(r), padding: px(r, 8, 10, 12) }, 'chaque prix')),
  ],
  'html-11f': [
    (t, r) => page(t.titre, say(t, 'veut une ligne sur deux en couleur, et la première en gras.'), ul([...t.l, r.pick(['Surprise', 'Autre chose'])]), st('li', { padding: px(r, 6, 8, 10) }), place('li', 2, 0, r.pick(CLAIR)), premier('li')),
    (t, r) => page(t.titre, say(t, 'veut un tableau facile à lire.'), tableau(['Choix', 'Prix'], prixDe(r, t.l)), st('td', { padding: px(r, 8, 10, 12) }, 'chaque case'), place('tr', 2, 0, r.pick(CLAIR), 'une ligne du tableau sur deux'), premier('td', 'la première case de chaque ligne')),
  ],
  'html-11g': [
    (t, r) => page(t.titre, say(t, 'veut un bouton qui ouvre une petite fenêtre.'), h1(t.titre), bulle(r.pick(['infos', 'aide', 'detail', 'suite']), t.btn, t.p2)),
    (t, r) => { const [a, b] = L(t, r, 2); return page(t.titre, say(t, 'veut deux boutons, avec chacun sa fenêtre.'), bulle('une', a, t.p), bulle('deux', b, t.p2), st('button', { ...pal(r), padding: px(r, 10, 12, 14) }, 'chaque bouton')) },
    (t, r) => { const n = r.pick(['aide', 'infos', 'menu']); return page(t.titre, say(t, 'veut une fenêtre à ses couleurs.'), h2(t.titre), bulle(n, t.btn, t.p), st('#' + n, { ...pal(r), padding: px(r, 16, 20, 24), 'border-radius': px(r, 12, 16, 20) }, 'la fenêtre')) },
  ],
  'html/finitions': [
    (t, r) => page(t.titre, say(t, 'veut une liste soignée, et l’aide dans une fenêtre.'), h1(t.titre), ul(t.l), bulle('aide', t.btn, t.p2), avant('li', 'chaque ligne de la liste', 'before', r.pick(['→ ', '✓ ', '• '])), place('li', 2, 0, r.pick(CLAIR)), premier('li'), st('#aide', { ...pal(r), padding: px(r, 16, 20) }, 'la fenêtre')),
    (t, r) => page(t.titre, say(t, 'veut un tableau de prix bien fini.'), h1(t.titre), tableau(['Choix', 'Prix'], t.l.map((x) => [x, String(r.pick([5, 8, 9, 12, 15, 20]))])), place('tr', 2, 0, r.pick(CLAIR), 'une ligne du tableau sur deux'), avant('h1', 'le titre', 'after', r.pick([' !', ' ✓', ' →'])), bulle('infos', t.btn, t.p)),
  ],

  // Couleurs d'aujourd'hui
  'html-11h': [
    (t, r) => page(t.titre, say(t, 'veut un bouton d’une couleur fabriquée par toi, plus foncé sous la souris.'), h1(t.titre), button(t.btn), st('button', { color: 'white', padding: px(r, 14, 16, 18) }), teinte('button', 'le bouton', r), melange('button', 'le bouton', r.pick(['tomato', 'teal', 'crimson', 'purple']), r.pick([60, 70, 80]), 'black', 'hover')),
    (t, r) => page(t.titre, say(t, 'veut une carte très douce.'), carte(h2(t.titre), p(t.p)), melange('.carte', 'la carte', r.pick(['teal', 'crimson', 'purple', 'orange', 'navy']), r.pick([10, 15, 20, 25]), 'white'), st('.carte', { padding: px(r, 16, 20, 24), 'border-radius': px(r, 12, 16) }, 'la carte'), teinte('h2', 'le petit titre', r, 'color')),
  ],
  'html-11i': [
    (t, r) => page(t.titre, say(t, 'veut une page claire le jour, et sombre la nuit.'), h1(t.titre), p(t.p), nuit([['body', 'toute la page', 'background', r.pick(['white', 'ivory', 'beige', 'lavender']), r.pick(['black', 'midnightblue', 'maroon'])], ['h1', 'le titre', 'color', r.pick(['navy', 'teal', 'crimson']), r.pick(['gold', 'skyblue', 'pink'])]])),
    (t, r) => page(t.titre, say(t, 'veut une carte qui change la nuit.'), carte(h2(t.titre), p(t.p2)), st('.carte', { padding: px(r, 16, 20, 24), 'border-radius': px(r, 12, 16, 20) }, 'la carte'), nuit([['.carte', 'la carte', 'background', r.pick(['lightblue', 'khaki', 'pink', 'lavender']), r.pick(SOMBRE)]])),
  ],
  'html-11j': [
    (t, r) => page(t.titre, say(t, 'veut une vitre floue posée sur sa photo.'), box('div', 'fond', [one('verre', t.titre)]), fond('.fond', 'le fond', t.img), st('.fond', { padding: px(r, 30, 40, 50) }, 'le fond'), st('.verre', { padding: px(r, 16, 20, 24), 'border-radius': px(r, 16, 20, 24), 'backdrop-filter': `blur(${r.pick([8, 10, 12, 14, 16])}px)` }, 'la vitre'), melange('.verre', 'la vitre', r.pick(['white', 'black']), r.pick([20, 30, 40]), 'transparent')),
    (t, r) => page(t.titre, say(t, 'veut un menu en verre, sur un dégradé.'), box('div', 'ciel', [box('div', 'verre', [h2(t.titre), p(t.p)])]), degrade('.ciel', 'le ciel', r.pick(['deeppink', 'orange', 'gold']), r.pick(['indigo', 'navy', 'purple'])), st('.ciel', { padding: px(r, 30, 40, 50) }, 'le ciel'), melange('.verre', 'la vitre', 'white', r.pick([30, 40, 50]), 'transparent'), st('.verre', { 'backdrop-filter': `blur(${r.pick([10, 12, 16, 20])}px)`, border: '1px solid white', padding: px(r, 16, 20) }, 'la vitre')),
  ],
  'html/couleurs': [
    (t, r) => page(t.titre, say(t, 'veut un écran moderne, de jour comme de nuit.'), h1(t.titre), box('div', 'fond', [one('verre', t.p)]), button(t.btn), nuit([['body', 'toute la page', 'background', r.pick(['white', 'ivory', 'lavender']), r.pick(['black', 'midnightblue'])], ['h1', 'le titre', 'color', r.pick(['navy', 'teal', 'crimson']), r.pick(['gold', 'skyblue', 'pink'])]]), fond('.fond', 'le fond', t.img), st('.fond', { padding: px(r, 30, 40) }, 'le fond'), melange('.verre', 'la vitre', 'white', r.pick([40, 50, 60]), 'transparent'), st('.verre', { 'backdrop-filter': `blur(${r.pick([10, 12, 16])}px)`, padding: px(r, 16, 20) }, 'la vitre'), st('button', { color: 'white' }), teinte('button', 'le bouton', r)),
    (t, r) => { const k = r.pick(['tomato', 'teal', 'purple', 'crimson']); return page(t.titre, say(t, 'veut toute sa page dans une seule famille de couleurs.'), carte(h2(t.titre), p(t.p), button(t.btn)), melange('body', 'toute la page', k, 10, 'white'), melange('.carte', 'la carte', k, r.pick([20, 25, 30]), 'white'), st('.carte', { padding: px(r, 16, 20, 24), 'border-radius': px(r, 16, 20) }, 'la carte'), st('button', { background: k, color: 'white', padding: px(r, 12, 14) }), melange('button', 'le bouton', k, r.pick([60, 70, 80]), 'black', 'hover'), nuit([['h2', 'le petit titre', 'color', 'black', 'gold']])) },
  ],

  // Travailler comme un pro
  'html-11k': [
    (t, r) => page(t.titre, say(t, 'veut une page qui part sur de bonnes bases.'), base(), h1(t.titre), one('bloc', t.p), st('.bloc', { ...pal(r), width: '100%', padding: px(r, 20, 24, 30), border: `${r.pick([2, 4, 6])}px solid ${r.pick(['gray', 'gold', 'teal'])}` }, 'le bloc')),
    (t, r) => page(t.titre, say(t, 'veut deux cases larges qui ne débordent pas.'), base(), h2(t.titre), ask2(r.pick(['Ton nom', 'Ton prénom'])), ask2(r.pick(['Ta ville', 'Ton jour', 'Ta question'])), st('input', { width: '100%', padding: px(r, 12, 16, 20), 'margin-bottom': px(r, 8, 12, 16) }, 'chaque case')),
  ],
  'html-11l': [
    (t, r) => { const i = r.pick(ICONES.slice(0, 3)), nom = { lecture: 'Lire', arrêt: 'Arrêter', plus: 'Ajouter' }[i[0]]; return page(t.titre, say(t, 'veut un bouton sans texte, que tout le monde comprend.'), h1(t.titre), icone(i, r.pick([20, 24, 28, 32]), { tag: 'button', att: ` aria-label="${nom}"`, dit: 'Un bouton `button` sans texte', goals: [G(`Il s’appelle « ${nom} » pour ceux qui écoutent la page`, (c) => c.every('button', (b) => flat(b.getAttribute('aria-label')) === flat(nom)))], steps: ['Donne-lui un nom à écouter : `aria-label="…"`.'] }), st('button', { padding: px(r, 12, 14, 16) }), lisible('h1', 'le titre', r)) },
    (t, r) => page(t.titre, say(t, 'veut un texte lisible, même en plein soleil.'), carte(h2(t.titre), p(t.p)), st('.carte', { padding: px(r, 16, 20, 24) }, 'la carte'), lisible('.carte', 'la carte', r)),
  ],
  'html-11m': [
    (t) => doc(t, 'met enfin son site en ligne. Écris son fichier index.html.', [TETE.charset, TETE.ecran, onglet(t.titre)], [h1(t.titre), p(t.p), img(t.img, t.alt)]),
    (t, r) => doc(t, 'veut son index.html, avec de bonnes bases.', [TETE.charset, TETE.ecran, onglet(t.titre)], [h1(t.titre), ul(L(t, r, 3)), base(), st('body', { ...pal(r), padding: px(r, 16, 20, 24) })]),
  ],
  'html/pro': [
    (t, r) => { const i = ICONES[0]; return doc(t, 'veut un vrai site, propre et lisible par tous.', [TETE.charset, TETE.ecran, onglet(t.titre)], [h1(t.titre), carte(p(t.p)), icone(i, 24, { tag: 'button', att: ' aria-label="Lire"', dit: 'Un bouton `button` sans texte', goals: [G('Il s’appelle « Lire » pour ceux qui écoutent la page', (c) => c.every('button', (b) => flat(b.getAttribute('aria-label')) === 'lire'))], steps: ['Donne-lui un nom à écouter : `aria-label="…"`.'] }), base(), st('.carte', { width: '100%', padding: px(r, 16, 20, 24) }, 'la carte'), lisible('.carte', 'la carte', r)]) },
    (t, r) => doc(t, 'veut sa page de contact, prête à être mise en ligne.', [TETE.charset, TETE.ecran, onglet('Contact')], [h1(t.titre), ask2('Ton nom'), ask2('Ton message'), button(t.btn), base(), st('input', { width: '100%', padding: px(r, 12, 14, 16) }, 'chaque case'), lisible('button', 'le bouton', r)]),
  ],

  // Les dernières nouveautés
  'html-11n': [
    monte,
    (t, r) => page(t.titre, say(t, 'veut un bouton qui s’enfonce, puis rebondit.'), h1(t.titre), button(t.btn), st('button', { ...pal(r), padding: px(r, 14, 16, 18) }), elan('button', 'le bouton', r), glisse('button', 'le bouton', ':active', 'pendant l’appui', 0, r.pick([2, 3, 4, 5]))),
  ],
  'html-11o': [
    (t, r) => { const plan = r.pick([['haut haut', 'menu texte'], ['haut haut', 'texte menu'], ['menu haut', 'menu texte']]); return page(t.titre, say(t, 'dessine le plan de sa page.'), box('div', 'page', [zoneP('header', t.titre), zoneP('nav', t.l.join(', ')), zoneP('main', t.p)]), planDe('.page', plan, r), ...[['header', 'haut'], ['nav', 'menu'], ['main', 'texte']].map(([s, a]) => st(s, { background: pal(r).background, 'grid-area': a }))) },
    (t, r) => page(t.titre, say(t, 'veut sa photo d’un côté, et son texte de l’autre.'), box('div', 'fiche', [img(t.img, t.alt), h2(t.titre), p(t.p)]), planDe('.fiche', r.pick([['photo titre', 'photo texte'], ['titre photo', 'texte photo'], ['titre titre', 'photo texte']]), r), st('img', { width: '100%', 'grid-area': 'photo' }, 'l’image'), st('h2', { 'grid-area': 'titre' }), st('p', { 'grid-area': 'texte' })),
  ],
  'html-11p': [
    (t, r) => page(t.titre, say(t, 'veut un défilé qui s’arrête net sur chaque carte.'), h1(t.titre), defile(t, r), st('.vue', { ...pal(r), 'min-width': r.pick(['70%', '80%', '90%']), height: px(r, 100, 120, 140), 'scroll-snap-align': r.pick(['start', 'center']) }, 'chaque vue')),
  ],
  'html-11q': [
    (t, r) => page(t.titre, say(t, 'veut que sa carte apparaisse quand on défile.'), h1(t.titre), jours(t), carte(h2(t.p2)), st('.carte', { ...pal(r), padding: px(r, 30, 40, 50) }, 'la carte'), ...liee(r, '.carte', 'la carte')),
    (t, r) => page(t.titre, say(t, 'veut une photo qui se montre en défilant.'), jours(t), img(t.img, t.alt), st('img', { width: '100%', 'border-radius': px(r, 12, 16, 20) }, 'l’image'), ...liee(r, 'img', 'l’image')),
  ],
  'html-11r': [
    (t, r) => { const n = r.pick(['menu', 'infos', 'aide']); return page(t.titre, say(t, 'veut une fenêtre qui apparaît en douceur.'), h1(t.titre), bulle(n, t.btn, t.p), st('#' + n, { padding: px(r, 20, 24, 30), 'border-radius': px(r, 12, 16) }, 'la fenêtre'), ouvre('#' + n, r, 'opacity', '0', '1')) },
    (t, r) => { const n = r.pick(['choix', 'suite', 'detail']); return page(t.titre, say(t, 'veut une fenêtre qui monte en s’ouvrant.'), h2(t.p), bulle(n, t.btn, t.l.join(', ')), st('#' + n, { ...pal(r), padding: px(r, 20, 24, 30) }, 'la fenêtre'), ouvre('#' + n, r, 'transform', `translate(0, ${r.pick([20, 30, 40, 50])}px)`, 'translate(0, 0)')) },
  ],
  'html-11s': [
    (t, r) => { const n = r.pick(['bulle', 'aide', 'infos']); return page(t.titre, say(t, 'veut une bulle d’aide collée à son bouton.'), h1(t.titre), bulle(n, t.btn, t.p2), st('#' + n, { padding: px(r, 10, 12, 16), 'border-radius': px(r, 8, 12, 16) }, 'la bulle'), collee('#' + n, r.pick(['bottom', 'top', 'right']))) },
    (t, r) => { const n = r.pick(['menu', 'liste', 'choix']); return page(t.titre, say(t, 'veut un petit menu accroché à son bouton.'), bulle(n, r.pick(['Menu', 'Choisir', 'Voir']), t.l.join(', ')), h2(t.p), st('#' + n, { ...pal(r), padding: px(r, 12, 16, 20) }, 'le menu'), collee('#' + n, r.pick(['bottom', 'right']), 'le menu')) },
  ],
  'html-11t': [
    (t, r) => page(t.titre, say(t, 'veut que sa photo voyage d’une page à l’autre.'), h1(t.titre), img(t.img, t.alt), voyage(), st('img', { width: px(r, 120, 160, 200, 240), 'view-transition-name': r.pick(['photo', 'affiche', 'image']) }, 'l’image')),
    (t, r) => page(t.titre, say(t, 'veut que son titre glisse vers la page suivante.'), h1(t.titre), p(t.p), voyage(), st('h1', { color: r.pick(['navy', 'teal', 'crimson', 'purple']), 'view-transition-name': r.pick(['titre', 'grand', 'nom']) })),
  ],
  'html/nouveautes': [
    (t, r) => { const n = 'infos'; return page(t.titre, say(t, 'veut une page toute neuve : un défilé, et une fenêtre douce.'), h1(t.titre), defile(t, r), bulle(n, t.btn, t.p), st('.vue', { ...pal(r), 'min-width': r.pick(['70%', '80%']), height: px(r, 100, 120), 'scroll-snap-align': r.pick(['start', 'center']) }, 'chaque vue'), elan('button', 'le bouton', r), glisse('button', 'le bouton', ':hover', 'quand la souris est dessus', 0, r.pick([-4, -6, -8])), st('#' + n, { padding: px(r, 20, 24) }, 'la fenêtre'), ouvre('#' + n, r, 'opacity', '0', '1')) },
    (t, r) => page(t.titre, say(t, 'veut une fiche au plan précis, et des photos qui voyagent.'), box('div', 'fiche', [img(t.img, t.alt), h2(t.titre), p(t.p)]), planDe('.fiche', r.pick([['photo titre', 'photo texte'], ['titre titre', 'photo texte']]), r), st('h2', { 'grid-area': 'titre' }), st('p', { 'grid-area': 'texte' }), voyage(), st('img', { width: '100%', 'grid-area': 'photo', 'view-transition-name': 'photo' }, 'l’image'), jours(t), carte(h2(t.p2)), st('.carte', { ...pal(r), padding: px(r, 30, 40) }, 'la carte'), ...liee(r, '.carte', 'la carte')),
  ],
}

function avant(sel, who, quoi, x) { return rule(`${sel}::${quoi}`, { content: `"${x}"` }, [G(`${cap(who)} : le style ajoute « ${x.trim()} » ${quoi === 'before' ? 'devant' : 'après'}`, (c) => c.every(sel, (e) => pseudo(c, e, quoi, 'content').replace(/^"|"$/g, '').trim() === x.trim()))], [`Écris \`${sel}::${quoi} { }\`, avec \`content: "…"\` dedans.`]) }
function place(sel, n, k, col, who = 'une ligne sur deux') { return rule(`${sel}:nth-child(${n}n)`, { background: col }, [G(`${cap(who)} : fond ${COL[col]} (\`${col}\`), en commençant par la deuxième`, (c) => { const l = c.all(sel).filter((e) => e.parentElement === c.q(sel).parentElement); return l.length > 2 && l.every((e, i) => (c.cs(e, 'background-color') === c.color(col)) === (i % n === n - 1)) })], [`\`${sel}:nth-child(2n)\` vise la deuxième, la quatrième, et ainsi de suite.`]) }
function premier(sel, who = 'la première ligne') { return rule(`${sel}:first-child`, { 'font-weight': '700' }, [G(`${cap(who)} : épaisseur des lettres à 700, et pas les autres`, (c) => c.all(sel).length > 1 && c.all(sel).every((e) => (c.cs(e, 'font-weight') === '700') === (e === e.parentElement.firstElementChild)))], [`\`${sel}:first-child\` vise celui qui arrive en premier.`]) }
function teinte(sel, who, r, k = 'background') { const v = `oklch(${r.pick([35, 40, 45, 50])}% ${r.pick(['0.1', '0.12', '0.15'])} ${r.pick([20, 60, 145, 200, 260, 300, 340])})`; return rule(sel, { [k]: v }, [G(`${cap(who)} : ${k === 'color' ? 'texte' : 'fond'} \`${v}\``, (c) => pareil(c, sel, k, v, k === 'color' ? k : 'background-color') && /oklch\(/.test(c.css))], ['`oklch(clarté force teinte)` : trois réglages séparés par des espaces.']) }
function melange(sel, who, a, n, b, marque) { const v = `color-mix(in oklch, ${a} ${n}%, ${b})`; return rule(sel + (marque ? ':' + marque : ''), { background: v }, [G(`${cap(who)}${marque ? ', quand la souris est dessus' : ''} : fond \`${a}\` à ${n} %, mélangé avec \`${b}\``, (c) => (marque ? lue(c, sel, ':' + marque, 'background', v) : pareil(c, sel, 'background', v, 'background-color')) && /color-mix\(/.test(c.css))], [`Le mélange : \`color-mix(in oklch, ${a} ${n}%, ${b})\`.`]) }
function nuit(l) { return { css: [[':root', { 'color-scheme': 'light dark' }], ...l.map(([sel, , k, a, b]) => [sel, { [k]: `light-dark(${a}, ${b})` }])], goals: [G('La page accepte le jour et la nuit (`light dark`)', (c) => /light/.test(c.cs(c.d.documentElement, 'color-scheme')) && /dark/.test(c.cs(c.d.documentElement, 'color-scheme'))), ...l.map(([sel, who, k, a, b]) => G(`${cap(who)} : ${k === 'color' ? 'texte' : 'fond'} \`${a}\` le jour, \`${b}\` la nuit`, (c) => { const s = c.d.documentElement.style, lu = k === 'color' ? k : 'background-color', vu = (m) => { s.colorScheme = m; return c.every(sel, (e) => c.cs(e, lu) === c.color(m === 'dark' ? b : a)) }; try { return vu('light') && vu('dark') } finally { s.colorScheme = '' } }))], steps: ['Dans `:root { }`, écris `color-scheme: light dark`.', '`light-dark(jour, nuit)` donne les deux couleurs.'] } }
function base() { return rule('*', { 'box-sizing': 'border-box', margin: '0' }, [G('Partout : la largeur compte aussi le bord et le vide du dedans (`border-box`)', (c) => c.is('body *:not(style):not(script)', 'box-sizing', 'border-box')), G('Partout : aucun espace à l’extérieur au départ', (c) => c.rules.some((r) => /(^|,)\s*\*\s*(,|$)/.test(r.sel) && parseFloat(r.style.marginTop) === 0 && parseFloat(r.style.marginLeft) === 0))], ['Commence par la règle `* { }`, qui vise tout : `box-sizing`, puis `margin: 0`.']) }
function ask2(x) { return { html: `<input type="text" placeholder="${x}">`, goals: [G(`Une case \`input\`, avec l’exemple « ${x} » en gris`, (c) => c.all('input').some((i) => flat(i.placeholder) === flat(x)))], steps: ['`placeholder="…"` écrit l’exemple en gris.'] } }
// Le contraste entre le texte et le fond, comme les outils des pros : 4,5 au moins.
function contraste(c, e) { const lum = (x) => { const [r, g, b] = x.match(/[\d.]+/g).slice(0, 3).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }); return 0.2126 * r + 0.7152 * g + 0.0722 * b }, toile = c.d.createElement('canvas').getContext('2d', { willReadFrequently: true }), rgb = (x) => { toile.clearRect(0, 0, 1, 1); toile.fillStyle = x; toile.fillRect(0, 0, 1, 1); return `rgb(${[...toile.getImageData(0, 0, 1, 1).data].slice(0, 3).join(',')})` }, a = lum(rgb(c.cs(e, 'color'))), b = lum(rgb(c.cs(e, 'background-color'))); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) }
function lisible(sel, who, r) { const f = r.pick(['navy', 'teal', 'khaki', 'gold', 'maroon', 'lavender', 'indigo', 'pink']), clair = ['khaki', 'gold', 'lavender', 'pink'].includes(f); return rule(sel, { background: f, color: clair ? 'black' : 'white' }, [G(`${cap(who)} : fond ${COL[f] || f} (\`${f}\`)`, (c) => c.is(sel, 'background-color', c.color(f))), G(`${cap(who)} : une couleur de texte choisie par toi, facile à lire sur ce fond`, (c) => c.every(sel, (e) => contraste(c, e) >= 4.5) && c.rules.some((x) => x.style.color))], ['Sur un fond foncé, prends un texte très clair. Sur un fond clair, un texte très foncé.']) }
function elan(sel, who, r) { const s = r.pick(['0.3', '0.4', '0.5']), v = `cubic-bezier(${r.pick(['0.2, 1.5', '0.3, 1.8', '0.2, 1.7', '0.4, 1.6'])}, 0.5, 1)`; return rule(sel, { transition: `${s}s ${v}` }, [G(`${cap(who)} : le changement dure ${s} seconde, avec l’élan \`${v}\``, (c) => c.every(sel, (e) => Math.abs(parseFloat(c.cs(e, 'transition-duration')) - s) < 0.001) && c.is(sel, 'transition-timing-function', v))], [`Sur \`${sel}\`, au repos : \`transition\` prend la durée, puis l’élan.`]) }
function glisse(sel, who, marque, quand, x, y) { const v = `translate(${x}, ${y}px)`; return rule(sel + marque, { transform: v }, [G(`${cap(who)}, ${quand} : ${y < 0 ? 'monte' : 'descend'} de ${Math.abs(y)}px`, (c) => lue(c, sel, marque, 'transform', v))], [`Dans \`${sel}${marque} { }\`, \`transform: translate(droite, bas)\`. Un nombre négatif monte.`]) }
function monte(t, r) { return page(t.titre, say(t, 'veut une carte qui se soulève avec élan.'), carte(h2(t.titre), p(t.p)), st('.carte', { ...pal(r), padding: px(r, 20, 24, 28), margin: px(r, 20, 24, 30) }, 'la carte'), elan('.carte', 'la carte', r), glisse('.carte', 'la carte', ':hover', 'quand la souris est dessus', 0, r.pick([-6, -8, -10, -12]))) }
function zoneP(tag, x) { return { html: `<${tag}>${x}</${tag}>`, goals: [G(`Un \`${tag}\` : « ${x} »`, (c) => c.has(tag, x))], steps: [`Écris le texte dans \`<${tag}>\`.`] } }
function planDe(sel, l, r) { const v = l.map((x) => `"${x}"`).join(' '); return rule(sel, { display: 'grid', gap: px(r, 8, 10, 12), 'grid-template-areas': v }, [G(`La boîte \`${sel}\` : un quadrillage, dont le plan est ${l.map((x) => `\`${x}\``).join(', puis en dessous ')}`, (c) => c.is(sel, 'display', 'grid') && c.is(sel, 'grid-template-areas', v))], [`Dans \`${sel} { }\` : \`display: grid\`, \`gap\`, puis \`grid-template-areas\` avec une paire de guillemets par ligne.`]) }
function defile(t, r) { const b = cells('defile', [t.titre, ...t.l], 'div'); return { html: b.html.replace(/<div>/g, '<div class="vue">'), css: [['.defile', { display: 'flex', gap: px(r, 10, 12, 16), overflow: 'auto', 'scroll-snap-type': 'x mandatory' }]], goals: [G(`Une boîte \`div\` de classe \`defile\`, avec 5 boîtes de classe \`vue\` : ${[t.titre, ...t.l].join(', ')}`, (c) => [t.titre, ...t.l].every((x) => c.has('.defile > .vue', x)) && c.all('.defile > .vue').length === 5), G('Le défilé : une ligne qui défile', (c) => c.is('.defile', 'display', 'flex') && c.every('.defile', (e) => /auto|scroll/.test(c.cs(e, 'overflow-x')))), G('Le défilé s’arrête net (`x mandatory`)', (c) => c.is('.defile', 'scroll-snap-type', 'x mandatory'))], steps: ['Dans `.defile { }` : `display: flex`, `overflow: auto`, puis `scroll-snap-type: x mandatory`.', 'Les vues ont une largeur minimum, avec `min-width`, et `scroll-snap-align`.'] } }
function liee(r, sel, who) { const n = r.pick(['entrer', 'montre', 'arrive']), a = r.pick(['0', '0.1', '0.2']); return [story(n, a, 1), play(sel, who, n, 1), rule(sel, { 'animation-timeline': 'view()' }, [G(`${cap(who)} : l’animation suit le défilement`, (c) => c.every(sel, (e) => /^view/.test(c.cs(e, 'animation-timeline'))))], ['Après `animation`, écris `animation-timeline: view()`. Dans l’autre sens, ça ne marche pas.'])] }
function ouvre(sel, r, k, a, b) { const s = r.pick(['0.3', '0.4', '0.5']), dit = (v) => (k === 'opacity' ? (v === '0' ? 'invisible (`opacity: 0`)' : 'bien visible (`opacity: 1`)') : `\`transform: ${v}\``); return { css: [[sel, { transition: `${s}s` }], [`${sel}:popover-open`, { [k]: b }], [`${sel}:popover-open`, { [k]: a }, '@starting-style']], goals: [
  G(`La fenêtre met ${s} seconde à changer`, (c) => c.every(sel, (e) => Math.abs(parseFloat(c.cs(e, 'transition-duration')) - s) < 0.001)), G(`La fenêtre ouverte : ${dit(b)}`, (c) => lue(c, sel, ':popover-open', k, b)), G(`Au tout début de l’ouverture : ${dit(a)}`, (c) => lue(c, sel, ':popover-open', k, a, /starting-style/))], steps: [`Sur \`${sel}\`, une \`transition\`.`, `Puis \`${sel}:popover-open { }\` pour la fenêtre ouverte.`, `Enfin \`@starting-style { }\`, avec dedans la même règle et la valeur du départ.`] } }
function collee(sel, ou, who = 'la bulle') { return rule(sel, { margin: '0', 'position-area': ou }, [G(`${cap(who)} : ${{ bottom: 'sous', top: 'au-dessus de', right: 'à droite de' }[ou]} son bouton (\`${ou}\`)`, (c) => pareil(c, sel, 'position-area', ou)), G(`${cap(who)} : aucun espace à l’extérieur`, (c) => c.is(sel, 'margin-top', '0px') && c.is(sel, 'margin-left', '0px'))], [`Sur \`${sel}\` : \`margin: 0\`, puis \`position-area\` avec le côté.`]) }
function voyage() { return rule('@view-transition', { navigation: 'auto' }, [G('Le passage en douceur entre les pages est activé', (c) => /@view-transition\s*\{[^}]*navigation:\s*auto/.test(c.css))], ['Écris `@view-transition { }`, avec `navigation: auto` dedans.']) }
