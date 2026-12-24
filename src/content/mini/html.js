// Mini-projets HTML et CSS. Chaque recette reçoit un client (t) et des tirages (r), et rend une commande complète.
// Une pièce = { html, css, goals, steps }. `page` les assemble, avec la solution.
import { palettes } from './themes.js'
import { flat } from '../../run/page.js'

const G = (say, ok) => ({ say, ok })
const cap = (s) => s[0].toUpperCase() + s.slice(1)
const own = (e) => flat(e.textContent)
const COL = Object.fromEntries(palettes.flatMap(([a, b, c, d]) => [[a, b], [c, d]]))
// Chaque réglage : la demande, l'indice, et ce qu'on regarde dans la page.
const P = {
  color: [(v) => `texte ${COL[v]} (\`${v}\`)`, '`color` règle la couleur du texte.', (c, s, v) => c.is(s, 'color', c.color(v))],
  background: [(v) => `fond ${COL[v]} (\`${v}\`)`, '`background` règle la couleur du fond.', (c, s, v) => c.is(s, 'background-color', c.color(v))],
  padding: [(v) => `${v} d’espace à l’intérieur`, '`padding` met de l’espace à l’intérieur.', (c, s, v) => ['top', 'left', 'bottom', 'right'].every((x) => c.is(s, 'padding-' + x, v))],
  margin: [(v) => `${v} d’espace à l’extérieur`, '`margin` met de l’espace à l’extérieur.', (c, s, v) => c.is(s, 'margin-top', v) && c.is(s, 'margin-left', v)],
  'border-radius': [(v) => `coins arrondis de ${v}`, '`border-radius` arrondit les coins.', (c, s, v) => c.is(s, 'border-top-left-radius', v)],
  'font-size': [(v) => `texte de ${v} de haut`, '`font-size` règle la taille du texte.', (c, s, v) => c.is(s, 'font-size', v)],
  gap: [(v) => `${v} entre les éléments`, '`gap` met de l’espace entre les enfants.', (c, s, v) => c.is(s, 'column-gap', v) && c.is(s, 'row-gap', v)],
}
const where = { h1: 'le titre', h2: 'le petit titre', p: 'le paragraphe', body: 'toute la page', ul: 'la liste', li: 'chaque ligne de la liste', button: 'le bouton', header: 'l’en-tête', footer: 'le bas de page', article: 'chaque article', section: 'chaque section', input: 'chaque champ', form: 'le formulaire' }
const st = (sel, decl, who = where[sel]) => ({
  css: [[sel, decl]],
  goals: Object.entries(decl).map(([k, v]) => G(`${cap(who)} : ${P[k][0](v)}`, (c) => c.q(sel) && P[k][2](c, sel, v))),
  steps: [`Dans \`<style>\`, écris une règle \`${sel} { }\` pour ${who}. ${Object.keys(decl).map((k) => P[k][1]).join(' ')}`],
})
const pal = (r) => { const [background, , color] = r.pick(palettes); return { background, color } }
const px = (r, ...l) => r.pick(l) + 'px'
// Une boîte colorée : le fond et le texte, puis deux ou trois réglages tirés au sort.
const look = (r, n = 2, set = ['padding', 'border-radius', 'font-size']) => {
  const vals = { padding: () => px(r, 12, 16, 18, 20, 24, 28, 32), 'border-radius': () => px(r, 8, 10, 12, 14, 16, 20, 24), 'font-size': () => px(r, 18, 20, 22, 24), margin: () => px(r, 8, 12, 16, 20) }
  return { ...pal(r), ...Object.fromEntries(r.some(set, n).map((k) => [k, vals[k]()])) }
}
const h1 = (t) => ({ html: `<h1>${t}</h1>`, goals: [G(`Un grand titre \`h1\` : « ${t} »`, (c) => c.has('h1', t))], steps: ['Écris le grand titre entre `<h1>` et `</h1>`.'] })
const p = (t, n = '') => ({ html: `<p>${t}</p>`, goals: [G(`Un paragraphe \`p\`${n} : « ${t} »`, (c) => c.has('p', t))], steps: ['Écris le texte entre `<p>` et `</p>`.'] })
const ul = (l) => ({ html: `<ul>\n${l.map((x) => `  <li>${x}</li>`).join('\n')}\n</ul>`, goals: [G(`Une liste \`ul\` avec ${l.length} lignes : ${l.join(', ')}`, (c) => c.all('ul > li').length === l.length && l.every((x) => c.has('ul > li', x)))], steps: ['Ouvre `<ul>`, mets chaque élément dans son `<li>`, puis ferme `</ul>`.'] })
const link = (txt, url, cls) => ({ html: `<a${cls ? ` class="${cls}"` : ''} href="${url}">${txt}</a>`, goals: [G(`Un lien${cls ? ` de classe \`${cls}\`` : ''} « ${txt} » vers \`${url}\``, (c) => c.all('a' + (cls ? '.' + cls : '')).some((a) => own(a).includes(flat(txt)) && a.getAttribute('href')?.trim().replace(/\/$/, '') === url))], steps: [`Le lien s’écrit avec \`<a>\`. L’adresse va dans \`href="…"\`${cls ? `, et le nom dans \`class="${cls}"\`` : ''}.`] })
const img = (src, alt) => ({ html: `<img src="${src}" alt="${alt}">`, goals: [G(`Une image \`${src}\`, décrite par « ${alt} »`, (c) => c.all('img').some((i) => i.getAttribute('src') === src && flat(i.alt).includes(flat(alt))))], steps: ['`<img>` prend deux détails : `src` pour le fichier, `alt` pour la description. Elle ne se ferme pas. L’image est inventée : l’aperçu montre sa description.'] })
const button = (t) => ({ html: `<button>${t}</button>`, goals: [G(`Un bouton « ${t} »`, (c) => c.has('button', t))], steps: ['Le bouton s’écrit avec `<button>`.'] })
const site = (t) => `https://${t.titre.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.example`
const pad = (s) => s.split('\n').map((l) => '  ' + l).join('\n')
const KID = { h1: 'le titre', h2: 'le petit titre', p: 'le texte', a: 'le lien', img: 'l’image', button: 'le bouton', label: 'les champs', ul: 'la liste', div: 'la boîte', section: 'les zones', article: 'les articles', form: 'le formulaire' }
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
const cells = (cls, l, tag = 'div') => ({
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
const grid = (sel, n, gap) => rule(sel, { display: 'grid', 'grid-template-columns': `repeat(${n}, 1fr)`, gap }, [
  G(`La boîte \`${sel}\` : une grille de ${n} colonnes égales`, (c) => c.cols(sel) === n && (() => { const l = c.cs(c.q(sel), 'grid-template-columns').split(' ').map(parseFloat); return Math.max(...l) - Math.min(...l) < 2 })()),
  G(`La boîte \`${sel}\` : ${P.gap[0](gap)}`, (c) => P.gap[2](c, sel, gap))], [`Dans \`${sel} { }\` : \`display: grid\`, puis \`grid-template-columns\` avec \`repeat(…, 1fr)\`, puis \`gap\`.`])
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
const field = (id, label, type) => ({ html: `<label for="${id}">${label}</label>\n<input id="${id}" type="${type}">`, goals: [G(`Un champ \`${type}\` relié à son étiquette « ${label} »`, (c) => c.all('form label').some((l) => own(l) === flat(label) && l.control?.type === type))], steps: ['Pour chaque champ : un `<label for="…">`, puis un `<input>` dont l’`id` est le même mot. `type` dit ce qu’on y écrit.'] })
const FIELDS = [['nom', 'Nom', 'text'], ['mail', 'E-mail', 'email'], ['mdp', 'Mot de passe', 'password'], ['age', 'Âge', 'number'], ['ville', 'Ville', 'text'], ['places', 'Nombre de places', 'number'], ['infos', 'Recevoir les nouvelles', 'checkbox'], ['accord', 'J’accepte les règles', 'checkbox'], ['prenom', 'Prénom', 'text'], ['message', 'Message', 'text']]
const form = (r, t, n) => box('form', '', [...r.some(FIELDS, n).map((x) => field(...x)), button(t.btn)], 'Un formulaire `form`')
const id = (x) => flat(x)
const nav = (l) => ({ html: `<header>\n  <nav>\n${l.map((x) => `    <a href="#${id(x)}">${x}</a>`).join('\n')}\n  </nav>\n</header>`, goals: [G(`Un en-tête \`header\` avec un \`nav\` dedans, et ${l.length} liens : ${l.map((x) => `${x} vers \`#${id(x)}\``).join(', ')}`, (c) => l.every((x) => c.all('header nav a').some((a) => own(a) === flat(x) && a.getAttribute('href') === '#' + id(x))))], steps: ['Dans `<header>`, ouvre `<nav>` et mets les liens. `href="#mot"` mène à la zone qui a cet `id`.'] })
const zones = (l) => ({ html: l.map((x) => `<section id="${id(x)}">\n  <h2>${x}</h2>\n</section>`).join('\n'), goals: l.map((x) => G(`Une \`section\` avec \`id="${id(x)}"\` et un \`h2\` « ${x} »`, (c) => c.has(`section#${id(x)} h2`, x))), steps: ['Chaque zone est une `<section id="…">` avec un petit titre `<h2>` dedans.'] })
const main = (parts) => box('main', '', parts, 'Une zone principale `main`')
const footer = (t) => ({ html: `<footer>${t}</footer>`, goals: [G(`Un bas de page \`footer\` après \`main\` : « ${t} »`, (c) => c.has('main ~ footer', t))], steps: ['`<footer>` vient tout à la fin, après `</main>`.'] })
const articles = (l) => ({ html: l.map((x) => `<article>${x}</article>`).join('\n'), goals: [G(`${l.length} \`article\` : ${l.join(', ')}`, (c) => c.all('article').length === l.length && l.every((x) => c.has('article', x)))], steps: ['Un `<article>` par élément.'] })
// Thèmes, mouvement, CSS moderne
const vars = (names, sel, who, r) => {
  const { background, color } = pal(r), [a, b] = names
  return { css: [[':root', { [`--${a}`]: background, [`--${b}`]: color }], [sel, { background: `var(--${a})`, color: `var(--${b})` }]], goals: [
    G(`Une variable \`--${a}\` qui vaut \`${background}\` et une \`--${b}\` qui vaut \`${color}\``, (c) => { const v = (n) => c.color(c.cs(c.d.documentElement, '--' + n)); return v(a) === c.color(background) && v(b) === c.color(color) && [a, b].every((n) => c.cs(c.d.documentElement, '--' + n)) }),
    G(`${cap(who)} : fond et texte lus avec \`var( )\``, (c) => c.is(sel, 'background-color', c.color(background)) && c.is(sel, 'color', c.color(color)) && [a, b].every((n) => new RegExp(`var\\(\\s*--${n}\\b`).test(c.css)))],
  steps: ['Dans `:root { }`, déclare chaque variable : deux tirets, son nom, deux-points, sa valeur.', `Dans \`${sel} { }\`, relis-les avec \`var(--nom)\`.`] }
}
const press = (sel, who, k, s) => ({ css: [[sel, { transition: `transform ${s}s` }], [`${sel}:active`, { transform: `scale(${k})` }]], goals: [
  G(`${cap(who)} : le mouvement dure ${s} seconde (\`transition\`)`, (c) => c.every(sel, (e) => { const p = c.cs(e, 'transition-property'); return /transform|all|scale/.test(p) && c.cs(e, 'transition-duration').split(',').some((x) => Math.abs(parseFloat(x) - s) < 0.001) })),
  G(`${cap(who)} : rétrécit à ${k} pendant l’appui`, (c) => c.rule(/:active/, (y) => new RegExp(`scale\\(0?${String(k).slice(1).replace('.', '\\.')}\\)`).test(y.transform.replace(/\s/g, '')) || parseFloat(y.scale) === k))],
steps: [`Sur \`${sel}\`, \`transition: transform …s\` donne la durée.`, `Écris une règle \`${sel}:active { }\` avec \`transform: scale(…)\`.`] })
const fade = (name, sel, who, s) => ({ css: [[sel, { animation: `${name} ${s}s` }], [`@keyframes ${name}`, '  from { opacity: 0; }\n  to { opacity: 1; }'], [sel, { animation: 'none' }, '@media (prefers-reduced-motion: reduce)']], goals: [
  G(`Une animation \`${name}\` : l’opacité va de 0 à 1`, (c) => { const m = new RegExp(`@keyframes\\s+${name}\\s*\\{([\\s\\S]*?\\}[\\s\\S]*?)\\}\\s*(?=[^\\s}]|$)`).exec(c.css); return m && /(from|0%)\s*\{[^}]*opacity\s*:\s*0\s*[;}]?/.test(m[1]) && (/(to|100%)\s*\{[^}]*opacity\s*:\s*1/.test(m[1]) || !/(to|100%)\s*\{/.test(m[1])) }),
  G(`${cap(who)} : joue \`${name}\` pendant ${s} seconde`, (c) => c.rule(/./, (y, cond) => !/reduced/.test(cond) && y.animationName === name && Math.abs(parseFloat(y.animationDuration) - s) < 0.001) && c.every(sel, (e) => c.rules.some((x) => x.style.animationName === name && e.matches(x.sel)))),
  G('Plus d’animation pour les personnes qui veulent moins de mouvement', (c) => c.rule(/./, (y, cond) => /reduced-motion:\s*reduce/.test(cond) && y.animationName === 'none'))],
steps: [`\`@keyframes ${name} { from { … } to { … } }\` décrit le départ et l’arrivée.`, `Sur \`${sel}\`, \`animation\` prend le nom puis la durée.`, 'Termine par `@media (prefers-reduced-motion: reduce) { }` avec `animation: none`.'] })
const choices = (l) => ({ html: l.map((x) => `<label class="choix"><input type="checkbox"> ${x}</label>`).join('\n'), goals: [G(`${l.length} étiquettes \`label\` de classe \`choix\`, chacune avec une case à cocher : ${l.join(', ')}`, (c) => l.every((x) => c.all('label.choix').some((e) => own(e).includes(flat(x)) && e.querySelector('input[type=checkbox]'))))], steps: ['Pour chaque choix : `<label class="choix">`, une case `<input type="checkbox">`, le texte, puis `</label>`.'] })
const checked = (col) => rule('.choix:has(input:checked)', { background: col }, [G(`Une case cochée donne à son étiquette un fond ${COL[col]} (\`${col}\`)`, (c) => c.still(() => c.all('.choix').length > 0 && c.all('.choix').every((e) => { const b = e.querySelector('input'); b.checked = false; const off = c.cs(e, 'background-color'); b.checked = true; const on = c.cs(e, 'background-color'); b.checked = false; return on === c.color(col) && off !== on })))], ['`.choix:has(input:checked) { }` vise l’étiquette dont la case est cochée.'])
const nested = (sel, kid, who, decl) => ({ css: [], raw: true, ...(() => { const s = st(`${sel} ${kid}`, decl, who); return { nest: [sel, kid, decl], goals: [...s.goals, G(`Cette règle est écrite à l’intérieur de \`${sel} { }\``, (c) => new RegExp(`\\${sel}\\s*\\{[^{}]*(&\\s*)?${kid}\\s*\\{`).test(c.css))], steps: [`Dans la règle \`${sel} { }\`, avant son accolade de fin, ouvre \`& ${kid} { }\`. ${Object.keys(decl).map((k) => P[k][1]).join(' ')}`] } })() })
const nest = (sel, who, decl, kid, kidWho, kd) => { const s = st(sel, decl, who), n = nested(sel, kid, kidWho, kd); const body = [...Object.entries(decl).map(([k, v]) => `  ${k}: ${v};`), `  & ${kid} {`, ...Object.entries(kd).map(([k, v]) => `    ${k}: ${v};`), '  }'].join('\n'); return { css: [[sel, body]], goals: [...s.goals, ...n.goals], steps: [...s.steps, ...n.steps] } }

const L = (t, r, n) => r.some(t.l, n)
const free = (tag, min, say) => ({ goals: [G(say, (c) => c.all(tag).some((e) => words(e.textContent, min)))], steps: [] })
export const recipes = {
  'html-1': [
    (t) => page(t.titre, `${t.nom} veut sa première page : un titre et une phrase.`, h1(t.titre), p(t.p), order(['h1', 'p'], 'Le titre est au-dessus du paragraphe')),
    (t) => page(t.titre, `${t.nom} veut un titre, puis deux phrases séparées.`, h1(t.titre), p(t.p), p(t.p2), order(['h1', 'p', 'p'], 'Le titre d’abord, puis les deux paragraphes')),
    (t, r) => { const w = r.pick(['Bienvenue', 'Nouveau', 'À la une', 'Cette semaine']); return page(t.titre, `${t.nom} veut un petit mot au-dessus du titre, et une phrase en dessous.`, p(w), h1(t.titre), p(t.p), order(['p', 'h1', 'p'], 'Dans l’ordre : le petit mot, le titre, la phrase')) },
    (t, r) => { const n = r.pick([5, 6, 7, 8]); return page(t.titre, `${t.nom} te laisse inventer la phrase de présentation.`, h1(t.titre), { html: `<p>${t.p} ${t.p2}</p>`, steps: ['Écris ta phrase entre `<p>` et `</p>`.'] }, free('p', n, `Un paragraphe \`p\` inventé par toi, d’au moins ${n} mots`), order(['h1', 'p'], 'Le titre est au-dessus du paragraphe')) },
    (t, r) => { const l = L(t, r, 3); return page(t.titre, `${t.nom} veut un titre et trois lignes courtes.`, h1(t.titre), ...l.map((x) => p(x)), order(['h1', 'p', 'p', 'p'], 'Le titre d’abord, puis trois paragraphes')) },
  ],
  'html-2': [
    (t, r) => page(t.titre, `${t.nom} veut un titre et une liste.`, h1(t.titre), ul(L(t, r, 3))),
    (t) => page(t.titre, `${t.nom} veut une image, avec un titre et une phrase.`, h1(t.titre), img(t.img, t.alt), p(t.p)),
    (t, r) => { const l = L(t, r, 3); return page(t.titre, `${t.nom} veut un menu : une liste où chaque ligne est un lien.`, h1(t.titre), { html: `<ul>\n${l.map((x) => `  <li><a href="${site(t)}/${id(x)}">${x}</a></li>`).join('\n')}\n</ul>`, goals: l.map((x) => G(`Dans un \`li\`, un lien « ${x} » vers \`${site(t)}/${id(x)}\``, (c) => c.all('ul > li > a').some((a) => own(a).includes(flat(x)) && a.getAttribute('href') === `${site(t)}/${id(x)}`))), steps: ['Ouvre `<ul>`. Pour chaque ligne, écris `<li>`, puis le lien `<a href="…">`, puis ferme les deux.'] }) },
    (t) => page(t.titre, `${t.nom} veut une image, et un lien vers son site.`, img(t.img, t.alt), p(t.p2), link(t.btn, site(t))),
    (t) => page(t.titre, `${t.nom} veut une phrase, une liste de quatre lignes et un lien.`, p(t.p), ul(t.l), link(t.btn, site(t))),
    (t, r) => { const n = r.pick([3, 4, 5]); return page(t.titre, `${t.nom} te laisse inventer le contenu de la liste.`, h1(t.titre), { html: `<ul>\n${[...t.l, 'Surprise'].slice(0, n).map((x) => `  <li>${x}</li>`).join('\n')}\n</ul>`, goals: [G(`Une liste \`ul\` avec ${n} lignes de ton choix, toutes remplies`, (c) => c.all('ul > li').length === n && c.all('ul > li').every((e) => e.textContent.trim()))], steps: ['Ouvre `<ul>`, mets chaque idée dans un `<li>`, puis ferme `</ul>`.'] }, p(t.p2)) },
  ],
  'html-3': [
    (t, r) => page(t.titre, `${t.nom} veut un grand titre en couleur.`, h1(t.titre), st('h1', (() => { const d = look(r); return d['font-size'] ? { ...d, 'font-size': px(r, 36, 40, 44, 48) } : d })()), p(t.p)),
    (t, r) => page(t.titre, `${t.nom} veut une carte : une boîte colorée avec un titre et une phrase.`, box('div', 'carte', [h1(t.titre), p(t.p)]), st('.carte', look(r, 2, ['padding', 'border-radius', 'margin']), 'la carte')),
    (t, r) => page(t.titre, `${t.nom} veut un lien qui ressemble à un bouton.`, h1(t.titre), link(t.btn, site(t), 'bouton'), st('.bouton', look(r, 3), 'le lien')),
    (t, r) => page(t.titre, `${t.nom} veut une liste bien mise en valeur.`, h1(t.titre), ul(L(t, r, 3)), st('ul', { ...pal(r), 'border-radius': px(r, 8, 12, 16, 20) }), st('li', { 'font-size': px(r, 18, 20, 22, 24) })),
    (t, r) => page(t.titre, `${t.nom} veut changer la couleur de toute la page.`, st('body', { ...pal(r), padding: px(r, 16, 20, 24, 32) }), h1(t.titre), st('h1', { 'font-size': px(r, 36, 40, 44, 48, 52) }), p(t.p)),
    (t, r) => { const [a, b] = L(t, r, 2), one = (c, x) => ({ html: `<div class="${c}">${x}</div>`, goals: [G(`Une boîte \`div\` de classe \`${c}\` : « ${x} »`, (k) => k.has('div.' + c, x))], steps: [`Écris \`<div class="${c}">\`, le texte, puis \`</div>\`.`] }); return page(t.titre, `${t.nom} veut deux boîtes de couleurs différentes.`, one('premiere', a), one('seconde', b), st('.premiere', look(r, 1, ['padding', 'border-radius']), 'la première boîte'), st('.seconde', look(r, 2), 'la seconde boîte')) },
  ],
  'html-4': [
    (t, r) => page(t.titre, `${t.nom} veut un menu : les liens sont côte à côte.`, box('div', 'menu', L(t, r, 3).map((x) => link(x, '#' + id(x)))), flex('.menu', 'le menu', { gap: px(r, 12, 16, 20, 24) }), st('.menu', { ...pal(r), padding: px(r, 12, 16, 20) }, 'le menu')),
    (t, r) => page(t.titre, `${t.nom} veut une barre : le titre d’un côté, le bouton de l’autre.`, box('div', 'barre', [h1(t.titre), button(t.btn)]), flex('.barre', 'la barre', { 'justify-content': 'space-between', 'align-items': 'center' }), st('.barre', look(r, 1, ['padding', 'border-radius']), 'la barre')),
    (t, r) => page(t.titre, `${t.nom} veut une pile de boutons, bien espacés.`, h1(t.titre), box('div', 'pile', L(t, r, 3).map(button)), flex('.pile', 'la pile', { 'flex-direction': 'column', gap: px(r, 8, 12, 16, 20) }), st('button', look(r, 2))),
    (t, r) => page(t.titre, `${t.nom} veut deux boutons au milieu de la ligne.`, p(t.p), box('div', 'actions', [button(t.btn), button(r.pick(['Plus tard', 'Partager', 'En savoir plus', 'Annuler']))]), flex('.actions', 'la boîte des boutons', { 'justify-content': 'center', gap: px(r, 8, 12, 16, 24) }), st('button', { padding: px(r, 12, 14, 16), 'border-radius': px(r, 8, 12, 20) })),
    (t, r) => page(t.titre, `${t.nom} veut des petites cartes alignées.`, h1(t.titre), cells('ligne', L(t, r, 3)), flex('.ligne', 'la ligne', { ...(r.yes() ? { 'justify-content': 'end' } : { 'align-items': 'center' }), gap: px(r, 8, 10, 12, 16) }), st('.ligne div', look(r, 2), 'chaque carte')),
  ],
  'html-5': [
    (t, r) => page(t.titre, `${t.nom} veut une grille colorée.`, h1(t.titre), cells('mur', t.l), grid('.mur', 2, px(r, 8, 10, 12, 16, 20)), st('.mur div', look(r, 2), 'chaque case')),
    (t, r) => page(t.titre, `${t.nom} veut un mur d’affiches, hautes comme au cinéma.`, cells('mur', [...t.l, 'Surprise', 'Bientôt'].slice(0, r.pick([3, 6]))), grid('.mur', 3, px(r, 6, 8, 10, 12)), ratio('.mur div', 2, 3), st('.mur div', look(r, 1, ['padding', 'border-radius']), 'chaque affiche')),
    (t, r) => page(t.titre, `${t.nom} veut deux colonnes : une étroite et une plus large.`, h1(t.titre), cells('duo', L(t, r, 2)), (() => { const k = r.pick([2, 3]), gap = px(r, 8, 12, 16); return rule('.duo', { display: 'grid', 'grid-template-columns': `1fr ${k}fr`, gap }, [G(`La boîte \`.duo\` : deux colonnes, la seconde ${k} fois plus large`, (c) => c.at(1000, () => { const l = c.cs(c.q('.duo'), 'grid-template-columns').split(' ').map(parseFloat); return c.cols('.duo') === 2 && Math.abs(l[1] / l[0] - k) < 0.06 })), G(`La boîte \`.duo\` : ${P.gap[0](gap)}`, (c) => P.gap[2](c, '.duo', gap))], ['Dans `.duo { }` : `display: grid`, puis `grid-template-columns` avec une taille en `fr` par colonne, puis `gap`.']) })(), st('.duo div', look(r, 1), 'chaque colonne')),
    (t, r) => page(t.titre, `${t.nom} veut des carrés parfaits, comme des photos.`, cells('photos', t.l), grid('.photos', r.pick([2, 4]), px(r, 4, 6, 8)), ratio('.photos div', 1, 1), st('.photos div', look(r, 1, ['border-radius', 'font-size']), 'chaque photo')),
    (t, r) => page(t.titre, `${t.nom} veut une barre en haut et une grille en dessous.`, box('div', 'barre', [h1(t.titre), button(t.btn)]), flex('.barre', 'la barre', { 'justify-content': 'space-between', 'align-items': 'center' }), cells('mur', t.l), grid('.mur', 2, px(r, 8, 12, 16)), st('.mur div', look(r, 1), 'chaque case')),
  ],
  'html-6': [
    (t, r) => page(t.titre, `${t.nom} veut un petit formulaire.`, h1(t.titre), form(r, t, 2)),
    (t, r) => page(t.titre, `${t.nom} veut un formulaire plus complet.`, h1(t.titre), form(r, t, 3)),
    (t, r) => page(t.titre, `${t.nom} veut un formulaire posé dans une boîte colorée.`, form(r, t, 2), st('form', look(r, 2, ['padding', 'border-radius', 'margin']))),
    (t, r) => page(t.titre, `${t.nom} veut des champs empilés et un bouton bien visible.`, h1(t.titre), form(r, t, 2), flex('form', 'le formulaire', { 'flex-direction': 'column', gap: px(r, 8, 10, 12, 16) }), st('button', look(r, 2))),
    (t, r) => page(t.titre, `${t.nom} veut demander un avis, avec un choix de cases.`, h1(t.titre), box('form', '', [...L(t, r, 3).map((x) => field(id(x), x, 'checkbox')), button('Envoyer')], 'Un formulaire `form`')),
  ],
  'html-7': [
    (t, r) => page(t.titre, `${t.nom} veut une page rangée en trois zones.`, nav(L(t, r, 2)), main([h1(t.titre), p(t.p)]), footer(t.p2)),
    (t, r) => { const l = L(t, r, 2); return page(t.titre, `${t.nom} veut un menu qui mène à deux zones de la page.`, nav(l), main([h1(t.titre), zones(l)]), footer(t.titre)) },
    (t, r) => page(t.titre, `${t.nom} veut trois articles dans sa page.`, main([h1(t.titre), articles(L(t, r, 3))]), footer(t.p2), st('article', look(r, 2, ['padding', 'border-radius', 'margin']))),
    (t, r) => page(t.titre, `${t.nom} veut un en-tête et un bas de page en couleur.`, nav(L(t, r, 3)), main([h1(t.titre), button(t.btn)]), footer(t.p2), st('header', { ...pal(r), padding: px(r, 12, 16, 20) }), st('footer', { ...pal(r), padding: px(r, 12, 16, 20) })),
    (t, r) => page(t.titre, `${t.nom} veut un menu bien aligné.`, nav(L(t, r, 3)), flex('nav', 'le menu', { 'justify-content': r.pick(['space-between', 'center', 'end']), gap: px(r, 12, 16, 20) }), main([h1(t.titre), img(t.img, t.alt), p(t.p)]), footer(t.titre)),
  ],
  'html-8': [
    (t, r) => { const w = r.pick([600, 640, 700, 760]), n = r.pick([3, 4]); return page(t.titre, `${t.nom} veut une grille qui s’élargit sur ordinateur.`, h1(t.titre), cells('mur', t.l), grid('.mur', r.pick([1, 2]), px(r, 8, 12, 16)), wider('.mur', n, w), st('.mur div', look(r, 1), 'chaque case')) },
    (t, r) => { const a = r.pick([24, 28, 32]), b = r.pick([60, 72, 80]); return page(t.titre, `${t.nom} veut un titre qui grandit avec l’écran.`, h1(t.titre), clamp('h1', a, r.pick([7, 8, 9]), b), st('h1', { ...pal(r), padding: px(r, 12, 16, 20) }), p(t.p)) },
    (t, r) => { const w = r.pick([600, 700, 800]), { background: col } = pal(r); return page(t.titre, `${t.nom} veut une autre couleur de page sur grand écran.`, h1(t.titre), p(t.p), st('body', { background: 'ivory' }), rule('body', { background: col }, [G(`À partir de ${w}px de large : la page a un fond ${COL[col]} (\`${col}\`)`, (c) => c.at(w - 10, () => !c.is('body', 'background-color', c.color(col))) && c.at(w + 10, () => c.is('body', 'background-color', c.color(col))))], [`Après la première règle, ouvre \`@media (min-width: ${w}px) { }\` et réécris \`body\` dedans.`], `@media (min-width: ${w}px)`)) },
    (t, r) => { const w = r.pick([600, 700, 760]); return page(t.titre, `${t.nom} veut un menu empilé sur téléphone, en ligne sur ordinateur.`, box('div', 'menu', L(t, r, 3).map(button)), flex('.menu', 'le menu', { 'flex-direction': 'column', gap: px(r, 8, 12, 16) }), rule('.menu', { 'flex-direction': 'row' }, [G(`À partir de ${w}px de large : le menu est en ligne`, (c) => c.at(w - 10, () => c.is('.menu', 'flex-direction', 'column')) && c.at(w + 10, () => c.is('.menu', 'flex-direction', 'row')))], [`Dans \`@media (min-width: ${w}px) { }\`, réécris \`.menu\` avec \`flex-direction: row\`.`], `@media (min-width: ${w}px)`), st('button', look(r, 1))) },
    (t, r) => { const w = r.pick([600, 700]); return page(t.titre, `${t.nom} veut une page prête pour le téléphone et l’ordinateur.`, h1(t.titre), clamp('h1', r.pick([26, 30]), 8, r.pick([56, 64])), cells('mur', t.l), grid('.mur', 2, px(r, 8, 12)), wider('.mur', 4, w), st('.mur div', pal(r), 'chaque case')) },
  ],
  'html-9': [
    (t, r) => page(t.titre, `${t.nom} veut une grille qui compte ses colonnes toute seule.`, h1(t.titre), cells('mur', t.l), autofit('.mur', r.pick([100, 110, 120, 140, 150]), px(r, 8, 10, 12, 16)), st('.mur div', look(r, 2), 'chaque case')),
    (t, r) => page(t.titre, `${t.nom} veut une carte qui s’adapte à la place qu’on lui donne.`, box('div', 'zone', [box('div', 'carte', [h1(t.titre), p(t.p)])]), contain('.zone', '.carte', r.pick([250, 280, 300, 320])), st('.carte', look(r, 1, ['padding', 'border-radius']), 'la carte')),
    (t, r) => page(t.titre, `${t.nom} veut un mur d’affiches automatique.`, cells('mur', [...t.l, 'Surprise']), autofit('.mur', r.pick([90, 100, 120]), px(r, 6, 8, 12)), ratio('.mur div', ...r.pick([[2, 3], [1, 1], [3, 4]])), st('.mur div', look(r, 1), 'chaque affiche')),
    (t, r) => page(t.titre, `${t.nom} veut des articles bien rangés dans \`main\`.`, main([h1(t.titre), { ...cells('mur', t.l, 'article') }]), autofit('.mur', r.pick([120, 130, 160]), px(r, 10, 12, 14)), st('article', look(r, 2)), footer(t.p2)),
    (t, r) => page(t.titre, `${t.nom} veut une fiche avec une image, qui se met en ligne quand il y a la place.`, box('div', 'zone', [box('div', 'fiche', [img(t.img, t.alt), p(t.p2)])]), contain('.zone', '.fiche', r.pick([260, 300, 340])), st('.fiche', look(r, 2, ['padding', 'border-radius', 'font-size']), 'la fiche')),
  ],
  'html-10': [
    (t, r) => page(t.titre, `${t.nom} veut pouvoir changer ses couleurs à un seul endroit.`, box('div', 'carte', [h1(t.titre), p(t.p)]), vars(r.pick([['fond', 'texte'], ['decor', 'encre'], ['accent', 'clair']]), '.carte', 'la carte', r), st('.carte', { padding: px(r, 16, 20, 24) }, 'la carte')),
    (t, r) => page(t.titre, `${t.nom} veut un bouton qui réagit quand on appuie.`, h1(t.titre), button(t.btn), st('button', look(r, 2)), press('button', 'le bouton', r.pick([0.9, 0.92, 0.95]), r.pick([0.1, 0.2, 0.3]))),
    (t, r) => page(t.titre, `${t.nom} veut une carte qui apparaît en douceur.`, box('div', 'carte', [h1(t.titre), p(t.p)]), st('.carte', look(r, 1, ['padding', 'border-radius']), 'la carte'), fade(r.pick(['apparait', 'arrive', 'entree']), '.carte', 'la carte', r.pick([0.3, 0.4, 0.5, 0.6]))),
    (t, r) => page(t.titre, `${t.nom} veut un thème de couleurs et un bouton vivant.`, h1(t.titre), button(t.btn), vars(r.pick([['fond', 'texte'], ['page', 'encre']]), 'body', 'toute la page', r), press('button', 'le bouton', r.pick([0.9, 0.94, 0.96]), r.pick([0.1, 0.2, 0.3]))),
    (t, r) => page(t.titre, `${t.nom} veut un titre qui arrive en douceur, aux couleurs de la maison.`, h1(t.titre), vars(['fond', 'texte'], 'h1', 'le titre', r), fade(r.pick(['apparait', 'montre']), 'h1', 'le titre', r.pick([0.4, 0.5, 0.8])), p(t.p2)),
  ],
  'html-11': [
    (t, r) => page(t.titre, `${t.nom} veut des cases à cocher qui changent de couleur.`, h1(t.titre), choices(L(t, r, 3)), checked(r.pick(['gold', 'skyblue', 'pink', 'turquoise', 'lavender', 'orange']))),
    (t, r) => page(t.titre, `${t.nom} veut une carte, avec toutes ses règles au même endroit.`, box('div', 'carte', [h1(t.titre), p(t.p)]), nest('.carte', 'la carte', look(r, 2, ['padding', 'border-radius', 'margin']), 'h1', 'le titre dans la carte', { 'font-size': px(r, 26, 28, 36, 40) })),
    (t, r) => { const { background: col } = pal(r); return page(t.titre, `${t.nom} veut deux fiches. Seule celle qui a une image change de couleur.`, box('div', 'fiche', [img(t.img, t.alt)]), { html: `<div class="fiche">\n  <p>${t.p}</p>\n</div>`, goals: [G(`Une deuxième boîte \`div\` de classe \`fiche\`, sans image, avec un \`p\` : « ${t.p} »`, (c) => c.all('div.fiche').some((e) => !e.querySelector('img') && own(e).includes(flat(t.p))))], steps: ['Fais deux boîtes `<div class="fiche">` : une avec l’image, une avec le texte.'] }, rule('.fiche:has(img)', { background: col }, [G(`La fiche qui contient l’image : fond ${COL[col]} (\`${col}\`), et pas l’autre`, (c) => c.all('.fiche').length === 2 && c.all('.fiche').every((e) => (c.cs(e, 'background-color') === c.color(col)) === !!e.querySelector('img')) && /:has\(/.test(c.css))], ['`.fiche:has(img) { }` vise la fiche qui contient une image.'])) },
    (t, r) => { const col = r.pick(['gold', 'skyblue', 'pink', 'turquoise', 'orange']); return page(t.titre, `${t.nom} veut une liste de tâches, avec de belles étiquettes.`, h1(t.titre), choices(L(t, r, 2)), st('.choix', { padding: px(r, 12, 16, 20), 'border-radius': px(r, 8, 12, 16) }, 'chaque étiquette'), checked(col)) },
    (t, r) => page(t.titre, `${t.nom} veut une carte avec un bouton, en règles imbriquées.`, box('div', 'carte', [p(t.p), button(t.btn)]), nest('.carte', 'la carte', look(r, 1, ['padding', 'border-radius']), 'button', 'le bouton dans la carte', look(r, 1))),
  ],
}
// Les projets de fin de chapitre : ils mélangent tout ce que le chapitre a montré.
recipes['html/0'] = [
  (t, r) => page(t.titre, `${t.nom} veut sa page complète : une carte, une image, une liste et un lien.`, st('body', pal(r)), box('div', 'carte', [h1(t.titre), p(t.p)]), st('.carte', look(r, 2, ['padding', 'border-radius', 'margin']), 'la carte'), img(t.img, t.alt), ul(L(t, r, 3)), link(t.btn, site(t))),
  (t, r) => page(t.titre, `${t.nom} veut une affiche : un grand titre, deux phrases et un lien en forme de bouton.`, h1(t.titre), st('h1', { ...look(r, 1, ['padding', 'border-radius']), 'font-size': px(r, 36, 40, 44, 48) }), p(t.p), p(t.p2), st('p', { 'font-size': px(r, 18, 20, 22) }, 'chaque paragraphe'), link(t.btn, site(t), 'bouton'), st('.bouton', look(r, 2, ['padding', 'border-radius']), 'le lien')),
  (t, r) => page(t.titre, `${t.nom} veut une fiche avec une image, et une liste colorée en dessous.`, box('div', 'fiche', [img(t.img, t.alt), h1(t.titre), p(t.p2)]), st('.fiche', look(r, 2, ['padding', 'border-radius']), 'la fiche'), ul(t.l), st('ul', { ...pal(r), 'border-radius': px(r, 8, 12, 16) }), st('li', { 'font-size': px(r, 18, 20, 22) })),
]
recipes['html/1'] = [
  (t, r) => page(t.titre, `${t.nom} veut son écran d’accueil : une barre en haut, une grille en dessous.`, box('div', 'barre', [h1(t.titre), button(t.btn)]), flex('.barre', 'la barre', { 'justify-content': 'space-between', 'align-items': 'center' }), st('.barre', look(r, 2, ['padding', 'border-radius']), 'la barre'), p(t.p), cells('mur', t.l), grid('.mur', 2, px(r, 8, 12, 16)), st('.mur div', look(r, 2, ['padding', 'border-radius']), 'chaque case')),
  (t, r) => page(t.titre, `${t.nom} veut un menu, un mur d’affiches et un lien.`, box('div', 'menu', L(t, r, 3).map(button)), flex('.menu', 'le menu', { 'justify-content': 'center', gap: px(r, 8, 12, 16) }), h1(t.titre), cells('mur', [...t.l, 'Surprise', 'Bientôt']), grid('.mur', 3, px(r, 6, 8, 12)), ratio('.mur div', 2, 3), st('.mur div', look(r, 1, ['border-radius', 'padding']), 'chaque affiche'), link(t.btn, site(t))),
  (t, r) => page(t.titre, `${t.nom} veut une carte où tout est empilé, puis des photos carrées.`, st('body', pal(r)), box('div', 'carte', [h1(t.titre), p(t.p), button(t.btn)]), flex('.carte', 'la carte', { 'flex-direction': 'column', gap: px(r, 8, 12, 16) }), st('.carte', look(r, 2, ['padding', 'border-radius']), 'la carte'), cells('photos', t.l), grid('.photos', 4, px(r, 4, 6, 8)), ratio('.photos div', 1, 1), st('.photos div', pal(r), 'chaque photo')),
]
recipes['html/2'] = [
  (t, r) => page(t.titre, `${t.nom} veut une page d’inscription complète.`, nav(L(t, r, 2)), st('header', { ...pal(r), padding: px(r, 12, 16, 20) }), main([h1(t.titre), p(t.p), form(r, t, 3)]), flex('form', 'le formulaire', { 'flex-direction': 'column', gap: px(r, 8, 10, 12) }), st('button', look(r, 2)), footer(t.p2)),
  (t, r) => { const l = L(t, r, 2); return page(t.titre, `${t.nom} veut un menu, deux zones, et un formulaire de contact.`, nav(l), flex('nav', 'le menu', { 'justify-content': r.pick(['center', 'space-between', 'end']), gap: px(r, 12, 16, 20) }), main([h1(t.titre), zones(l), form(r, t, 2)]), st('section', look(r, 2, ['padding', 'border-radius', 'margin'])), footer(t.titre)) },
  (t, r) => page(t.titre, `${t.nom} veut trois articles et un formulaire en bas.`, main([h1(t.titre), img(t.img, t.alt), articles(L(t, r, 3)), form(r, t, 2)]), st('article', look(r, 2, ['padding', 'border-radius', 'margin'])), st('form', look(r, 1, ['padding'])), footer(t.p2), st('footer', { padding: px(r, 12, 16, 20), ...pal(r) })),
]
recipes['html/3'] = [
  (t, r) => page(t.titre, `${t.nom} veut un site qui va du téléphone au grand écran.`, nav(L(t, r, 3)), flex('nav', 'le menu', { 'justify-content': 'space-between' }), main([h1(t.titre), p(t.p), cells('mur', t.l, 'article')]), clamp('h1', r.pick([28, 32]), r.pick([8, 9]), r.pick([64, 72])), grid('.mur', 2, px(r, 8, 12, 16)), wider('.mur', 4, r.pick([600, 700, 760])), st('article', look(r, 2, ['padding', 'border-radius'])), footer(t.p2)),
  (t, r) => page(t.titre, `${t.nom} veut un mur automatique et une fiche qui s’adapte.`, h1(t.titre), clamp('h1', r.pick([24, 30]), 7, r.pick([56, 60])), box('div', 'zone', [box('div', 'fiche', [img(t.img, t.alt), p(t.p)])]), contain('.zone', '.fiche', r.pick([260, 300, 320])), st('.fiche', look(r, 1, ['padding', 'border-radius']), 'la fiche'), cells('mur', t.l), autofit('.mur', r.pick([110, 120, 140]), px(r, 8, 12)), ratio('.mur div', 2, 3), st('.mur div', pal(r), 'chaque affiche')),
]
recipes['html/4'] = [
  (t, r) => page(t.titre, `${t.nom} veut une carte vivante : un thème, une arrivée en douceur, un bouton qui réagit.`, box('div', 'carte', [h1(t.titre), p(t.p), button(t.btn)]), vars(['fond', 'texte'], '.carte', 'la carte', r), st('.carte', { padding: px(r, 16, 20, 24), 'border-radius': px(r, 12, 16, 20) }, 'la carte'), fade(r.pick(['apparait', 'arrive']), '.carte', 'la carte', r.pick([0.3, 0.4, 0.6])), press('button', 'le bouton', r.pick([0.9, 0.92, 0.95]), r.pick([0.1, 0.2]))),
  (t, r) => page(t.titre, `${t.nom} veut une liste à cocher, dans une page à ses couleurs.`, vars(r.pick([['fond', 'texte'], ['page', 'encre']]), 'body', 'toute la page', r), h1(t.titre), choices(L(t, r, 3)), st('.choix', { padding: px(r, 12, 14, 16), 'border-radius': px(r, 8, 12, 16) }, 'chaque étiquette'), checked(r.pick(['tomato', 'teal', 'purple', 'crimson'])), button(t.btn), press('button', 'le bouton', r.pick([0.9, 0.94]), r.pick([0.1, 0.2, 0.3]))),
]
recipes['html/5'] = [
  (t, r) => page(t.titre, `${t.nom} veut son grand site. Tu as tout appris pour le faire.`, vars(['fond', 'texte'], 'body', 'toute la page', r), nav(L(t, r, 3)), flex('nav', 'le menu', { 'justify-content': 'space-between' }), main([h1(t.titre), p(t.p), button(t.btn), cells('mur', t.l, 'article')]), clamp('h1', r.pick([32, 36]), r.pick([9, 10]), r.pick([72, 80, 96])), press('button', 'le bouton', r.pick([0.9, 0.94]), r.pick([0.1, 0.2])), autofit('.mur', r.pick([120, 130, 140]), px(r, 10, 12, 16)), ratio('article', 2, 3), st('article', look(r, 2, ['padding', 'border-radius'])), footer(t.p2)),
  (t, r) => page(t.titre, `${t.nom} veut un site complet, avec un formulaire.`, vars(['page', 'encre'], 'body', 'toute la page', r), nav(L(t, r, 2)), main([box('div', 'carte', [h1(t.titre), p(t.p)]), form(r, t, 2)]), st('.carte', look(r, 2, ['padding', 'border-radius']), 'la carte'), fade('apparait', '.carte', 'la carte', r.pick([0.4, 0.5, 0.6])), clamp('h1', r.pick([30, 34]), 8, r.pick([64, 72])), flex('form', 'le formulaire', { 'flex-direction': 'column', gap: px(r, 8, 12) }), press('button', 'le bouton', 0.95, r.pick([0.1, 0.2])), footer(t.p2)),
]
