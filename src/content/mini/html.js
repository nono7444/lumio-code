// Mini-projets HTML et CSS. Chaque projet travaille les deux nouveautés de sa leçon, et ne se sert que de mots déjà vus :
// `node outils-test/minis.mjs` le contrôle.
// Chaque recette reçoit un client (t) et des tirages (r), et rend une commande complète.
// Une pièce = { html, css, goals, steps }. `page` les assemble, avec la solution.
import { palettes } from './themes.js'
import { flat } from '../../run/page.js'

const G = (say, ok) => ({ say, ok })
const cap = (s) => s[0].toUpperCase() + s.slice(1)
const own = (e) => flat(e.textContent)
const COL = { ...Object.fromEntries(palettes.flatMap(([a, b, c, d]) => [[a, b], [c, d]])), red: 'rouge', blue: 'bleu', green: 'vert', gray: 'gris', brown: 'marron', deeppink: 'rose vif', lightgreen: 'vert clair', lightblue: 'bleu clair', lightgray: 'gris clair' }
// Chaque réglage : la demande, l'indice, et ce qu'on regarde dans la page.
const P = {
  color: [(v) => `texte ${COL[v]} (\`${v}\`)`, '`color` règle la couleur du texte.', (c, s, v) => c.is(s, 'color', c.color(v))],
  background: [(v) => `fond ${COL[v]} (\`${v}\`)`, '`background` règle la couleur du fond.', (c, s, v) => c.is(s, 'background-color', c.color(v))],
  padding: [(v) => `${v} d’espace à l’intérieur`, '`padding` met de l’espace à l’intérieur.', (c, s, v) => ['top', 'left', 'bottom', 'right'].every((x) => c.is(s, 'padding-' + x, v))],
  margin: [(v) => `${v} d’espace à l’extérieur`, '`margin` met de l’espace à l’extérieur.', (c, s, v) => c.is(s, 'margin-top', v) && c.is(s, 'margin-left', v)],
  'border-radius': [(v) => `coins arrondis de ${v}`, '`border-radius` arrondit les coins.', (c, s, v) => c.is(s, 'border-top-left-radius', v)],
  'font-size': [(v) => `texte de ${v} de haut`, '`font-size` règle la taille du texte.', (c, s, v) => c.is(s, 'font-size', v)],
  border: [(v) => { const [w, , k] = v.split(' '); return `un trait de ${w} tout autour, ${COL[k]} (\`${k}\`)` }, '`border` trace un trait : son épaisseur, puis `solid`, puis sa couleur.', (c, s, v) => { const [w, , k] = v.split(' '); return c.is(s, 'border-top-width', w) && c.is(s, 'border-left-width', w) && c.is(s, 'border-top-style', 'solid') && c.is(s, 'border-top-color', c.color(k)) }],
  'min-height': [(v) => `au moins ${v} de haut, soit ${parseInt(v)} % de l’écran`, '`min-height` fixe la plus petite hauteur. `vh` est une part de la hauteur de l’écran.', (c, s, v) => c.every(s, (e) => Math.abs(parseFloat(c.cs(e, 'min-height')) - c.d.defaultView.innerHeight * parseInt(v) / 100) < 1.5)],
  opacity: [(v) => `transparence à ${v}`, '`opacity` va de 0, invisible, à 1, bien visible.', (c, s, v) => c.every(s, (e) => Math.abs(c.cs(e, 'opacity') - v) < 0.005)],
  transform: [(v) => (v[0] === 'r' ? `tourne de ${v.match(/-?\d+/)[0]} degrés` : `taille multipliée par ${v.match(/[\d.]+/)[0]}`), '`transform` change la forme : `scale( )` pour la taille, `rotate( )` pour tourner, en `deg`.', (c, s, v) => c.every(s, (e) => c.sameShape(c.cs(e, 'transform'), v))],
  gap: [(v) => `${v} entre les éléments`, '`gap` met de l’espace entre les enfants.', (c, s, v) => c.is(s, 'column-gap', v) && c.is(s, 'row-gap', v)],
}
// Même résultat : on pose la valeur demandée sur un élément voisin, et on compare ce que le navigateur en fait.
export const pareil = (c, s, k, v, lu = k) => c.every(s, (e) => { const i = c.d.createElement('i'); e.parentElement.append(i); i.style.setProperty(k, v); const veut = c.cs(i, lu); i.remove(); return c.cs(e, lu) === veut })
const lettres = (x) => x.toLowerCase().replace(/["'\s]/g, '')
const calc = (k, say, hint) => ({ [k]: [say, hint, (c, s, v) => c.is(s, k, v)] })
Object.assign(P, {
  ...calc('font-weight', (v) => `épaisseur des lettres à ${v}`, '`font-weight` règle l’épaisseur des lettres, de 100 à 900.'),
  ...calc('letter-spacing', (v) => `${v} entre les lettres`, '`letter-spacing` écarte ou rapproche les lettres.'),
  ...calc('text-align', (v) => ({ center: 'texte centré', right: 'texte à droite' })[v], '`text-align` range le texte à gauche, au centre ou à droite.'),
  ...calc('object-fit', () => 'recadrée sans être écrasée (`cover`)', '`object-fit: cover` recadre la photo sans la déformer.'),
  ...calc('overflow', () => 'défile si le contenu dépasse (`auto`)', '`overflow: auto` fait défiler ce qui dépasse.'),
  ...calc('margin-top', (v) => `${v} d’espace au-dessus`, '`margin-top` met de l’espace au-dessus seulement.'),
  ...calc('margin-bottom', (v) => `${v} d’espace en dessous`, '`margin-bottom` met de l’espace en dessous seulement.'),
  ...calc('height', (v) => `hauteur de ${v}`, '`height` règle la hauteur.'),
  ...calc('max-width', (v) => `${v} de large au plus`, '`max-width` fixe la plus grande largeur.'),
  ...calc('position', (v) => ({ absolute: 'posé par-dessus (`absolute`)', relative: 'sert de repère (`relative`)', sticky: 'se colle quand on défile (`sticky`)', fixed: 'reste fixe à l’écran (`fixed`)' })[v], '`position` dit comment la boîte est posée.'),
  ...calc('z-index', (v) => `à l’étage ${v}`, '`z-index` donne l’étage : le plus grand passe devant.'),
  ...calc('flex-wrap', () => 'passe à la ligne s’il n’y a plus de place', '`flex-wrap: wrap` permet de passer à la ligne.'),
  ...calc('box-sizing', () => 'la largeur compte aussi le bord et le vide du dedans (`border-box`)', '`box-sizing: border-box` compte tout dans la largeur.'),
  'min-width': [(v) => `au moins ${v} de large`, '`min-width` fixe la plus petite largeur.', (c, s, v) => c.is(s, 'min-width', v)],
  ...calc('grid-area', (v) => `prend la place \`${v}\` du plan`, '`grid-area` donne le nom de la place.'),
  ...calc('scroll-snap-align', (v) => (v === 'start' ? 'l’arrêt se fait sur son début (`start`)' : 'l’arrêt se fait sur son milieu (`center`)'), '`scroll-snap-align` dit où le défilement s’arrête.'),
  ...calc('view-transition-name', (v) => `s’appelle \`${v}\` pendant le passage`, '`view-transition-name` donne un nom à ce qui voyage.'),
  ...Object.fromEntries([['top', 'du haut'], ['bottom', 'du bas'], ['left', 'de la gauche'], ['right', 'de la droite']].map(([k, x]) => [k, [(v) => `à ${v} ${x}`, `\`${k}\` donne la distance depuis ${x.replace('du ', 'le ').replace('de ', '')}.`, (c, s, v) => c.is(s, k, parseFloat(v) + 'px')]])),
  'font-family': [(v) => `lettres \`${v}\``, '`font-family` choisit les lettres. Le dernier mot est le secours.', (c, s, v) => c.every(s, (e) => lettres(c.cs(e, 'font-family')) === lettres(v))],
  'line-height': [(v) => `lignes espacées à ${v}`, '`line-height` règle l’espace entre les lignes.', (c, s, v) => c.every(s, (e) => Math.abs(parseFloat(c.cs(e, 'line-height')) / parseFloat(c.cs(e, 'font-size')) - v) < 0.02)],
  'text-wrap': [() => 'lignes de longueur équilibrée (`balance`)', '`text-wrap: balance` équilibre les lignes.', (c, s) => c.every(s, (e) => /balance/.test(c.cs(e, 'text-wrap')))],
  width: [(v) => `largeur de ${v}`, '`width` règle la largeur. Un `%` est une part de la boîte autour.', (c, s, v) => (v.endsWith('%') ? c.every(s, (e) => { const p = e.parentElement; if (c.cs(p, 'display') === 'grid') return c.rules.some((x) => !x.cond.trim() && x.style.width === v && e.matches(x.sel)); const dedans = parseFloat(c.cs(p, 'width')) - (c.cs(p, 'box-sizing') === 'border-box' ? ['padding-left', 'padding-right', 'border-left-width', 'border-right-width'].reduce((t, k) => t + parseFloat(c.cs(p, k)), 0) : 0); return Math.abs(parseFloat(c.cs(e, 'width')) - (dedans * parseFloat(v)) / 100) < 1.5 }) && /%/.test(c.css) : c.is(s, 'width', v))],
  'box-shadow': [(v) => `une ombre \`${v}\``, '`box-shadow` : décalage à droite, en bas, flou, puis couleur.', (c, s, v) => pareil(c, s, 'box-shadow', v)],
  inset: [() => 'couvre toute la boîte autour', '`inset: 0` colle les quatre côtés d’un coup.', (c, s) => ['top', 'left', 'bottom', 'right'].every((k) => c.is(s, k, '0px'))],
  flex: [() => 'prend sa part de la place', '`flex: 1` partage la place qui reste.', (c, s) => c.is(s, 'flex-grow', '1')],
  'grid-column': [(v) => `large de ${v.match(/\d/)[0]} colonnes`, '`grid-column: span 2` prend deux colonnes.', (c, s, v) => c.every(s, (e) => [c.cs(e, 'grid-column-start'), c.cs(e, 'grid-column-end')].includes(v))],
  'grid-row': [(v) => `haut de ${v.match(/\d/)[0]} lignes`, '`grid-row: span 2` prend deux lignes.', (c, s, v) => c.every(s, (e) => [c.cs(e, 'grid-row-start'), c.cs(e, 'grid-row-end')].includes(v))],
  outline: [(v) => { const [w, , k] = v.split(' '); return `contour de ${w}, ${COL[k]} (\`${k}\`)` }, '`outline` dessine un contour : épaisseur, `solid`, couleur.', (c, s, v) => pareil(c, s, 'outline', v)],
  'backdrop-filter': [(v) => `floute ce qui est derrière, de ${v.match(/\d+px/)[0]}`, '`backdrop-filter: blur(…)` floute ce qu’on voit à travers.', (c, s, v) => pareil(c, s, 'backdrop-filter', v)],
})
{ const [dit, aide, vu] = P['font-size']; P['font-size'] = [dit, aide, (c, s, v) => (v.endsWith('rem') ? c.is(s, 'font-size', parseFloat(v) * 16 + 'px') && /\drem/.test(c.css) : vu(c, s, v))] }
const where = { h1: 'le titre', h2: 'le petit titre', p: 'le paragraphe', body: 'toute la page', ul: 'la liste', li: 'chaque ligne de la liste', button: 'le bouton', header: 'le haut de page', footer: 'le bas de page', article: 'chaque fiche', b: 'chaque case', a: 'chaque lien', main: 'le milieu de la page', nav: 'le menu', section: 'chaque partie', input: 'chaque case', form: 'le formulaire' }
// `vu` : ce qu'on regarde, si ce n'est pas tout ce que la règle vise.
const st = (sel, decl, who = where[sel], vu = sel) => ({
  css: [[sel, decl]],
  goals: Object.entries(decl).map(([k, v]) => G(`${cap(who)} : ${P[k][0](v)}`, (c) => c.q(vu) && P[k][2](c, vu, v))),
  steps: [`Dans \`<style>\`, écris une règle \`${sel} { }\` pour ${who}. ${Object.keys(decl).map((k) => P[k][1]).join(' ')}`],
})
// Jamais deux fois le même fond dans un projet : une carte orange sur une page orange ne se verrait pas.
const pal = (r) => { const [background, , color] = r.pick(palettes.filter((x) => !r.used.has(x[0]))); r.used.add(background); return { background, color } }
const px = (r, ...l) => r.pick(l) + 'px'
// Une boîte colorée : le fond et le texte, puis deux ou trois réglages tirés au sort.
const look = (r, n = 2, set = ['padding', 'border-radius', 'font-size']) => {
  const vals = { padding: () => px(r, 12, 16, 18, 20, 24, 28, 32), 'border-radius': () => px(r, 8, 10, 12, 14, 16, 20, 24), 'font-size': () => px(r, 18, 20, 22, 24), margin: () => px(r, 8, 12, 16, 20) }
  return { ...pal(r), ...Object.fromEntries(r.some(set, n).map((k) => [k, vals[k]()])) }
}
const BORD = ['navy', 'teal', 'crimson', 'gold', 'black', 'purple', 'tomato']
const bord = (r) => ({ border: `${r.pick([2, 3, 4, 5, 6])}px solid ${r.pick(BORD.filter((x) => !r.used.has(x)))}` })
const INK = ['red', 'blue', 'green', 'purple', 'crimson', 'teal', 'navy', 'gray', 'brown', 'deeppink', 'tomato', 'indigo']
const ink = (r) => ({ color: r.pick(INK) })
const h1 = (t) => ({ html: `<h1>${t}</h1>`, goals: [G(`Un grand titre \`h1\` : « ${t} »`, (c) => c.has('h1', t))], steps: ['Écris le grand titre entre `<h1>` et `</h1>`.'] })
const p = (t, n = '') => ({ html: `<p>${t}</p>`, goals: [G(`Un texte \`p\`${n} : « ${t} »`, (c) => c.has('p', t))], steps: ['Écris le texte entre `<p>` et `</p>`.'] })
const ul = (l) => ({ html: `<ul>\n${l.map((x) => `  <li>${x}</li>`).join('\n')}\n</ul>`, goals: [G(`Une liste \`ul\` avec ${l.length} lignes : ${l.join(', ')}`, (c) => c.all('ul > li').length === l.length && l.every((x) => c.has('ul > li', x)))], steps: ['Ouvre `<ul>`, mets chaque élément dans son `<li>`, puis ferme `</ul>`.'] })
const link = (txt, url, cls) => ({ html: `<a${cls ? ` class="${cls}"` : ''} href="${url}">${txt}</a>`, goals: [G(`Un lien${cls ? ` de classe \`${cls}\`` : ''} « ${txt} » vers \`${url}\``, (c) => c.all('a' + (cls ? '.' + cls : '')).some((a) => own(a).includes(flat(txt)) && a.getAttribute('href')?.trim().replace(/\/$/, '') === url))], steps: [`Le lien s’écrit avec \`<a>\`. L’adresse va dans \`href="…"\`${cls ? `, et le nom dans \`class="${cls}"\`` : ''}.`] })
const img = (src, alt) => ({ html: `<img src="${src}" alt="${alt}">`, goals: [G(`Une image \`${src}\`, décrite par « ${alt} »`, (c) => c.all('img').some((i) => i.getAttribute('src') === src && flat(i.alt).includes(flat(alt))))], steps: ['`<img>` prend deux détails : `src` pour le fichier, `alt` pour la description. Elle ne se ferme pas. L’image est inventée : l’aperçu met un dessin à la place.'] })
const button = (t) => ({ html: `<button>${t}</button>`, goals: [G(`Un bouton « ${t} »`, (c) => c.has('button', t))], steps: ['Le bouton s’écrit avec `<button>`.'] })
const site = (t) => `https://${t.titre.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.example`
const pad = (s) => s.split('\n').map((l) => '  ' + l).join('\n')
const KID = { header: 'le haut', nav: 'le menu', b: 'les cases', h1: 'le titre', h2: 'le petit titre', p: 'le texte', a: 'le lien', img: 'l’image', button: 'le bouton', label: 'les cases', ul: 'la liste', div: 'une autre boîte', section: 'les parties', article: 'les articles', form: 'le formulaire' }
const MANY = { p: 'les textes', a: 'les liens', button: 'les boutons', div: 'les boîtes' }
const list = (l) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} et ${l.at(-1)}` : l[0])
// Une boîte autour d'autres pièces : on vérifie aussi que chacune est bien dedans.
const box = (tag, cls, parts, name = `Une boîte \`${tag}\``) => {
  const sel = tag + (cls ? '.' + cls : ''), kids = parts.flatMap((x) => x.html.match(/^<(\w+)/gm)?.map((m) => m.slice(1)) || [])
  return {
    html: `<${tag}${cls ? ` class="${cls}"` : ''}>\n${pad(parts.map((x) => x.html).join('\n'))}\n</${tag}>`,
    css: parts.flatMap((x) => x.css || []),
    goals: [G(`${name}${cls ? ` de classe \`${cls}\`` : ''}, qui contient ${list([...new Set(kids)].filter((k) => KID[k]).map((k) => (kids.filter((x) => x === k).length > 1 && MANY[k]) || KID[k]))}`, (c) => kids.every((k) => c.q(`${sel} ${k}`))), ...parts.flatMap((x) => x.goals)],
    steps: [`Ouvre \`<${tag}${cls ? ` class="${cls}"` : ''}>\`, écris le contenu dedans, puis ferme \`</${tag}>\`.`, ...parts.flatMap((x) => x.steps || [])],
  }
}
// Plusieurs petites boîtes identiques dans une grande.
const cells = (cls, l, tag = 'b') => ({
  html: `<div class="${cls}">\n${l.map((x) => `  <${tag}>${x}</${tag}>`).join('\n')}\n</div>`,
  goals: [G(`Une boîte de classe \`${cls}\` avec ${l.length} \`${tag}\` dedans : ${l.join(', ')}`, (c) => c.all(`.${cls} > ${tag}`).length === l.length && l.every((x) => c.has(`.${cls} > ${tag}`, x)))],
  steps: [`Écris \`<div class="${cls}">\`, mets ${l.length} \`<${tag}>\` dedans, puis ferme la grande boîte.`],
})
const rule = (sel, decl, goals, steps, wrap) => ({ css: [[sel, decl, wrap]], goals, steps })
const writeCss = (list) => {
  const seen = [], out = []
  for (const [sel, decl, wrap] of list) { const o = !wrap && seen.find((x) => x.sel === sel && !x.wrap); if (o) Object.assign(o.decl, decl); else seen.push({ sel, decl: typeof decl === 'string' ? decl : { ...decl }, wrap }) }
  for (const { sel, decl, wrap } of [...seen.filter((x) => !x.wrap), ...seen.filter((x) => x.wrap)]) {
    const body = typeof decl === 'string' ? decl : Object.entries(decl).map(([k, v]) => `  ${k}: ${v};`).join('\n'), one = `${sel} {\n${body}\n}`
    out.push(wrap ? `${wrap} {\n${pad(one)}\n}` : one)
  }
  return `<style>\n${pad(out.join('\n'))}\n</style>`
}
const page = (title, ask, ...parts) => {
  const css = parts.flatMap((x) => x.css || []), html = parts.map((x) => x.html).filter(Boolean).join('\n')
  const steps = [...new Set(parts.flatMap((x) => x.steps || []))]
  return { title, ask, goals: parts.flatMap((x) => x.goals || []), steps, sol: (css.length ? writeCss(css) + '\n' : '') + html }
}
const order = (tags, say) => ({ goals: [G(say, (c) => { const l = c.all('h1,h2,p,ul,a,img').map((e) => e.localName); let k = 0; for (const x of l) if (x === tags[k]) k++; return k === tags.length })] })
const words = (s, n) => (s.trim().match(/[\p{L}\d’'-]+/gu) || []).length >= n

// Flex, grille, écrans
const flex = (sel, who, decl) => {
  const say = { 'flex-direction': 'empilés de haut en bas', 'justify-content': { 'space-between': 'un à chaque bout', center: 'au milieu de la ligne', end: 'poussés à la fin' }, 'align-items': 'centrés en hauteur' }
  const goals = [G(`${cap(who)} : ses enfants sont rangés avec \`flex\``, (c) => c.is(sel, 'display', 'flex'))], hints = ['`display: flex` range les enfants en ligne.']
  if (decl['flex-direction']) { goals.push(G(`${cap(who)} : enfants ${say['flex-direction']}`, (c) => c.is(sel, 'flex-direction', 'column'))); hints.push('`flex-direction: column` les empile.') }
  if (decl['justify-content']) { goals.push(G(`${cap(who)} : enfants ${say['justify-content'][decl['justify-content']]}`, (c) => c.every(sel, (e) => c.cs(e, 'justify-content').replace('flex-', '') === decl['justify-content']))); hints.push('`justify-content` les place le long de la ligne. Les valeurs utiles : `space-between`, `center`, `end`.') }
  if (decl['align-items']) { goals.push(G(`${cap(who)} : enfants ${say['align-items']}`, (c) => c.is(sel, 'align-items', 'center'))); hints.push('`align-items: center` les centre en hauteur.') }
  if (decl.gap) { goals.push(G(`${cap(who)} : ${P.gap[0](decl.gap)}`, (c) => P.gap[2](c, sel, decl.gap))); hints.push(P.gap[1]) }
  return rule(sel, { display: 'flex', ...decl }, goals, [`Dans une règle \`${sel} { }\` : ${hints.join(' ')}`])
}
const grid = (sel, n, gap, court = true) => rule(sel, { display: 'grid', 'grid-template-columns': court ? `repeat(${n}, 1fr)` : Array(n).fill('1fr').join(' '), gap }, [
  G(`La boîte \`${sel}\` : un quadrillage de ${n} colonnes égales`, (c) => c.cols(sel) === n && (() => { const l = c.cs(c.q(sel), 'grid-template-columns').split(' ').map(parseFloat); return Math.max(...l) - Math.min(...l) < 2 })()),
  G(`La boîte \`${sel}\` : ${P.gap[0](gap)}`, (c) => P.gap[2](c, sel, gap))], [`Dans \`${sel} { }\` : \`display: grid\`, puis \`grid-template-columns\` avec ${court ? '\`repeat(…, 1fr)\`' : 'un \`1fr\` par colonne'}, puis \`gap\`.`])
const ratio = (sel, a, b) => rule(sel, { 'aspect-ratio': `${a} / ${b}` }, [G(`Chaque case : un format ${a} / ${b}`, (c) => c.every(sel, (e) => c.cs(e, 'aspect-ratio').replace(/\s/g, '') === `${a}/${b}`))], [`Dans \`${sel} { }\`, \`aspect-ratio\` fixe le format.`])
const wider = (sel, n, w) => rule(sel, { 'grid-template-columns': `repeat(${n}, 1fr)` }, [G(`À partir de ${w}px de large : ${n} colonnes égales`, (c) => c.at(w - 10, () => c.cols(sel)) !== n && c.at(w + 10, () => c.cols(sel)) === n)], [`Après les autres règles, ouvre \`@media (min-width: ${w}px) { }\` et réécris \`${sel}\` dedans avec le nouveau nombre de colonnes.`], `@media (min-width: ${w}px)`)
const autofit = (sel, w, gap) => rule(sel, { display: 'grid', 'grid-template-columns': `repeat(auto-fit, minmax(${w}px, 1fr))`, gap }, [
  G(`La boîte \`${sel}\` : des colonnes automatiques d’au moins ${w}px`, (c) => /auto-fi(t|ll)/.test(c.css) && [400, 700, 1000].every((x) => c.at(x, () => { const e = c.q(sel), one = c.cs(e, 'grid-template-columns').split(' ').map(parseFloat).filter(Boolean)[0]; return c.cs(e, 'display') === 'grid' && one >= w - 1 })) && new RegExp(`minmax\\(\\s*${w}px`).test(c.css)),
  G(`La boîte \`${sel}\` : ${P.gap[0](gap)}`, (c) => P.gap[2](c, sel, gap))], [`Dans \`${sel} { }\` : \`display: grid\`, puis \`grid-template-columns: repeat(auto-fit, minmax(…, 1fr))\`, puis \`gap\`.`])
const clamp = (sel, a, vw, b) => rule(sel, { 'font-size': `clamp(${a}px, ${vw}vw, ${b}px)` }, [G(`Le titre : ${vw} % de la largeur de l’écran, jamais moins de ${a}px ni plus de ${b}px`, (c) => [200, 600, 2400].every((w) => c.at(w, () => Math.abs(parseFloat(c.cs(c.q(sel), 'font-size')) - Math.min(b, Math.max(a, (w * vw) / 100))) < 1)))], ['`font-size: clamp(minimum, idéal, maximum)`. L’idéal s’écrit en `vw`.'])
const contain = (zone, inner, w) => ({ css: [[zone, { 'container-type': 'inline-size' }], [inner, { display: 'flex', gap: '12px' }, `@container (min-width: ${w}px)`]], goals: [
  G(`La boîte \`${zone}\` sert de repère de taille`, (c) => /size/.test(c.cs(c.q(zone), 'container-type'))),
  G(`Quand \`${zone}\` fait au moins ${w}px, \`${inner}\` passe en \`flex\``, (c) => /@container/.test(c.css) && c.at(150, () => c.cs(c.q(inner), 'display')) !== 'flex' && c.at(w + 80, () => c.cs(c.q(inner), 'display')) === 'flex')],
  steps: [`\`container-type: inline-size\` sur \`${zone}\` en fait un repère.`, `Ajoute \`@container (min-width: ${w}px) { }\` et écris dedans la règle \`${inner}\` avec \`display: flex\`.`] })
// Formulaires et zones
const field = (id, label, type) => ({ html: type === 'checkbox' ? `<input id="${id}" type="${type}">\n<label for="${id}">${label}</label>` : `<label for="${id}">${label}</label>\n<input id="${id}" type="${type}">`, goals: [G(`Une case de type \`${type}\` reliée à son texte « ${label} »`, (c) => c.all('label').some((l) => own(l) === flat(label) && l.control?.type === type))], steps: ['Pour chaque case : un `<label for="…">`, puis un `<input>` dont l’`id` est le même mot. `type` dit ce qu’on y écrit.'] })
const FIELDS = [['nom', 'Nom', 'text'], ['mail', 'E-mail', 'email'], ['mdp', 'Mot de passe', 'password'], ['age', 'Âge', 'number'], ['jour', 'Jour', 'date'], ['debut', 'Date de début', 'date'], ['enfants', 'Nombre d’enfants', 'number'], ['ville', 'Ville', 'text'], ['places', 'Nombre de places', 'number'], ['infos', 'Recevoir les nouvelles', 'checkbox'], ['accord', 'J’accepte les règles', 'checkbox'], ['prenom', 'Prénom', 'text'], ['message', 'Message', 'text']]
const form = (t, l) => box('form', '', [...l.map((x) => field(...x)), button(t.btn)], 'Un formulaire `form`')
const id = (x) => flat(x)
const nav = (l) => ({ html: `<header>\n  <nav>\n${l.map((x) => `    <a href="#${id(x)}">${x}</a>`).join('\n')}\n  </nav>\n</header>`, goals: [G(`Un haut de page \`header\` avec un \`nav\` dedans, et ${l.length} liens : ${l.map((x) => `${x} vers \`#${id(x)}\``).join(', ')}`, (c) => l.every((x) => c.all('header nav a').some((a) => own(a) === flat(x) && a.getAttribute('href') === '#' + id(x))))], steps: ['Dans `<header>`, ouvre `<nav>` et mets les liens. `href="#mot"` mène à la partie qui a cet `id`.'] })
const zones = (l) => ({ html: l.map((x) => `<section id="${id(x)}">\n  <h2>${x}</h2>\n</section>`).join('\n'), goals: l.map((x) => G(`Une \`section\` avec \`id="${id(x)}"\` et un \`h2\` « ${x} »`, (c) => c.has(`section#${id(x)} h2`, x))), steps: ['Chaque partie est une `<section id="…">` avec un petit titre `<h2>` dedans.'] })
const main = (parts) => box('main', '', parts, 'Le milieu de la page, `main`')
const footer = (t) => ({ html: `<footer>${t}</footer>`, goals: [G(`Un bas de page \`footer\` après \`main\` : « ${t} »`, (c) => c.has('main ~ footer', t))], steps: ['`<footer>` vient tout à la fin, après `</main>`.'] })
const articles = (l) => ({ html: l.map((x) => `<article>${x}</article>`).join('\n'), goals: [G(`${l.length} \`article\` : ${l.join(', ')}`, (c) => c.all('article').length === l.length && l.every((x) => c.has('article', x)))], steps: ['Un `<article>` par élément.'] })
// Thèmes, mouvement, CSS moderne
const vars = (names, sel, who, r) => {
  const { background, color } = pal(r), [a, b] = names
  return { css: [[':root', { [`--${a}`]: background, [`--${b}`]: color }], [sel, { background: `var(--${a})`, color: `var(--${b})` }]], goals: [
    G(`Deux couleurs rangées : \`--${a}\` pour \`${background}\` et \`--${b}\` pour \`${color}\``, (c) => { const v = (n) => c.color(c.cs(c.d.documentElement, '--' + n)); return v(a) === c.color(background) && v(b) === c.color(color) && [a, b].every((n) => c.cs(c.d.documentElement, '--' + n)) }),
    G(`${cap(who)} : fond et texte lus avec \`var( )\``, (c) => c.is(sel, 'background-color', c.color(background)) && c.is(sel, 'color', c.color(color)) && [a, b].every((n) => new RegExp(`var\\(\\s*--${n}\\b`).test(c.css)))],
  steps: ['Dans `:root { }`, range chaque couleur : deux tirets, son nom, deux-points, sa valeur.', `Dans \`${sel} { }\`, relis-les avec \`var(--nom)\`.`] }
}
const checked = (col) => rule('.choix:has(input:checked)', { background: col }, [G(`Une case cochée donne à sa ligne un fond ${COL[col]} (\`${col}\`)`, (c) => c.still(() => c.all('.choix').length > 0 && c.all('.choix').every((e) => { const b = e.querySelector('input'); b.checked = false; const off = c.cs(e, 'background-color'); b.checked = true; const on = c.cs(e, 'background-color'); b.checked = false; return on === c.color(col) && off !== on })))], ['`.choix:has(input:checked) { }` vise la ligne dont la case est cochée.'])
// Un état : souris dessus, doigt appuyé. On lit la règle, car la page vérifiée est au repos.
const ETAT = { hover: 'quand la souris est dessus', active: 'pendant l’appui' }
const state = (sel, who, etat, decl) => rule(`${sel}:${etat}`, decl, Object.entries(decl).map(([k, v]) => G(`${cap(who)}, ${ETAT[etat]} : ${P[k][0](v)}`, (c) => c.state(sel, etat, k, v))), [`Écris une règle \`${sel}:${etat} { }\`, sans espace avant les deux-points. ${Object.keys(decl).map((k) => P[k][1]).join(' ')}`])
const slide = (sel, who, what, s) => rule(sel, { transition: `${what} ${s}s` }, [G(`${cap(who)} : le changement (\`${what}\`) dure ${s} seconde`, (c) => c.every(sel, (e) => { const p = c.cs(e, 'transition-property').split(', '); return (p.includes(what) || p.includes('all')) && c.cs(e, 'transition-duration').split(',').some((x) => Math.abs(parseFloat(x) - s) < 0.001) }))], [`Sur \`${sel}\`, au repos, \`transition\` prend ce qui change, puis la durée.`])
const story = (name, a, b) => ({ css: [[`@keyframes ${name}`, `  from { opacity: ${a}; }\n  to { opacity: ${b}; }`]], goals: [G(`Une animation nommée \`${name}\` : \`opacity\` passe de ${a} à ${b}`, (c) => c.frames(name, 'opacity', a, b))], steps: [`\`@keyframes ${name} { }\` raconte l’animation : \`from { }\` pour le début, \`to { }\` pour la fin.`] })
const plays = (c, sel, name, fn) => { const l = c.rules.filter((x) => !/reduced/.test(x.cond) && x.style.animationName === name && fn(x.style)); return c.every(sel, (e) => l.some((x) => e.matches(x.sel))) }
const play = (sel, who, name, s, loop) => rule(sel, { animation: `${name} ${s}s${loop ? ' infinite' : ''}` }, [G(`${cap(who)} : joue \`${name}\` en ${s} seconde${s >= 2 ? 's' : ''}${loop ? ', sans fin' : ''}`, (c) => plays(c, sel, name, (y) => Math.abs(parseFloat(y.animationDuration) - s) < 0.001 && (!loop || y.animationIterationCount === 'infinite')))], [`Sur \`${sel}\`, \`animation\` prend le nom, puis la durée${loop ? ', puis `infinite`' : ''}.`])
const calm = (sel) => rule(sel, { animation: 'none' }, [G('Plus d’animation pour ceux qui préfèrent moins de mouvement', (c) => c.rules.some((x) => /reduced-motion:\s*reduce/.test(x.cond) && x.style.animationName === 'none'))], ['Termine par `@media (prefers-reduced-motion: reduce) { }`, avec la même règle dedans et `animation: none`.'], '@media (prefers-reduced-motion: reduce)')
const onevar = (name, val, uses) => ({ css: [[':root', { [`--${name}`]: val }], ...uses.map(([sel, k]) => [sel, { [k]: `var(--${name})` }])], goals: [G(`Une couleur rangée sous le nom \`--${name}\` : ${COL[val]} (\`${val}\`)`, (c) => c.cs(c.d.documentElement, '--' + name) && c.color(c.cs(c.d.documentElement, '--' + name)) === c.color(val)),
  ...uses.map(([sel, k]) => G(`${cap(where[sel] || 'la carte')} : ${k === 'color' ? 'le texte prend' : 'le fond prend'} la couleur rangée`, (c) => c.q(sel) && P[k][2](c, sel, val) && c.usesVar(sel, k, name)))], steps: [`Dans \`:root { }\`, écris \`--${name}\`, deux-points, puis la couleur.`, `Pour t’en servir, écris \`var(--${name})\` à la place de la couleur.`] })
// Une case par ligne à cocher, comme dans le cours.
const choices = (l) => ({ html: l.map((x) => `<label class="choix">\n  <input type="checkbox">\n  ${x}\n</label>`).join('\n'), goals: [G(`${l.length} \`label\` de classe \`choix\`, chacun avec une case à cocher et son texte : ${l.join(', ')}`, (c) => l.every((x) => c.all('label.choix').some((e) => own(e).includes(flat(x)) && e.querySelector('input[type=checkbox]'))))], steps: ['Pour chaque choix : `<label class="choix">`, une case `<input type="checkbox">`, le texte, puis `</label>`.'] })
// Une règle rangée dans une autre.
const nest = (sel, who, decl, inner, goals, steps) => { const [k, d] = inner, base = st(sel, decl, who); return { css: [[sel, [...Object.entries(decl).map(([a, b]) => `  ${a}: ${b};`), `  ${k} {`, ...Object.entries(d).map(([a, b]) => `    ${a}: ${b};`), '  }'].join('\n')]], goals: [...base.goals, ...goals, G(`La règle \`${k}\` est écrite à l’intérieur de \`${sel} { }\``, (c) => c.nests(sel, k))], steps: [...base.steps, ...steps] } }
const nestKid = (sel, who, decl, kid, kidWho, kd) => nest(sel, who, decl, [`& ${kid}`, kd], st(`${sel} ${kid}`, kd, kidWho).goals, [`Avant l’accolade qui ferme \`${sel}\`, ouvre \`& ${kid} { }\`, avec un espace après &. ${Object.keys(kd).map((k) => P[k][1]).join(' ')}`])
const nestHover = (sel, who, decl, hd) => nest(sel, who, decl, ['&:hover', hd], state(sel, who, 'hover', hd).goals, [`Avant l’accolade qui ferme \`${sel}\`, ouvre \`&:hover { }\`, sans espace après &. ${Object.keys(hd).map((k) => P[k][1]).join(' ')}`])

const L = (t, r, n) => r.some(t.l, n)
const h2 = (t) => ({ html: `<h2>${t}</h2>`, goals: [G(`Un petit titre \`h2\` : « ${t} »`, (c) => c.has('h2', t))], steps: ['Écris le petit titre entre `<h2>` et `</h2>`.'] })
const fat = (t) => { const w = t.split(' '), k = w.reduce((m, x, i) => (x.length > w[m].length ? i : m), 0), b = w[k].replace(/[.,!]+$/, ''); return { html: `<p>${w.map((x, i) => (i === k ? x.replace(b, `<b>${b}</b>`) : x)).join(' ')}</p>`, goals: [G(`Un texte \`p\` : « ${t} »`, (c) => c.has('p', t)), G(`Dans ce texte, « ${b} » est en gras`, (c) => c.all('p b').some((e) => own(e) === flat(b)))], steps: ['Écris la phrase dans `<p>`. Entoure le mot à faire ressortir avec `<b>` et `</b>`.'] } }
const one = (cls, x) => ({ html: `<div class="${cls}">${x}</div>`, goals: [G(`Une boîte \`div\` de classe \`${cls}\` : « ${x} »`, (c) => c.has('div.' + cls, x))], steps: [`Écris \`<div class="${cls}">\`, le texte, puis \`</div>\`.`] })
const ask = (x) => ({ html: `<input type="text" placeholder="${x}">`, goals: [G(`Une case \`input\` de type \`text\`, avec l’exemple « ${x} » en gris`, (c) => c.all('input').some((i) => i.type === 'text' && flat(i.placeholder) === flat(x)))], steps: ['`<input type="text">` pose la case. `placeholder="…"` écrit l’exemple en gris.'] })
const inputs = (r, n, types) => r.some(FIELDS.filter((f) => types.includes(f[2])), n)
const col = (r, sel, gap) => flex(sel, where[sel] || 'la boîte', { 'flex-direction': 'column', gap })
const top = (x) => ({ html: `<header>\n${pad(x.html)}\n</header>`, goals: [G(`Un haut de page \`header\` qui contient « ${x.txt} »`, (c) => c.has('header', x.txt))], steps: ['Le haut de la page va entre `<header>` et `</header>`.'] })
const parts = (l, ids) => (ids ? zones(l) : { html: l.map((x) => `<section>\n  <h2>${x}</h2>\n</section>`).join('\n'), goals: [G(`${l.length} \`section\`, chacune avec son petit titre \`h2\` : ${l.join(', ')}`, (c) => l.every((x) => c.has('section h2', x)) && c.all('section').length === l.length)], steps: ['Chaque partie est une `<section>` avec un `<h2>` dedans.'] })
const jump = (x) => ({ html: `<a href="#${id(x)}">${x}</a>`, goals: [G(`Un lien « ${x} » qui saute à l’endroit nommé \`${id(x)}\``, (c) => c.all('a').some((a) => own(a) === flat(x) && a.getAttribute('href') === '#' + id(x)))], steps: ['Le lien s’écrit `href="#nom"`, avec le dièse. L’endroit porte `id="nom"`, sans dièse.'] })
const wide = (sel, who, w, decl, sens = 'min') => rule(sel, decl, Object.entries(decl).map(([k, v]) => G(`${sens === 'min' ? 'À partir' : 'Jusqu’à'} ${sens === 'min' ? 'de ' : ''}${w}px de large, ${who} : ${k === 'display' ? 'on ne le voit plus' : P[k][0](v)}`, (c) => { const ok = () => (k === 'display' ? c.is(sel, 'display', 'none') : P[k][2](c, sel, v)), grand = c.at(w + 10, ok), petit = c.at(w - 10, ok); return sens === 'min' ? grand && !petit : petit && !grand })), [`Après les autres règles, ouvre \`@media (${sens}-width: ${w}px) { }\` et écris une règle \`${sel} { }\` dedans.`], `@media (${sens}-width: ${w}px)`)
const hide = (sel, who) => rule(sel, { display: 'none' }, [G(`${cap(who)} : écrit dans la page, mais caché`, (c) => c.is(sel, 'display', 'none'))], [`\`display: none\` sur \`${sel}\` l’enlève de l’écran.`])
const note = (cls, x) => ({ html: `<p class="${cls}">${x}</p>`, goals: [G(`Un texte \`p\` de classe \`${cls}\` : « ${x} »`, (c) => c.has('p.' + cls, x))], steps: [`Donne un nom au texte : \`<p class="${cls}">\`.`] })
const carte = (...x) => box('div', 'carte', x)
const VIDE = ['padding', 'margin'], FORME = ['padding', 'border-radius']
const big = (r) => ({ 'font-size': px(r, 36, 40, 44, 48, 52, 56) })
const sizes = (r) => px(r, 18, 20, 22, 24, 26)
const CLAIR = ['gold', 'orange', 'pink', 'skyblue', 'khaki', 'lavender', 'turquoise', 'tomato', 'lightgreen'], SOMBRE = ['navy', 'teal', 'indigo', 'maroon', 'purple', 'black', 'darkgreen', 'midnightblue']
const anim = (t, r, x, fn, names = ['apparait', 'arrive', 'entree', 'montre']) => page(t.titre, say(t, x), ...fn(r.pick(names)))
// Trois cartes, dont une avec un deuxième nom : la règle :not vise les deux autres.
const sauf = (t, r, x, nom, k, gris, val, plus = []) => {
  const l = L(t, r, 3), n = r.pick([0, 1, 2])
  return page(t.titre, say(t, x), ...plus, { html: l.map((y, i) => `<div class="carte${i === n ? ' ' + nom : ''}">${y}</div>`).join('\n'), goals: [G(`Trois boîtes \`div\` de classe \`carte\` : ${l.join(', ')}`, (c) => c.all('div.carte').length === 3 && l.every((y) => c.has('div.carte', y))), G(`« ${l[n]} » porte un deuxième nom : \`${nom}\``, (c) => c.all('.carte.' + nom).length === 1 && c.has('.carte.' + nom, l[n]))], steps: [`Deux noms se séparent par un espace : \`class="carte ${nom}"\`.`] },
    rule('.carte', { [k]: gris }, [G(`La carte \`${nom}\` : ${P[k][0](gris)}`, (c) => c.q('.carte.' + nom) && P[k][2](c, '.carte.' + nom, gris))], [`Écris d’abord une règle \`.carte { }\` pour toutes les cartes. ${P[k][1]}`]),
    rule(`.carte:not(.${nom})`, { [k]: val }, [G(`Toutes les cartes sauf \`${nom}\` : ${P[k][0](val)}, avec \`:not( )\``, (c) => P[k][2](c, `.carte:not(.${nom})`, val) && /:not\(/.test(c.css))], [`\`.carte:not(.${nom}) { }\` vise les cartes qui ne s’appellent pas ${nom}.`]))
}
const special = (t, r, cls) => { const tag = cls === 'btn' ? 'button' : 'div', [a, b] = L(t, r, 2); return { html: `<${tag} class="${cls}" id="ok">${a}</${tag}>\n<${tag} class="${cls}">${b}</${tag}>`, goals: [G(`Deux \`${tag}\` de classe \`${cls}\` : ${a} et ${b}`, (c) => c.has(`${tag}.${cls}`, a) && c.has(`${tag}.${cls}`, b)), G(`« ${a} » porte aussi \`id="ok"\``, (c) => c.has(`${tag}#ok`, a))], steps: [`Les deux ont \`class="${cls}"\`. Un seul a en plus \`id="ok"\`.`] } }
const idRule = (name, who, decl) => { const s = st('#' + name, decl, who); return { ...s, goals: [...s.goals, G(`Cette règle vise le nom unique : \`#${name} { }\``, (c) => c.rules.some((x) => x.sel.includes('#' + name)))], steps: [`Avec un \`id\`, la règle commence par un dièse : \`#${name} { }\`. ${Object.keys(decl).map((k) => P[k][1]).join(' ')}`] } }
const say = (t, x) => `${t.nom} ${x}`

export const recipes = {
  // Premières pages
  'html-1': [
    (t) => page(t.titre, say(t, 'veut sa première page : un titre et une phrase.'), h1(t.titre), p(t.p), order(['h1', 'p'], 'Le titre est au-dessus du texte')),
    (t) => page(t.titre, say(t, 'veut un titre, puis deux phrases séparées.'), h1(t.titre), p(t.p), p(t.p2), order(['h1', 'p', 'p'], 'Le titre d’abord, puis les deux textes')),
    (t, r) => { const w = r.pick(['Bienvenue', 'Nouveau', 'À la une', 'Cette semaine']); return page(t.titre, say(t, 'veut un petit mot au-dessus du titre, et une phrase en dessous.'), p(w), h1(t.titre), p(t.p), order(['p', 'h1', 'p'], 'Dans l’ordre : le petit mot, le titre, la phrase')) },
    (t, r) => { const n = r.pick([5, 6, 7, 8]); return page(t.titre, say(t, 'te laisse inventer la phrase de présentation.'), h1(t.titre), { html: `<p>${t.p} ${t.p2}</p>`, goals: [G(`Un texte \`p\` inventé par toi, d’au moins ${n} mots`, (c) => c.all('p').some((e) => words(e.textContent, n)))], steps: ['Écris ta phrase entre `<p>` et `</p>`.'] }, order(['h1', 'p'], 'Le titre est au-dessus du texte')) },
    (t, r) => page(t.titre, say(t, 'veut un titre et trois lignes courtes.'), h1(t.titre), ...L(t, r, 3).map((x) => p(x)), order(['h1', 'p', 'p', 'p'], 'Le titre d’abord, puis trois textes')),
  ],
  'html-2': [
    (t, r) => page(t.titre, say(t, 'veut un titre et une liste.'), h1(t.titre), ul(L(t, r, 3))),
    (t) => page(t.titre, say(t, 'veut une phrase, puis une liste de quatre lignes.'), p(t.p), ul(t.l), order(['p', 'ul'], 'La phrase est au-dessus de la liste')),
    (t, r) => { const n = r.pick([3, 4, 5]); return page(t.titre, say(t, 'te laisse inventer le contenu de la liste.'), h1(t.titre), { html: `<ul>\n${[...t.l, 'Surprise'].slice(0, n).map((x) => `  <li>${x}</li>`).join('\n')}\n</ul>`, goals: [G(`Une liste \`ul\` avec ${n} lignes de ton choix, toutes remplies`, (c) => c.all('ul > li').length === n && c.all('ul > li').every((e) => e.textContent.trim()))], steps: ['Ouvre `<ul>`, mets chaque idée dans un `<li>`, puis ferme `</ul>`.'] }) },
    (t, r) => page(t.titre, say(t, 'veut une liste entre un titre et une phrase.'), h1(t.titre), ul(L(t, r, 2)), p(t.p2), order(['h1', 'ul', 'p'], 'Dans l’ordre : le titre, la liste, la phrase')),
    (t, r) => page(t.titre, say(t, 'veut une petite liste, puis une phrase.'), ul(L(t, r, 3)), p(t.p2), order(['ul', 'p'], 'La liste est au-dessus de la phrase')),
  ],
  'html-2b': [
    (t) => page(t.titre, say(t, 'veut un lien vers son site.'), h1(t.titre), link(t.btn, site(t))),
    (t) => page(t.titre, say(t, 'veut une phrase, puis un lien.'), p(t.p), link(t.btn, site(t))),
    (t, r) => page(t.titre, say(t, 'veut deux liens l’un après l’autre.'), ...L(t, r, 2).map((x) => link(x, '#' + id(x)))),
    (t, r) => { const l = L(t, r, 3); return page(t.titre, say(t, 'veut un menu : une liste où chaque ligne est un lien.'), { html: `<ul>\n${l.map((x) => `  <li><a href="#${id(x)}">${x}</a></li>`).join('\n')}\n</ul>`, goals: l.map((x) => G(`Dans un \`li\`, un lien « ${x} » vers \`#${id(x)}\``, (c) => c.all('ul > li > a').some((a) => own(a).includes(flat(x)) && a.getAttribute('href') === '#' + id(x)))), steps: ['Ouvre `<ul>`. Pour chaque ligne : `<li>`, le lien `<a href="…">`, puis ferme les deux.'] }) },
    (t, r) => page(t.titre, say(t, 'veut une liste, et un lien en dessous.'), ul(L(t, r, 2)), link(t.btn, site(t))),
  ],
  'html-2c': [
    (t) => page(t.titre, say(t, 'veut un titre et une image.'), h1(t.titre), img(t.img, t.alt)),
    (t) => page(t.titre, say(t, 'veut une image, avec une phrase en dessous.'), img(t.img, t.alt), p(t.p), order(['img', 'p'], 'L’image est au-dessus de la phrase')),
    (t) => page(t.titre, say(t, 'veut un titre, une image et un lien.'), h1(t.titre), img(t.img, t.alt), link(t.btn, site(t))),
    (t, r) => { const n = r.pick([4, 5, 6]); return page(t.titre, say(t, 'te laisse décrire l’image avec tes mots.'), h1(t.titre), { html: `<img src="${t.img}" alt="${t.alt} que tout le monde peut voir">`, goals: [G(`Une image \`${t.img}\``, (c) => c.all('img').some((i) => i.getAttribute('src') === t.img)), G(`Une description à toi dans \`alt\`, d’au moins ${n} mots`, (c) => c.all('img').some((i) => words(i.alt, n)))], steps: ['`<img>` prend `src` pour le fichier et `alt` pour la description. Elle ne se ferme pas.'] }) },
    (t, r) => page(t.titre, say(t, 'veut une image et une petite liste.'), img(t.img, t.alt), ul(L(t, r, 2))),
  ],
  'html-2d': [
    (t) => page(t.titre, say(t, 'veut un mot en gras et un bouton.'), fat(t.p), button(t.btn)),
    (t) => page(t.titre, say(t, 'veut un titre, une phrase avec un mot en gras, et un bouton.'), h1(t.titre), fat(t.p2), button(t.btn)),
    (t, r) => page(t.titre, say(t, 'veut deux boutons sous une phrase.'), fat(t.p), button(t.btn), button(r.pick(['Plus tard', 'Partager', 'En savoir plus', 'Annuler']))),
    (t) => page(t.titre, say(t, 'veut une image, une phrase et un bouton.'), img(t.img, t.alt), fat(t.p2), button(t.btn)),
    (t, r) => page(t.titre, say(t, 'veut une liste, une phrase et un bouton.'), ul(L(t, r, 2)), fat(t.p), button(t.btn)),
  ],
  // Couleurs et boîtes
  'html-3': [
    (t, r) => page(t.titre, say(t, 'veut un titre en couleur.'), h1(t.titre), st('h1', ink(r)), p(t.p)),
    (t, r) => page(t.titre, say(t, 'veut un texte en couleur, sous un titre normal.'), h1(t.titre), p(t.p), st('p', ink(r))),
    (t, r) => page(t.titre, say(t, 'veut un titre et un texte de deux couleurs.'), h1(t.titre), p(t.p2), st('h1', ink(r)), st('p', ink(r))),
    (t, r) => page(t.titre, say(t, 'veut une liste en couleur.'), h1(t.titre), ul(L(t, r, 3)), st('li', ink(r))),
    (t, r) => page(t.titre, say(t, 'veut un mot en gras et en couleur.'), fat(t.p), st('b', ink(r), 'le mot en gras')),
  ],
  'html-3b': [
    (t, r) => page(t.titre, say(t, 'veut un titre écrit sur un fond de couleur.'), h1(t.titre), st('h1', pal(r)), p(t.p)),
    (t, r) => page(t.titre, say(t, 'veut changer la couleur de toute la page.'), st('body', pal(r)), h1(t.titre), p(t.p)),
    (t, r) => page(t.titre, say(t, 'veut une page colorée, avec un titre d’une autre couleur.'), st('body', pal(r)), h1(t.titre), st('h1', pal(r))),
    (t, r) => page(t.titre, say(t, 'veut un bouton coloré.'), p(t.p2), button(t.btn), st('button', pal(r))),
    (t, r) => page(t.titre, say(t, 'veut une page colorée, avec une liste.'), st('body', pal(r)), ul(L(t, r, 3)), p(t.p2)),
  ],
  'html-3c': [
    (t, r) => page(t.titre, say(t, 'veut un très grand titre.'), h1(t.titre), st('h1', big(r)), p(t.p)),
    (t, r) => page(t.titre, say(t, 'veut un titre, un petit titre et une phrase bien lisible.'), h1(t.titre), h2(r.pick(t.l)), p(t.p), st('p', { 'font-size': sizes(r) })),
    (t, r) => page(t.titre, say(t, 'veut deux petits titres, chacun avec sa phrase.'), ...L(t, r, 2).flatMap((x, i) => [h2(x), p(i ? t.p2 : t.p)]), st('h2', { 'font-size': px(r, 28, 30, 32, 34) })),
    (t, r) => page(t.titre, say(t, 'veut un petit titre en couleur, avec sa propre taille.'), h2(t.titre), p(t.p2), st('h2', { ...pal(r), 'font-size': px(r, 28, 30, 32, 34) })),
    (t, r) => page(t.titre, say(t, 'veut un bouton facile à lire.'), h2(t.titre), button(t.btn), st('button', { 'font-size': sizes(r) })),
  ],
  'html-3d': [
    (t, r) => page(t.titre, say(t, 'veut une boîte colorée avec un titre et une phrase.'), carte(h2(t.titre), p(t.p)), st('.carte', pal(r), 'la carte')),
    (t, r) => { const [a, b] = L(t, r, 2); return page(t.titre, say(t, 'veut deux boîtes de couleurs différentes.'), one('premiere', a), one('seconde', b), st('.premiere', pal(r), 'la première boîte'), st('.seconde', pal(r), 'la seconde boîte')) },
    (t, r) => page(t.titre, say(t, 'veut une seule boîte colorée. Le reste ne change pas.'), h1(t.titre), one('info', t.p2), p(t.p), st('.info', pal(r), 'la boîte')),
    (t, r) => page(t.titre, say(t, 'veut une boîte avec une image et un bouton.'), carte(img(t.img, t.alt), button(t.btn)), st('.carte', { background: pal(r).background }, 'la carte')),
    (t, r) => page(t.titre, say(t, 'veut une boîte écrite en plus gros.'), one('annonce', t.p), p(t.p2), st('.annonce', { 'font-size': sizes(r), color: r.pick(INK) }, 'la boîte')),
  ],
  'html-3e': [
    (t, r) => page(t.titre, say(t, 'veut une carte qui respire : du vide autour du texte.'), carte(h2(t.titre), p(t.p)), st('.carte', { ...pal(r), padding: px(r, 12, 16, 20, 24, 28) }, 'la carte')),
    (t, r) => page(t.titre, say(t, 'veut une boîte écartée du reste.'), p(t.p), one('info', t.p2), st('.info', { ...pal(r), margin: px(r, 12, 16, 20, 24, 28) }, 'la boîte')),
    (t, r) => page(t.titre, say(t, 'veut une boîte avec du vide dedans et dehors.'), one('annonce', t.p), st('.annonce', { background: pal(r).background, padding: px(r, 12, 16, 20, 24), margin: px(r, 8, 12, 16, 20) }, 'la boîte')),
    (t, r) => page(t.titre, say(t, 'veut un gros bouton, facile à toucher.'), h2(t.titre), button(t.btn), st('button', { ...pal(r), padding: px(r, 14, 16, 18, 20, 24) })),
    (t, r) => page(t.titre, say(t, 'veut un titre avec du vide à l’intérieur.'), h1(t.titre), p(t.p2), st('h1', { ...pal(r), padding: px(r, 12, 16, 20, 24, 28) })),
  ],
  'html-3f': [
    (t, r) => page(t.titre, say(t, 'veut une carte aux coins arrondis.'), carte(h2(t.titre), p(t.p)), st('.carte', { background: pal(r).background, padding: px(r, 12, 16, 20), 'border-radius': px(r, 8, 12, 16, 20, 24) }, 'la carte')),
    (t, r) => page(t.titre, say(t, 'veut une boîte entourée d’un trait.'), one('info', t.p2), st('.info', { padding: px(r, 12, 16, 20), ...bord(r) }, 'la boîte')),
    (t, r) => page(t.titre, say(t, 'veut un bouton arrondi avec un trait.'), h2(t.titre), button(t.btn), st('button', { 'border-radius': px(r, 8, 12, 16, 20), ...bord(r) })),
    (t, r) => page(t.titre, say(t, 'veut une image arrondie, dans une boîte entourée.'), box('div', 'cadre', [img(t.img, t.alt)]), st('.cadre', bord(r), 'le cadre'), st('img', { 'border-radius': px(r, 8, 12, 16, 20) }, 'l’image')),
    (t, r) => page(t.titre, say(t, 'veut un titre entouré, aux coins arrondis.'), h1(t.titre), p(t.p), st('h1', { padding: px(r, 12, 16, 20), 'border-radius': px(r, 10, 14, 18), ...bord(r) })),
  ],
  // Mise en page
  'html-4': [
    (t, r) => page(t.titre, say(t, 'veut un menu : les liens sont côte à côte.'), box('div', 'menu', L(t, r, 3).map((x) => link(x, '#' + id(x)))), flex('.menu', 'le menu', { gap: px(r, 12, 16, 20, 24) })),
    (t, r) => page(t.titre, say(t, 'veut des boutons côte à côte.'), h1(t.titre), box('div', 'actions', [button(t.btn), button(r.pick(['Plus tard', 'Partager', 'En savoir plus', 'Annuler']))]), flex('.actions', 'la boîte des boutons', { gap: px(r, 8, 12, 16, 20) })),
    (t, r) => page(t.titre, say(t, 'veut des petites cases colorées, alignées.'), cells('ligne', L(t, r, 3)), flex('.ligne', 'la ligne', { gap: px(r, 8, 10, 12, 16) }), st('b', { ...pal(r), padding: px(r, 8, 10, 12) })),
    (t, r) => page(t.titre, say(t, 'veut une image et son texte côte à côte.'), box('div', 'fiche', [img(t.img, t.alt), p(t.p)]), flex('.fiche', 'la fiche', { gap: px(r, 8, 12, 16, 20) }), st('.fiche', { background: pal(r).background }, 'la fiche')),
  ],
  'html-4b': [
    (t, r) => page(t.titre, say(t, 'veut une barre : le titre d’un côté, le bouton de l’autre.'), box('div', 'barre', [h2(t.titre), button(t.btn)]), flex('.barre', 'la barre', { 'justify-content': 'space-between' }), st('.barre', { ...pal(r), padding: px(r, 8, 12, 16) }, 'la barre')),
    (t, r) => page(t.titre, say(t, 'veut deux boutons au milieu de la ligne.'), h1(t.titre), box('div', 'actions', [button(t.btn), button(r.pick(['Plus tard', 'Partager', 'En savoir plus', 'Annuler']))]), flex('.actions', 'la boîte des boutons', { 'justify-content': 'center', gap: px(r, 8, 12, 16) })),
    (t, r) => page(t.titre, say(t, 'veut un menu poussé à la fin de la ligne.'), box('div', 'menu', L(t, r, 2).map((x) => link(x, '#' + id(x)))), flex('.menu', 'le menu', { 'justify-content': 'end', gap: px(r, 12, 16, 20) }), st('.menu', { background: pal(r).background }, 'le menu')),
    (t, r) => page(t.titre, say(t, 'veut trois cases, bien placées sur la ligne.'), cells('ligne', L(t, r, 3)), flex('.ligne', 'la ligne', { 'justify-content': r.pick(['center', 'space-between', 'end']) }), st('b', { ...pal(r), padding: px(r, 8, 10, 12) })),
  ],
  'html-4c': [
    (t, r) => page(t.titre, say(t, 'veut une pile de boutons.'), h1(t.titre), box('div', 'pile', L(t, r, 3).map(button)), flex('.pile', 'la pile', { 'flex-direction': 'column', gap: px(r, 8, 12, 16, 20) })),
    (t, r) => page(t.titre, say(t, 'veut un grand titre et un petit bouton, bien alignés.'), box('div', 'barre', [h1(t.titre), button(t.btn)]), flex('.barre', 'la barre', { 'align-items': 'center', gap: px(r, 12, 16, 20, 24) }), st('.barre', { background: pal(r).background }, 'la barre')),
    (t, r) => page(t.titre, say(t, 'veut une carte où tout est empilé.'), carte(h2(t.titre), p(t.p), button(t.btn)), flex('.carte', 'la carte', { 'flex-direction': 'column', gap: px(r, 8, 12, 16) }), st('.carte', { ...pal(r), padding: px(r, 12, 16, 20) }, 'la carte')),
    (t, r) => page(t.titre, say(t, 'veut une image et un texte alignés au milieu.'), box('div', 'fiche', [img(t.img, t.alt), p(t.p2)]), flex('.fiche', 'la fiche', { 'align-items': 'center', gap: px(r, 8, 12, 16, 20) }), st('.fiche', bord(r), 'la fiche')),
  ],
  'html-5': [
    (t, r) => page(t.titre, say(t, 'veut quatre cases rangées en quadrillage.'), cells('mur', t.l), grid('.mur', 2, px(r, 8, 10, 12, 16, 20), false), st('b', { ...pal(r), padding: px(r, 12, 16, 20) })),
    (t, r) => page(t.titre, say(t, 'veut trois colonnes égales.'), h1(t.titre), cells('mur', L(t, r, 3)), grid('.mur', 3, px(r, 6, 8, 10, 12), false), st('b', { background: pal(r).background })),
    (t, r) => { const k = r.pick([2, 3]), gap = px(r, 8, 12, 16); return page(t.titre, say(t, 'veut deux colonnes : une étroite et une plus large.'), cells('duo', L(t, r, 2)), rule('.duo', { display: 'grid', 'grid-template-columns': `1fr ${k}fr`, gap }, [G(`La boîte \`.duo\` : deux colonnes, la seconde ${k} fois plus large`, (c) => c.at(1000, () => { const l = c.cs(c.q('.duo'), 'grid-template-columns').split(' ').map(parseFloat); return c.cols('.duo') === 2 && Math.abs(l[1] / l[0] - k) < 0.06 })), G(`La boîte \`.duo\` : ${P.gap[0](gap)}`, (c) => P.gap[2](c, '.duo', gap))], ['Dans `.duo { }` : `display: grid`, puis `grid-template-columns` avec une taille en `fr` par colonne, puis `gap`.']), st('b', pal(r))) },
    (t, r) => page(t.titre, say(t, 'veut des boutons en quadrillage.'), h2(t.titre), box('div', 'mur', t.l.map(button)), grid('.mur', 2, px(r, 8, 12, 16), false), st('button', { padding: px(r, 12, 16, 20) })),
  ],
  'html-5b': [
    (t, r) => page(t.titre, say(t, 'veut un mur d’affiches, hautes comme au cinéma.'), cells('mur', [...t.l, 'Surprise', 'Bientôt'].slice(0, r.pick([3, 6]))), grid('.mur', 3, px(r, 6, 8, 10, 12)), ratio('b', 2, 3), st('b', pal(r))),
    (t, r) => page(t.titre, say(t, 'veut des carrés parfaits, comme des photos.'), cells('photos', t.l), grid('.photos', r.pick([2, 4]), px(r, 4, 6, 8)), ratio('b', 1, 1), st('b', { background: pal(r).background })),
    (t, r) => page(t.titre, say(t, 'veut quatre colonnes, sans les compter à la main.'), h1(t.titre), cells('mur', t.l), grid('.mur', 4, px(r, 4, 6, 8, 10)), st('b', { ...pal(r), 'border-radius': px(r, 6, 8, 12) })),
    (t, r) => page(t.titre, say(t, 'veut des cases larges, comme un écran de télé.'), cells('mur', t.l), grid('.mur', 2, px(r, 8, 12, 16)), ratio('b', 16, 9), st('b', pal(r))),
  ],
  'html-5c': [
    (t, r) => page(t.titre, say(t, 'veut une grande boîte d’accueil.'), box('div', 'accueil', [h1(t.titre), p(t.p)]), st('.accueil', { ...pal(r), 'min-height': r.pick([40, 50, 60, 70, 80]) + 'vh' }, 'la boîte d’accueil')),
    (t, r) => page(t.titre, say(t, 'veut un accueil haut, avec le contenu tout en bas.'), box('div', 'accueil', [h1(t.titre), button(t.btn)]), st('.accueil', { background: pal(r).background, 'min-height': r.pick([50, 60, 70]) + 'vh' }, 'la boîte d’accueil'), flex('.accueil', 'la boîte d’accueil', { 'flex-direction': 'column', 'justify-content': 'end' })),
    (t, r) => page(t.titre, say(t, 'veut son titre en plein milieu d’une grande boîte.'), box('div', 'accueil', [h1(t.titre)]), st('.accueil', { ...pal(r), 'min-height': r.pick([40, 50, 60, 100]) + 'vh' }, 'la boîte d’accueil'), flex('.accueil', 'la boîte d’accueil', { 'justify-content': 'center', 'align-items': 'center' })),
    (t, r) => page(t.titre, say(t, 'veut deux grandes boîtes l’une sous l’autre.'), ...L(t, r, 2).map((x, i) => one(i ? 'seconde' : 'premiere', x)), st('.premiere', { ...pal(r), 'min-height': r.pick([30, 40, 50]) + 'vh' }, 'la première boîte'), st('.seconde', { ...pal(r), 'min-height': r.pick([20, 30, 60]) + 'vh' }, 'la seconde boîte')),
  ],
  // Formulaires
  'html-6': [
    (t, r) => page(t.titre, say(t, 'veut une case pour écrire, avec un exemple.'), h1(t.titre), ask(r.pick(t.l))),
    (t, r) => page(t.titre, say(t, 'veut deux cases et un bouton.'), h2(t.titre), ...L(t, r, 2).map(ask), button(t.btn)),
    (t, r) => page(t.titre, say(t, 'veut une case de recherche confortable.'), ask(r.pick(t.l)), button('Chercher'), st('input', { padding: px(r, 10, 12, 14, 16), 'border-radius': px(r, 6, 8, 12) })),
    (t, r) => page(t.titre, say(t, 'veut une case et un bouton côte à côte.'), box('div', 'recherche', [ask(r.pick(t.l)), button('Chercher')]), flex('.recherche', 'la boîte de recherche', { gap: px(r, 8, 10, 12, 16) })),
  ],
  'html-6b': [
    (t, r) => page(t.titre, say(t, 'veut une case avec son texte relié.'), h1(t.titre), ...inputs(r, 1, ['text']).map((x) => field(...x)), button(t.btn)),
    (t, r) => page(t.titre, say(t, 'veut deux cases, chacune avec son texte.'), h2(t.titre), ...inputs(r, 2, ['text']).map((x) => field(...x))),
    (t, r) => page(t.titre, say(t, 'veut un texte bien visible devant sa case.'), h2(t.titre), ...inputs(r, 1, ['text']).map((x) => field(...x)), st('label', { ...ink(r), 'font-size': sizes(r) }, 'le texte de la case'), button(t.btn)),
    (t, r) => page(t.titre, say(t, 'veut des cases empilées dans une boîte.'), h1(t.titre), box('div', 'cases', inputs(r, 2, ['text']).map((x) => field(...x))), flex('.cases', 'la boîte', { 'flex-direction': 'column', gap: px(r, 8, 10, 12) })),
  ],
  'html-6c': [
    (t, r) => page(t.titre, say(t, 'veut que ses clients se connectent.'), h1(t.titre), ...inputs(r, 2, ['email', 'password']).map((x) => field(...x)), button('Entrer')),
    (t, r) => page(t.titre, say(t, 'veut un nom et un e-mail.'), h2(t.titre), ...inputs(r, 1, ['text']).map((x) => field(...x)), ...inputs(r, 1, ['email']).map((x) => field(...x)), button(t.btn)),
    (t, r) => page(t.titre, say(t, 'veut cacher un mot de passe pendant qu’on l’écrit.'), p(t.p), ...inputs(r, 1, ['password']).map((x) => field(...x)), button('Valider'), st('input', { padding: px(r, 8, 10, 12, 14), ...bord(r) })),
    (t, r) => page(t.titre, say(t, 'veut trois cases empilées dans une boîte.'), h2(t.titre), box('div', 'cases', [...inputs(r, 1, ['text']), ...inputs(r, 2, ['email', 'password'])].map((x) => field(...x))), flex('.cases', 'la boîte', { 'flex-direction': 'column', gap: px(r, 8, 10, 12) })),
  ],
  'html-6d': [
    (t, r) => page(t.titre, say(t, 'veut une date et un nombre.'), h1(t.titre), ...inputs(r, 1, ['date']).map((x) => field(...x)), ...inputs(r, 1, ['number']).map((x) => field(...x)), button(t.btn)),
    (t, r) => page(t.titre, say(t, 'veut un nom et une date.'), h2(t.titre), ...inputs(r, 1, ['text']).map((x) => field(...x)), ...inputs(r, 1, ['date']).map((x) => field(...x)), button(t.btn)),
    (t, r) => page(t.titre, say(t, 'veut savoir combien vous serez.'), p(t.p), ...inputs(r, 1, ['number']).map((x) => field(...x)), button(t.btn), st('button', { ...pal(r), padding: px(r, 10, 12, 16) })),
    (t, r) => page(t.titre, say(t, 'veut une réservation bien rangée.'), h1(t.titre), box('div', 'cases', [...inputs(r, 1, ['date']), ...inputs(r, 1, ['number'])].map((x) => field(...x))), flex('.cases', 'la boîte', { 'flex-direction': 'column', gap: px(r, 8, 10, 12) }), st('.cases', { background: pal(r).background, padding: px(r, 12, 16) }, 'la boîte')),
  ],
  'html-6e': [
    (t, r) => page(t.titre, say(t, 'veut savoir ce que tu préfères : trois cases à cocher.'), h1(t.titre), form(t, L(t, r, 3).map((x) => [id(x), x, 'checkbox']))),
    (t, r) => page(t.titre, say(t, 'veut un formulaire avec un nom et une case à cocher.'), form(t, [...inputs(r, 1, ['text']), ...inputs(r, 1, ['checkbox'])])),
    (t, r) => page(t.titre, say(t, 'veut un formulaire posé sur un fond coloré.'), form(t, [...inputs(r, 1, ['email']), ...inputs(r, 1, ['checkbox'])]), st('form', { background: pal(r).background, padding: px(r, 12, 16, 20, 24) })),
    (t, r) => page(t.titre, say(t, 'veut réserver : une date, et une case à cocher.'), h2(t.titre), form(t, [...inputs(r, 1, ['date']), ...inputs(r, 1, ['checkbox'])]), st('form', { padding: px(r, 12, 16, 20), ...bord(r) })),
  ],
  // La structure d'une page
  'html-7': [
    (t) => page(t.titre, say(t, 'veut un haut de page et un milieu.'), top({ ...h1(t.titre), txt: t.titre }), main([p(t.p), button(t.btn)])),
    (t, r) => page(t.titre, say(t, 'veut un haut de page en couleur.'), top({ ...h1(t.titre), txt: t.titre }), main([h2(r.pick(t.l)), p(t.p2)]), st('header', { ...pal(r), padding: px(r, 12, 16, 20) })),
    (t, r) => page(t.titre, say(t, 'veut un milieu bien visible, avec une liste.'), top({ ...h1(t.titre), txt: t.titre }), main([ul(L(t, r, 3))]), st('main', { background: pal(r).background, padding: px(r, 12, 16, 20) })),
    (t, r) => page(t.titre, say(t, 'veut deux zones de couleurs différentes.'), top({ ...h2(t.titre), txt: t.titre }), main([p(t.p)]), st('header', pal(r)), st('main', pal(r))),
  ],
  'html-7b': [
    (t, r) => page(t.titre, say(t, 'veut un menu en haut et une phrase tout en bas.'), nav(L(t, r, 2)), main([h1(t.titre)]), footer(t.p2)),
    (t, r) => page(t.titre, say(t, 'veut un menu bien aligné.'), nav(L(t, r, 3)), main([h1(t.titre)]), footer(t.p2), flex('nav', 'le menu', { 'justify-content': r.pick(['space-between', 'center', 'end']), gap: px(r, 12, 16, 20) })),
    (t, r) => page(t.titre, say(t, 'veut un bas de page en couleur.'), nav(L(t, r, 2)), main([p(t.p)]), footer(t.titre), st('footer', { ...pal(r), padding: px(r, 12, 16, 20) })),
    (t, r) => page(t.titre, say(t, 'veut un menu en couleur, au-dessus d’une image.'), nav(L(t, r, 3)), main([img(t.img, t.alt)]), footer(t.p2), st('nav', { background: pal(r).background, padding: px(r, 12, 16, 20) })),
  ],
  'html-7c': [
    (t, r) => page(t.titre, say(t, 'veut deux parties dans sa page.'), main([h1(t.titre), parts(L(t, r, 2))]), st('section', { ...pal(r), padding: px(r, 12, 16, 20) })),
    (t, r) => page(t.titre, say(t, 'veut trois fiches.'), main([h1(t.titre), articles(L(t, r, 3))]), st('article', { ...pal(r), padding: px(r, 10, 12, 16), margin: px(r, 6, 8, 10) })),
    (t, r) => page(t.titre, say(t, 'veut une partie qui contient deux fiches.'), main([box('section', '', [h2(t.titre), articles(L(t, r, 2))], 'Une partie `section`')]), st('section', { background: pal(r).background }), st('article', { ...pal(r), margin: px(r, 6, 8, 10, 12) })),
    (t, r) => page(t.titre, say(t, 'veut des fiches côte à côte.'), box('section', 'films', [articles(L(t, r, 3))], 'Une partie `section`'), flex('.films', 'la partie', { gap: px(r, 8, 12, 16) }), st('article', { background: pal(r).background, padding: px(r, 8, 12, 16) })),
  ],
  'html-7d': [
    (t, r) => { const l = L(t, r, 2); return page(t.titre, say(t, 'veut deux liens qui sautent dans la page.'), ...l.map(jump), parts(l, true)) },
    (t, r) => { const l = L(t, r, 2); return page(t.titre, say(t, 'veut un menu qui mène à deux parties.'), nav(l), main([zones(l)])) },
    (t, r) => { const [x] = L(t, r, 1); return page(t.titre, say(t, 'veut un lien qui descend tout en bas.'), h1(t.titre), jump(x), p(t.p), parts([x], true), st('section', { ...pal(r), 'min-height': r.pick([40, 50, 60, 80]) + 'vh' })) },
    (t, r) => { const l = L(t, r, 3); return page(t.titre, say(t, 'veut un sommaire avec trois endroits.'), nav(l), flex('nav', 'le menu', { gap: px(r, 12, 16, 20) }), main([zones(l)])) },
  ],
  // Tous les écrans
  'html-8': [
    (t, r) => { const a = pal(r).background, b = r.pick(palettes.map((x) => x[0]).filter((x) => x !== a)); return page(t.titre, say(t, 'veut une autre couleur de page sur grand écran.'), h1(t.titre), st('body', { background: a }), wide('body', 'toute la page', r.pick([600, 700, 800]), { background: b })) },
    (t, r) => page(t.titre, say(t, 'veut une grille qui s’élargit sur ordinateur.'), cells('mur', t.l), grid('.mur', 2, px(r, 8, 12, 16)), wider('.mur', 4, r.pick([600, 640, 700, 760])), st('b', pal(r))),
    (t, r) => page(t.titre, say(t, 'veut un titre plus grand sur ordinateur.'), h1(t.titre), p(t.p), st('h1', { 'font-size': px(r, 28, 30, 34, 36) }), wide('h1', 'le titre', r.pick([600, 700, 800]), { 'font-size': px(r, 48, 56, 60, 64, 72) })),
    (t, r) => page(t.titre, say(t, 'veut une carte plus aérée sur grand écran.'), carte(h2(t.titre), p(t.p2)), st('.carte', { background: pal(r).background, padding: px(r, 8, 12) }, 'la carte'), wide('.carte', 'la carte', r.pick([600, 700, 800]), { padding: px(r, 24, 32, 40, 48) })),
  ],
  'html-8b': [
    (t, r) => page(t.titre, say(t, 'veut cacher un texte sur téléphone.'), h1(t.titre), note('detail', t.p2), wide('.detail', 'le texte détail', r.pick([500, 600, 700]), { display: 'none' }, 'max')),
    (t, r) => page(t.titre, say(t, 'veut cacher un message, sans l’effacer du code.'), h1(t.titre), note('secret', t.p2), p(t.p), hide('.secret', 'le message')),
    (t, r) => page(t.titre, say(t, 'veut une autre couleur sur les petits écrans.'), h1(t.titre), p(t.p), wide('body', 'toute la page', r.pick([500, 600, 700]), pal(r), 'max')),
    (t, r) => page(t.titre, say(t, 'veut un message pour téléphone seulement.'), h1(t.titre), note('mobile', r.pick(['Glisse vers le bas', 'Tourne ton téléphone', 'Touche un bouton'])), wide('.mobile', 'le message', r.pick([600, 700, 800]), { display: 'none' }), button(t.btn)),
  ],
  'html-8c': [
    (t, r) => page(t.titre, say(t, 'veut un titre qui grandit avec l’écran, avec des limites.'), h1(t.titre), clamp('h1', r.pick([24, 28, 32]), r.pick([7, 8, 9, 10]), r.pick([60, 72, 80])), p(t.p)),
    (t, r) => { const v = r.pick([6, 8, 10, 12, 14]); return page(t.titre, say(t, 'veut un titre mesuré sur l’écran.'), h1(t.titre), p(t.p2), rule('h1', { 'font-size': `${v}vw` }, [G(`Le titre : ${v} % de la largeur de l’écran (\`vw\`)`, (c) => [300, 1000].every((w) => c.at(w, () => Math.abs(parseFloat(c.cs(c.q('h1'), 'font-size')) - (w * v) / 100) < 1)))], ['`vw` est une part de la largeur de l’écran : `10vw`, c’est 10 %.'])) },
    (t, r) => page(t.titre, say(t, 'veut un petit titre souple, sur un fond coloré.'), carte(h2(t.titre), p(t.p)), st('.carte', { background: pal(r).background, padding: px(r, 12, 16, 20) }, 'la carte'), clamp('h2', r.pick([20, 22, 24]), r.pick([5, 6, 7]), r.pick([40, 48, 56]))),
  ],
  'html-9': [
    (t, r) => page(t.titre, say(t, 'veut une grille qui compte ses colonnes toute seule.'), cells('mur', t.l), autofit('.mur', r.pick([90, 100, 110, 120, 140, 150]), px(r, 8, 10, 12, 16)), st('b', pal(r))),
    (t, r) => { const a = r.pick([120, 140, 150, 160, 180]), b = r.pick([50, 60, 70, 80]); return page(t.titre, say(t, 'veut une grande colonne souple et une petite colonne fixe.'), cells('duo', L(t, r, 2)), rule('.duo', { display: 'grid', 'grid-template-columns': `minmax(${a}px, 1fr) ${b}px` }, [G(`La boîte \`.duo\` : une première colonne d’au moins ${a}px, qui prend la place libre`, (c) => { const w = (x) => c.at(x, () => c.cs(c.q('.duo'), 'grid-template-columns').split(' ').map(parseFloat)); return c.cols('.duo') === 2 && Math.abs(w(100)[0] - a) < 1 && w(900)[0] > 700 }), G(`La boîte \`.duo\` : une seconde colonne de ${b}px`, (c) => Math.abs(parseFloat(c.cs(c.q('.duo'), 'grid-template-columns').split(' ')[1]) - b) < 1)], ['`minmax(…, 1fr)` donne la plus petite largeur, puis la part de place libre. Écris ensuite la seconde colonne.']), st('b', pal(r))) },
    (t, r) => page(t.titre, say(t, 'veut un mur d’affiches automatique.'), h1(t.titre), cells('mur', [...t.l, 'Surprise']), autofit('.mur', r.pick([90, 100, 120]), px(r, 6, 8, 12)), ratio('b', ...r.pick([[2, 3], [1, 1], [3, 4]])), st('b', { background: pal(r).background })),
    (t, r) => page(t.titre, say(t, 'veut des fiches qui se rangent toutes seules.'), main([{ ...cells('mur', t.l, 'article') }]), autofit('.mur', r.pick([120, 130, 160]), px(r, 10, 12, 14)), st('article', { ...pal(r), padding: px(r, 12, 16, 20) })),
  ],
  'html-9b': [
    (t, r) => page(t.titre, say(t, 'veut une carte qui s’adapte à la place qu’on lui donne.'), box('div', 'zone', [box('div', 'carte', [h2(t.titre), p(t.p)])]), contain('.zone', '.carte', r.pick([200, 250, 280, 300, 320])), st('.carte', { background: pal(r).background }, 'la carte')),
    (t, r) => page(t.titre, say(t, 'veut une image et son texte, en ligne s’il y a la place.'), box('div', 'zone', [box('div', 'carte', [img(t.img, t.alt), p(t.p2)])]), contain('.zone', '.carte', r.pick([220, 260, 300, 340])), st('.carte', { padding: px(r, 12, 16, 20) }, 'la carte')),
    (t, r) => page(t.titre, say(t, 'veut deux boutons côte à côte, si la boîte est assez large.'), box('div', 'zone', [box('div', 'carte', [button(t.btn), button('Partager')])]), contain('.zone', '.carte', r.pick([200, 240, 280, 320])), st('.zone', { background: pal(r).background }, 'la zone')),
  ],
  // Mouvement
  'html-10': [
    (t, r) => page(t.titre, say(t, 'veut ranger sa couleur à un seul endroit.'), h1(t.titre), p(t.p), onevar(r.pick(['accent', 'marque', 'vedette']), r.pick(INK), [['h1', 'color']])),
    (t, r) => page(t.titre, say(t, 'veut la même couleur pour le titre et le bouton.'), h1(t.titre), button(t.btn), onevar(r.pick(['accent', 'marque', 'vedette']), r.pick(['gold', 'orange', 'tomato', 'turquoise', 'skyblue', 'pink']), [['h1', 'color'], ['button', 'background']])),
    (t, r) => page(t.titre, say(t, 'veut deux couleurs rangées, pour toute la page.'), h1(t.titre), p(t.p), vars(r.pick([['fond', 'texte'], ['page', 'encre'], ['mur', 'lettres']]), 'body', 'toute la page', r)),
    (t, r) => page(t.titre, say(t, 'veut une carte aux couleurs de la maison.'), carte(h2(t.titre), p(t.p2)), vars(r.pick([['fond', 'texte'], ['decor', 'encre']]), '.carte', 'la carte', r)),
  ],
  'html-10b': [
    (t, r) => { const [a, b] = r.some(CLAIR, 2); return page(t.titre, say(t, 'veut un bouton qui change quand la souris passe dessus.'), h1(t.titre), button(t.btn), st('button', { background: a, padding: px(r, 12, 16, 20) }), state('button', 'le bouton', 'hover', { background: b })) },
    (t, r) => { const [a, b] = r.some(CLAIR, 2); return page(t.titre, say(t, 'veut un bouton qui réagit quand on appuie.'), p(t.p), button(t.btn), st('button', { background: a, padding: px(r, 12, 16, 20) }), state('button', 'le bouton', 'active', { background: b })) },
    (t, r) => { const [a, b, c] = r.some(CLAIR, 3); return page(t.titre, say(t, 'veut un bouton à trois couleurs : au repos, souris dessus, appuyé.'), button(t.btn), st('button', { background: a }), state('button', 'le bouton', 'hover', { background: b }), state('button', 'le bouton', 'active', { background: c })) },
    (t, r) => page(t.titre, say(t, 'veut une carte qui s’éclaire sous la souris.'), carte(h2(t.titre), p(t.p2)), st('.carte', { background: 'lightgray', padding: px(r, 12, 16, 20) }, 'la carte'), state('.carte', 'la carte', 'hover', { background: r.pick(CLAIR) })),
  ],
  'html-10c': [
    (t, r) => page(t.titre, say(t, 'veut une photo un peu penchée.'), one('photo', t.titre), st('.photo', { ...pal(r), margin: '30px', transform: `rotate(${r.pick([-12, -8, -6, -5, -4, -3, 3, 4, 5, 6, 8, 12])}deg)` }, 'la photo')),
    (t, r) => page(t.titre, say(t, 'veut une carte plus petite, sans bouger le reste.'), h1(t.titre), one('carte', t.p), p(t.p2), st('.carte', { background: pal(r).background, transform: `scale(${r.pick([0.5, 0.6, 0.7, 0.75, 0.8, 0.9])})` }, 'la carte')),
    (t, r) => page(t.titre, say(t, 'veut un bouton qui grossit sous la souris.'), h2(t.titre), button(t.btn), st('button', { margin: '30px', ...pal(r) }), state('button', 'le bouton', 'hover', { transform: `scale(${r.pick([1.1, 1.2, 1.3, 1.5])})` })),
    (t, r) => page(t.titre, say(t, 'veut un bouton qui penche quand on appuie.'), p(t.p), button(t.btn), st('button', { background: pal(r).background }), state('button', 'le bouton', 'active', { transform: `rotate(${r.pick([-10, -6, -4, 4, 6, 10])}deg)` })),
  ],
  'html-10d': [
    (t, r) => page(t.titre, say(t, 'veut un bouton qui rétrécit en douceur.'), h1(t.titre), button(t.btn), slide('button', 'le bouton', 'transform', r.pick([0.2, 0.3, 0.4, 0.5])), state('button', 'le bouton', 'active', { transform: `scale(${r.pick([0.8, 0.85, 0.9, 0.95])})` })),
    (t, r) => page(t.titre, say(t, 'veut une carte à moitié effacée.'), one('ancien', t.p2), p(t.p), st('.ancien', { ...pal(r), opacity: r.pick([0.3, 0.4, 0.5, 0.6, 0.7]) }, 'la boîte')),
    (t, r) => page(t.titre, say(t, 'veut une boîte qui devient nette sous la souris, doucement.'), one('photo', t.titre), st('.photo', { background: pal(r).background, opacity: r.pick([0.3, 0.4, 0.5, 0.6]) }, 'la photo'), slide('.photo', 'la photo', 'opacity', r.pick([0.3, 0.5, 0.8, 1])), state('.photo', 'la photo', 'hover', { opacity: 1 })),
    (t, r) => { const [a, b] = r.some(CLAIR, 2); return page(t.titre, say(t, 'veut un bouton qui change de couleur en douceur.'), button(t.btn), st('button', { background: a }), slide('button', 'le bouton', 'background-color', r.pick([0.3, 0.5, 0.8, 1])), state('button', 'le bouton', 'hover', { background: b })) },
  ],
  'html-10e': [
    (t, r) => anim(t, r, 'veut une carte qui apparaît doucement.', (n) => [carte(h2(t.titre), p(t.p)), st('.carte', { background: pal(r).background }, 'la carte'), story(n, 0, 1), play('.carte', 'la carte', n, r.pick([0.5, 1, 1.5, 2, 3]))]),
    (t, r) => anim(t, r, 'veut un titre qui arrive petit à petit.', (n) => [h1(t.titre), p(t.p2), st('h1', ink(r)), story(n, r.pick([0, 0.1, 0.2]), 1), play('h1', 'le titre', n, r.pick([0.5, 1, 2, 3]))]),
    (t, r) => anim(t, r, 'veut une image qui se dévoile.', (n) => [img(t.img, t.alt), p(t.p), story(n, r.pick([0, 0.2, 0.3]), 1), play('img', 'l’image', n, r.pick([1, 1.5, 2, 3]))]),
  ],
  'html-10f': [
    (t, r) => anim(t, r, 'veut un voyant qui clignote sans fin.', (n) => [one('voyant', r.pick(['En direct', 'Ouvert', 'Nouveau', 'Bientôt'])), h1(t.titre), st('.voyant', pal(r), 'le voyant'), story(n, 1, r.pick([0.2, 0.3, 0.4])), play('.voyant', 'le voyant', n, r.pick([1, 1.5, 2]), true), calm('.voyant')], ['pulse', 'clignote', 'bat']),
    (t, r) => anim(t, r, 'veut un bouton qui attire l’œil, sans gêner personne.', (n) => [p(t.p), button(t.btn), story(n, 1, r.pick([0.4, 0.5, 0.6, 0.7])), play('button', 'le bouton', n, r.pick([1, 2, 3]), true), calm('button')], ['pulse', 'respire', 'appelle']),
    (t, r) => anim(t, r, 'veut une carte qui apparaît, sauf si le mouvement gêne.', (n) => [carte(h2(t.titre), p(t.p2)), st('.carte', { background: pal(r).background }, 'la carte'), story(n, 0, 1), play('.carte', 'la carte', n, r.pick([0.5, 1, 2])), calm('.carte')]),
  ],
  // CSS moderne
  'html-11': [
    (t, r) => page(t.titre, say(t, 'veut une carte, avec ses règles au même endroit.'), carte(h2(t.titre), p(t.p)), nestKid('.carte', 'la carte', { background: r.pick(SOMBRE) }, 'h2', 'le petit titre dans la carte', { color: r.pick(['gold', 'pink', 'skyblue', 'white', 'turquoise', 'khaki']) })),
    (t, r) => { const [a, b] = r.some(CLAIR, 2); return page(t.titre, say(t, 'veut une carte qui change sous la souris, en une seule règle.'), carte(h2(t.titre), p(t.p2)), nestHover('.carte', 'la carte', { background: a, padding: px(r, 12, 16, 20) }, { background: b })) },
    (t, r) => page(t.titre, say(t, 'veut une carte avec un bouton coloré dedans.'), carte(p(t.p), button(t.btn)), nestKid('.carte', 'la carte', { padding: px(r, 12, 16, 20) }, 'button', 'le bouton dans la carte', pal(r))),
  ],
  'html-11b': [
    (t, r) => page(t.titre, say(t, 'veut des lignes à cocher qui changent de couleur.'), h2(t.titre), choices(L(t, r, 3)), checked(r.pick(CLAIR))),
    (t, r) => page(t.titre, say(t, 'veut une seule grande ligne à cocher.'), choices(L(t, r, 1)), st('.choix', { background: 'lightgray', padding: px(r, 12, 16, 20) }, 'la ligne'), checked(r.pick(CLAIR))),
    (t, r) => { const k = r.pick(CLAIR); return page(t.titre, say(t, 'veut deux fiches. Seule celle qui a une image change de couleur.'), box('div', 'fiche', [img(t.img, t.alt)]), { html: `<div class="fiche">\n  <p>${t.p}</p>\n</div>`, goals: [G(`Une deuxième boîte \`div\` de classe \`fiche\`, sans image, avec un \`p\` : « ${t.p} »`, (c) => c.all('div.fiche').some((e) => !e.querySelector('img') && own(e).includes(flat(t.p))))], steps: ['Fais deux boîtes `<div class="fiche">` : une avec l’image, une avec le texte.'] }, rule('.fiche:has(img)', { background: k }, [G(`La fiche qui contient l’image : fond ${COL[k]} (\`${k}\`), et pas l’autre`, (c) => c.all('.fiche').length === 2 && c.all('.fiche').every((e) => (c.cs(e, 'background-color') === c.color(k)) === !!e.querySelector('img')) && /:has\(/.test(c.css))], ['`.fiche:has(img) { }` vise la fiche qui contient une image.'])) },
    (t, r) => { const k = r.pick([1.5, 2, 2.5, 3]); return page(t.titre, say(t, 'veut des cases qui grossissent quand on les coche.'), choices(L(t, r, 2)), st('input', { margin: '20px' }), rule('input:checked', { transform: `scale(${k})` }, [G(`Une case cochée : ${P.transform[0](`scale(${k})`)}`, (c) => c.still(() => c.every('input', (e) => { e.checked = false; const off = c.sameShape(c.cs(e, 'transform'), `scale(${k})`); e.checked = true; const on = c.sameShape(c.cs(e, 'transform'), `scale(${k})`); e.checked = false; return on && !off })))], ['`input:checked { }` vise la case quand elle est cochée. `transform: scale( )` la grossit.'])) },
  ],
  'html-11c': [
    (t, r) => sauf(t, r, 'veut trois cartes. Une seule reste grise.', 'vue', 'background', 'lightgray', r.pick(CLAIR)),
    (t, r) => sauf(t, r, 'veut mettre en couleur tout ce qui n’est pas fini.', 'finie', 'color', 'gray', r.pick(['red', 'blue', 'green', 'purple', 'crimson', 'teal'])),
  ],
  'html-11d': [
    (t, r) => { const [a, b] = r.some(CLAIR, 2); return page(t.titre, say(t, 'veut un bouton spécial parmi les autres.'), special(t, r, 'btn'), st('.btn', { background: a }, 'le bouton ordinaire', '.btn:not(#ok)'), idRule('ok', 'le bouton spécial', { background: b })) },
    (t, r) => page(t.titre, say(t, 'veut un seul texte en couleur, choisi par son nom unique.'), h1(t.titre), { html: `<p id="important">${t.p}</p>`, goals: [G(`Un texte \`p\` avec \`id="important"\` : « ${t.p} »`, (c) => c.has('p#important', t.p))], steps: ['Donne un nom unique au texte : `<p id="important">`.'] }, p(t.p2), idRule('important', 'le texte important', { ...pal(r), padding: px(r, 8, 12, 16) })),
    (t, r) => page(t.titre, say(t, 'veut une boîte unique, plus visible que les autres.'), special(t, r, 'carte'), st('.carte', { background: 'lightgray' }, 'la carte ordinaire', '.carte:not(#ok)'), idRule('ok', 'la carte spéciale', pal(r))),
  ],
}
// Les projets de fin de chapitre : ils mélangent ce que le chapitre a montré.
Object.assign(recipes, {
  'html/pages': [
    (t, r) => page(t.titre, say(t, 'veut sa page complète, sans décoration pour l’instant.'), h1(t.titre), fat(t.p), img(t.img, t.alt), ul(L(t, r, 3)), link(t.btn, site(t))),
    (t, r) => page(t.titre, say(t, 'veut une affiche à lire : une image, deux phrases, une liste et un bouton.'), img(t.img, t.alt), h1(t.titre), p(t.p), fat(t.p2), ul(t.l), button(t.btn)),
    (t, r) => page(t.titre, say(t, 'veut une page avec deux liens et un bouton.'), h1(t.titre), fat(t.p), ...L(t, r, 2).map((x) => link(x, '#' + id(x))), img(t.img, t.alt), button(t.btn)),
  ],
  'html/boites': [
    (t, r) => page(t.titre, say(t, 'veut une page à ses couleurs, avec une carte.'), st('body', pal(r)), h1(t.titre), carte(h2(r.pick(t.l)), p(t.p)), st('.carte', { ...pal(r), padding: px(r, 12, 16, 20, 24), 'border-radius': px(r, 8, 12, 16, 20) }, 'la carte'), button(t.btn), st('button', { 'font-size': sizes(r), ...bord(r) })),
    (t, r) => page(t.titre, say(t, 'veut une fiche avec une image, et un grand titre.'), h1(t.titre), st('h1', { color: r.pick(INK), ...big(r) }), box('div', 'fiche', [img(t.img, t.alt), p(t.p2)]), st('.fiche', { background: pal(r).background, padding: px(r, 12, 16, 20), margin: px(r, 8, 12, 16), ...bord(r) }, 'la fiche'), st('img', { 'border-radius': px(r, 8, 12, 16) }, 'l’image')),
    (t, r) => { const [a, b] = L(t, r, 2); return page(t.titre, say(t, 'veut deux cartes différentes sous un titre coloré.'), h1(t.titre), st('h1', { ...pal(r), padding: px(r, 12, 16, 20) }), one('premiere', a), one('seconde', b), st('.premiere', { ...pal(r), padding: px(r, 12, 16), 'border-radius': px(r, 8, 12, 16) }, 'la première boîte'), st('.seconde', { padding: px(r, 12, 16), margin: px(r, 8, 12), ...bord(r) }, 'la seconde boîte')) },
  ],
  'html/placer': [
    (t, r) => page(t.titre, say(t, 'veut une barre en haut et une grille en dessous.'), box('div', 'barre', [h2(t.titre), button(t.btn)]), flex('.barre', 'la barre', { 'justify-content': 'space-between', 'align-items': 'center' }), st('.barre', pal(r), 'la barre'), cells('mur', t.l), grid('.mur', 2, px(r, 8, 12, 16)), st('b', { ...pal(r), padding: px(r, 12, 16, 20) })),
    (t, r) => page(t.titre, say(t, 'veut un grand accueil, puis un mur d’affiches.'), box('div', 'accueil', [h1(t.titre), p(t.p)]), st('.accueil', { ...pal(r), 'min-height': r.pick([40, 50, 60]) + 'vh' }, 'la boîte d’accueil'), flex('.accueil', 'la boîte d’accueil', { 'flex-direction': 'column', 'justify-content': 'end' }), cells('mur', [...t.l, 'Surprise', 'Bientôt']), grid('.mur', 3, px(r, 6, 8, 12)), ratio('b', 2, 3), st('b', { background: pal(r).background })),
    (t, r) => page(t.titre, say(t, 'veut un menu au milieu, puis des photos carrées.'), box('div', 'menu', L(t, r, 3).map(button)), flex('.menu', 'le menu', { 'justify-content': 'center', gap: px(r, 8, 12, 16) }), h1(t.titre), cells('photos', t.l), grid('.photos', r.pick([2, 4]), px(r, 4, 6, 8)), ratio('b', 1, 1), st('b', { ...pal(r), 'border-radius': px(r, 6, 8, 12) })),
  ],
  'html/formulaires': [
    (t, r) => page(t.titre, say(t, 'veut un formulaire d’inscription complet.'), h1(t.titre), form(t, [...inputs(r, 1, ['text']), ...inputs(r, 2, ['email', 'password']), ...inputs(r, 1, ['checkbox'])]), flex('form', 'le formulaire', { 'flex-direction': 'column', gap: px(r, 8, 10, 12) }), st('button', { ...pal(r), padding: px(r, 12, 16) })),
    (t, r) => page(t.titre, say(t, 'veut un formulaire de réservation.'), h1(t.titre), p(t.p), form(t, [...inputs(r, 1, ['text']), ...inputs(r, 1, ['date']), ...inputs(r, 1, ['number']), ...inputs(r, 1, ['checkbox'])]), st('form', { background: pal(r).background, padding: px(r, 12, 16, 20), 'border-radius': px(r, 8, 12, 16) }), st('input', { padding: px(r, 6, 8, 10) }, 'chaque case où l’on écrit', 'input:not([type=checkbox])')),
  ],
  'html/structure': [
    (t, r) => { const l = L(t, r, 2); return page(t.titre, say(t, 'veut une page complète, avec un menu qui marche.'), nav(l), flex('nav', 'le menu', { 'justify-content': r.pick(['center', 'space-between', 'end']), gap: px(r, 12, 16, 20) }), st('header', { background: pal(r).background, padding: px(r, 12, 16) }), main([h1(t.titre), zones(l)]), st('section', { ...pal(r), padding: px(r, 12, 16, 20) }), footer(t.p2)) },
    (t, r) => { const l = L(t, r, 2); return page(t.titre, say(t, 'veut un menu, des fiches et un formulaire.'), nav(l), main([h1(t.titre), zones(l), articles(t.l), form(t, inputs(r, 2, ['text', 'email', 'date']))]), st('article', { ...pal(r), padding: px(r, 8, 12), margin: px(r, 6, 8) }), footer(t.titre), st('footer', pal(r))) },
  ],
  'html/ecrans': [
    (t, r) => page(t.titre, say(t, 'veut un site qui va du téléphone au grand écran.'), nav(L(t, r, 3)), main([h1(t.titre), note('detail', t.p2), cells('mur', t.l, 'article')]), clamp('h1', r.pick([28, 32]), r.pick([8, 9]), r.pick([64, 72])), wide('.detail', 'le texte détail', r.pick([500, 600]), { display: 'none' }, 'max'), grid('.mur', 2, px(r, 8, 12, 16)), wider('.mur', 4, r.pick([700, 760, 800])), st('article', { ...pal(r), padding: px(r, 12, 16) }), footer(t.p)),
    (t, r) => page(t.titre, say(t, 'veut une fiche souple et un mur automatique.'), h1(t.titre), clamp('h1', r.pick([24, 30]), r.pick([7, 8]), r.pick([56, 60])), box('div', 'zone', [box('div', 'carte', [img(t.img, t.alt), p(t.p)])]), contain('.zone', '.carte', r.pick([260, 300, 320])), cells('mur', t.l), autofit('.mur', r.pick([110, 120, 140]), px(r, 8, 12)), ratio('b', 2, 3), st('b', pal(r))),
  ],
  'html/mouvement': [
    (t, r) => anim(t, r, 'veut une carte vivante, à ses couleurs.', (n) => [carte(h2(t.titre), p(t.p), button(t.btn)), vars(['fond', 'texte'], '.carte', 'la carte', r), story(n, 0, 1), play('.carte', 'la carte', n, r.pick([0.5, 1, 2])), calm('.carte'), slide('button', 'le bouton', 'transform', r.pick([0.2, 0.3])), state('button', 'le bouton', 'active', { transform: `scale(${r.pick([0.8, 0.9, 0.95])})` })]),
    (t, r) => anim(t, r, 'veut un voyant qui bat et une photo qui se redresse sous la souris.', (n) => [one('voyant', 'En direct'), onevar('accent', r.pick(CLAIR), [['h1', 'background']]), h1(t.titre), story(n, 1, r.pick([0.2, 0.4])), play('.voyant', 'le voyant', n, r.pick([1, 2]), true), calm('.voyant'), one('photo', t.p2), st('.photo', { ...pal(r), margin: '30px', transform: `rotate(${r.pick([-6, -4, 4, 6])}deg)` }, 'la photo'), slide('.photo', 'la photo', 'transform', r.pick([0.3, 0.5])), state('.photo', 'la photo', 'hover', { transform: 'rotate(0deg)' })], ['pulse', 'clignote', 'bat']),
  ],
  'html/moderne': [
    (t, r) => page(t.titre, say(t, 'veut une liste à cocher et une carte bien rangée.'), carte(h2(t.titre), p(t.p)), nestKid('.carte', 'la carte', { background: r.pick(SOMBRE), padding: px(r, 12, 16, 20) }, 'h2', 'le petit titre dans la carte', { color: r.pick(['gold', 'pink', 'skyblue', 'white']) }), choices(L(t, r, 3)), checked(r.pick(CLAIR)), { html: `<button id="ok">${t.btn}</button>`, goals: [G(`Un bouton avec \`id="ok"\` : « ${t.btn} »`, (c) => c.has('button#ok', t.btn))], steps: ['Le bouton porte un nom unique : `<button id="ok">`.'] }, idRule('ok', 'ce bouton', pal(r))),
    (t, r) => { const x = sauf(t, r, 'veut des cartes à trier, et une liste à cocher.', 'vue', 'background', 'lightgray', r.pick(CLAIR), [h1(t.titre), choices(['Tout voir', 'Me prévenir']), st('.choix', { padding: px(r, 8, 12, 16) }, 'chaque ligne à cocher'), checked(r.pick(CLAIR))]); return x },
  ],
  'html/projet': [
    (t, r) => page(t.titre, say(t, 'veut son grand site. Tu as tout appris pour le faire.'), vars(['fond', 'texte'], 'body', 'toute la page', r), nav(L(t, r, 3)), flex('nav', 'le menu', { 'justify-content': 'space-between' }), main([h1(t.titre), p(t.p), button(t.btn), cells('mur', t.l, 'article')]), clamp('h1', r.pick([32, 36]), r.pick([9, 10]), r.pick([72, 80, 96])), slide('button', 'le bouton', 'transform', r.pick([0.2, 0.3])), state('button', 'le bouton', 'active', { transform: `scale(${r.pick([0.9, 0.94])})` }), autofit('.mur', r.pick([120, 130, 140]), px(r, 10, 12, 16)), ratio('article', 2, 3), st('article', { ...pal(r), 'border-radius': px(r, 8, 12, 16) }), footer(t.p2)),
    (t, r) => anim(t, r, 'veut un site complet, avec un formulaire.', (n) => [vars(['page', 'encre'], 'body', 'toute la page', r), nav(L(t, r, 2)), main([carte(h1(t.titre), p(t.p)), form(t, [...inputs(r, 1, ['text']), ...inputs(r, 1, ['email', 'date'])])]), st('.carte', { ...pal(r), padding: px(r, 16, 20, 24), 'border-radius': px(r, 12, 16, 20) }, 'la carte'), story(n, 0, 1), play('.carte', 'la carte', n, r.pick([0.5, 1, 2])), calm('.carte'), clamp('h1', r.pick([30, 34]), 8, r.pick([64, 72])), flex('form', 'le formulaire', { 'flex-direction': 'column', gap: px(r, 8, 12) }), footer(t.p2)]),
  ],
})

export { G, P, cap, own, COL, st, pal, px, look, bord, INK, h1, h2, p, ul, link, img, button, pad, list, box, cells, rule, page, flex, grid, wider, FIELDS, field, form, id, nav, zones, main, footer, articles, vars, state, slide, story, play, calm, L, one, note, carte, order, say, CLAIR, SOMBRE, inputs }
