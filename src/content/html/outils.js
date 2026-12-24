// Pour écrire les leçons HTML et CSS. Règle du cours : deux nouveautés au plus par leçon (`neuf`), une explication par nouveauté,
// et un exercice ne se sert que de mots déjà vus. `node outils-test/nouveautes.mjs` le contrôle.
// Un code s'écrit soit en HTML (un texte), soit en [css, html]. Les vérifications sont tirées de la solution.
const pad = (n) => '  '.repeat(n)
// Range du CSS écrit court : 'h1{color:gold}' devient un bloc lisible.
export function tree(css) {
  const root = { kids: [] }, open = [root]; let buf = ''
  for (const ch of css) {
    const top = open.at(-1)
    if (ch === '{') { const r = { sel: buf.trim(), kids: [] }; top.kids.push(r); open.push(r); buf = '' }
    else if (ch === ';' || ch === '}') { if (buf.trim()) { const i = buf.indexOf(':'); top.kids.push({ p: buf.slice(0, i).trim(), v: buf.slice(i + 1).trim() }) } buf = ''; if (ch === '}') open.pop() }
    else buf += ch
  }
  return root.kids
}
const show = (kids, n) => kids.map((k) => (k.p ? `${pad(n)}${k.p}: ${k.v};` : `${pad(n)}${k.sel} {\n${k.kids.length ? show(k.kids, n + 1) : pad(n + 1)}\n${pad(n)}}`)).join('\n')
export const page = (x) => (typeof x === 'string' ? x : `<style>\n${show(tree(x[0]), 1) || '  '}\n</style>\n${x[1]}`)
// Le contenu d'un fichier style.css.
export const feuille = (css) => show(tree(css), 0)

const NOM = { color: 'Couleur du texte', background: 'Couleur du fond', 'font-size': 'Taille du texte', padding: 'Vide à l’intérieur', margin: 'Vide autour', 'border-radius': 'Coins arrondis', border: 'Trait autour', display: 'Rangement', gap: 'Place entre les choses', 'justify-content': 'Place sur la ligne', 'align-items': 'Place en hauteur', 'flex-direction': 'Sens du rangement', 'grid-template-columns': 'Colonnes', 'aspect-ratio': 'Forme', 'min-height': 'Hauteur minimum', opacity: 'Transparence', transform: 'Mouvement', transition: 'Douceur', animation: 'Animation', 'container-type': 'Boîte mesurée', 'font-family': 'Police', 'font-weight': 'Épaisseur des lettres', 'line-height': 'Espace entre les lignes', 'letter-spacing': 'Espace entre les lettres', 'text-align': 'Alignement du texte', 'text-wrap': 'Coupe des lignes', width: 'Largeur', height: 'Hauteur', 'max-width': 'Largeur maximum', 'box-sizing': 'Façon de mesurer', 'margin-top': 'Vide au-dessus', 'margin-bottom': 'Vide en dessous', 'padding-left': 'Vide à gauche, à l’intérieur', overflow: 'Ce qui dépasse', 'box-shadow': 'Ombre', 'background-image': 'Photo de fond', 'background-size': 'Taille de la photo de fond', 'object-fit': 'Cadrage de l’image', position: 'Placement', top: 'Distance du haut', right: 'Distance de la droite', bottom: 'Distance du bas', left: 'Distance de la gauche', inset: 'Distance des quatre bords', 'z-index': 'Étage', 'flex-wrap': 'Retour à la ligne', flex: 'Part de la place libre', 'grid-column': 'Cases en largeur', 'grid-row': 'Cases en hauteur', outline: 'Contour', content: 'Texte ajouté', 'color-scheme': 'Mode clair ou sombre', 'backdrop-filter': 'Effet de verre' }
const flat = (s) => s.toLowerCase().replace(/[’‘`]/g, "'").replace(/[\s\u00a0]+/g, ' ').replace(/[.!… ]+$/, '').trim()
const tight = (s) => s.replace(/\s+/g, '').replace(/;}/g, '}')
// Même valeur, même si elle est écrite autrement : white et #fff, repeat(2, 1fr) et 1fr 1fr.
function value(p, v) {
  // `clair | sombre`, polices, ombres : le navigateur range la valeur à sa façon, la même pour les deux.
  const el = document.createElement('i').style
  el.setProperty(p, v); v = (el.getPropertyValue(p) || v).replace(/repeat\((\d+), ?([^()]+)\)/g, (_, n, x) => Array(+n).fill(x).join(' ')).replace(/^1 \/ 1$/, '1').replace(/^flex-(start|end)$/, '$1')
  if (/^(color|background)$/.test(p) && !v.includes('(--')) { const c = document.createElement('canvas').getContext('2d'); c.fillStyle = '#010203'; c.fillStyle = v; if (c.fillStyle !== '#010203') v = c.fillStyle }
  return tight(v)
}
// Relié au défilement, `animation` ne se relit plus d'un bloc : on prend ce qui est écrit.
const ecrit = (css, r) => { const t = css.replace(/\s*([{};:])\s*/g, '$1'), i = t.indexOf(r.sel + '{'); return i < 0 ? '' : t.slice(i).split('}')[0].match(/[{;]animation:([^;]+)/)?.[1] || '' }
const rules = (kids, at) => kids.flatMap((k) => (k.p ? [] : /^@(media|container|layer|starting-style)/.test(k.sel) ? rules(k.kids, k.sel) : /^@(font-face|view-transition)/.test(k.sel) ? k.kids.map((d) => ({ bloc: k.sel, ...d })) : k.sel[0] === '@' ? [{ frames: k }] : [...k.kids.filter((d) => d.p).map((d) => ({ at, sel: k.sel, ...d })), ...k.kids.filter((d) => d.sel).map((d) => ({ inner: d, sel: k.sel }))]))
const id = (r) => JSON.stringify(r)
function cssTests(start, sol, free) {
  const had = new Set(rules(tree(start)).map(id)), todo = rules(tree(sol)).filter((r) => !had.has(id(r))), many = new Set(todo.map((r) => r.sel)).size > 1, ats = [...new Set(todo.map((r) => r.at).filter(Boolean))]
  return [...ats.map((at) => ({ say: `La condition \`${at}\``, dom: (c) => tight(c.css).includes(tight(at)) })), ...todo.flatMap((r) => {
    if (r.bloc) return [{ say: `\`${r.p}: ${r.v}\`, dans \`${r.bloc}\``, dom: (c) => { const q = (x) => tight(x).replace(/'/g, '"'), t = q(c.css), i = t.indexOf(r.bloc + '{'); return i >= 0 && t.slice(i + r.bloc.length + 1).split('}')[0].split(';').includes(q(`${r.p}:${r.v}`)) } }]
    if (r.frames) return [{ say: `Les étapes de \`${r.frames.sel}\``, dom: (c) => { const t = tight(c.css), i = t.indexOf(tight(r.frames.sel) + '{'), bloc = t.slice(i).split('}}')[0].replace(/([{}])0%\{/g, '$1from{').replace(/100%\{/g, 'to{'); return i >= 0 && r.frames.kids.every((k) => { const e = bloc.split(new RegExp(`[{}]${tight(k.sel).replace(/^0%$/, 'from').replace(/^100%$/, 'to')}\\{`))[1]?.split('}')[0].split(';') || []; return k.kids.every((d) => e.includes(tight(`${d.p}:${d.v}`))) }) } }]
    if (r.inner) return r.inner.kids.map((d) => ({ say: `Rangé dans \`${r.sel}\` : \`${r.inner.sel}\` avec \`${d.p}: ${d.v}\``, dom: (c) => { const t = tight(c.css), i = t.indexOf(tight(r.sel) + '{'); return i >= 0 && t.slice(i).replace(/background-color/g, 'background').includes(tight(`${r.inner.sel}{${d.p}:${d.v}}`)) } }))
    const any = free.includes(r.p), name = r.p.startsWith('--') ? `Le nom \`${r.p}\`` : NOM[r.p] || `\`${r.p}\``
    return [{ say: `${name} : ${any ? 'à toi de choisir' : r.v}${many || r.at ? `, pour \`${r.sel}\`` : ''}${r.at ? ', dans la condition' : ''}`, dom: (c) => {
      const get = (p) => (r.at ? c.media(new RegExp(/^@(layer|starting)/.test(r.at) ? r.at.replace(/^@/, '') : r.at.match(/\d+px/)?.[0] ? '\\b' + r.at.match(/\d+px/)[0] : 'reduce'), r.sel, p) : c.top(r.sel, p)), v = get(r.p) || (r.p === 'background' ? get('background-color') : r.p === 'animation' ? ecrit(c.css, r) : '')
      return any ? !!v : !!v && value(r.p, v) === value(r.p, r.v)
    } }]
  })]
}
const VOID = new Set(['img', 'input', 'br', 'meta', 'link'])
const sansNotes = (html) => html.replace(/<!--[\s\S]*?-->/g, '')
export function nodes(html) {
  const all = [], open = []
  // Les notes, la première ligne et le contenu de <style> ne sont pas des éléments de la page.
  html = sansNotes(html).replace(/<!doctype[^>]*>/i, '').replace(/(<style[^>]*>)[\s\S]*?(<\/style>)/gi, '$1$2')
  for (const m of html.matchAll(/<(\/?)([a-z]\w*)([^>]*)>|([^<]+)/gi)) {
    if (m[4]) { if (open.length) open.at(-1).text += m[4]; continue }
    if (m[1]) { open.pop(); continue }
    const n = { tag: m[2].toLowerCase(), attrs: Object.fromEntries([...m[3].matchAll(/([\w-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)].map((a) => [a[1], a[2] ?? a[3] ?? a[4] ?? ''])), text: '', up: open.at(-1), kids: 0 }
    if (n.up) n.up.kids++
    all.push(n); if (!VOID.has(n.tag)) open.push(n)
  }
  return all
}
const attrOk = (k, want, got) => (got == null ? false : k === 'alt' ? got.trim().length > 3 : k === 'content' ? tight(got) === tight(want) : k === 'class' ? want.split(' ').every((x) => got.split(/\s+/).includes(x)) : flat(got).replace(/\/$/, '') === flat(want).replace(/\/$/, ''))
function htmlTests(sol, free) {
  // Une page entière est lue telle qu'elle est écrite : le navigateur, lui, ajoute tout seul les marques oubliées.
  const all = nodes(sol), done = new Set(), out = [], full = all[0]?.tag === 'html', notes = (h) => (h.match(/<!--[\s\S]*?-->/g) || []).filter((x) => x.length > 8).length
  if (/^<!doctype html>/.test(sol)) out.push({ say: '`<!doctype html>`, tout en haut', dom: (c) => /^\s*<!doctype html\s*>/i.test(c.html) })
  for (const n of all) {
    // Le navigateur ajoute tout seul les étages qui manquent dans un tableau.
    const sel = n.up ? `${n.up.tag}${n.up.tag === 'table' ? '' : ' >'} ${n.tag}` : n.tag
    if (done.has(sel)) continue
    done.add(sel)
    const l = all.filter((x) => x.tag === n.tag && (!n.up || x.up?.tag === n.up.tag)), leaf = l.every((x) => !x.kids && !VOID.has(x.tag) && !(full && /^(html|head|body|style)$/.test(x.tag))), at = l.length === 1 ? Object.entries(n.attrs).map(([k, v]) => (k === 'alt' ? 'une description dans `alt`' : `\`${k}${v ? `="${v}"` : ''}\``)).join(' et ') : ''
    out.push({ say: `${l.length > 1 ? l.length + ' × ' : ''}\`<${n.tag}>\`${n.up ? ` dans \`<${n.up.tag}>\`` : ''}${at ? `, avec ${at}` : ''}${leaf ? ` : ${free ? 'ton texte' : l.map((x) => x.text.trim()).join(', ')}` : ''}`, dom: (c) => {
      const got = full ? nodes(c.html).filter((x) => x.tag === n.tag && x.up?.tag === n.up?.tag).map((x) => ({ textContent: x.text, getAttribute: (k) => x.attrs[k] })) : c.all(sel)
      return got.length === l.length && l.every((x, i) => (!leaf || (free ? got[i].textContent.trim() : flat(got[i].textContent) === flat(x.text))) && Object.entries(x.attrs).every(([k, v]) => attrOk(k, v, got[i].getAttribute(k))))
    } })
  }
  if (all.length > 1) out.push({ say: 'Tout est dans le bon ordre', dom: (c) => { const libre = (l) => (full ? l.filter((x) => x.up?.tag !== 'head').map((x) => x.tag) : l.map((x) => x.tag || x.localName)), want = libre(all); let i = 0; for (const t of libre(full ? nodes(c.html) : c.all('body *'))) if (t === want[i]) i++; return i === want.length } })
  if (all.some((n) => !VOID.has(n.tag))) out.push({ say: 'Chaque marque ouverte est fermée', dom: (c) => { const t = sansNotes(c.html).replace(/(<style)[^>]*>[\s\S]*?(<\/style>)/g, '$1>$2'); return [...new Set(all.map((n) => n.tag))].filter((x) => !VOID.has(x)).every((x) => (t.match(new RegExp(`<${x}(?![\\w])`, 'g')) || []).length === (t.match(new RegExp(`</${x}>`, 'g')) || []).length) } })
  // Une page entière a beaucoup de vérifications : on en réunit pour que la liste reste courte.
  const unir = (say, re) => { const l = out.filter((t) => re.test(t.say)); if (l.length > 1) out.splice(out.indexOf(l[0]), 0, { say, dom: (c) => l.every((t) => t.dom(c)) }), l.forEach((t) => out.splice(out.indexOf(t), 1)) }
  if (all.some((n) => n.tag === 'body')) { unir(`Le squelette : \`html\` avec \`lang="${all[0].attrs.lang}"\`, \`head\` et \`body\``, /^`<(html|head|body)>`/); unir('Tout est dans le bon ordre, et chaque marque est fermée', /^Tout est dans|^Chaque marque/) }
  if (notes(sol)) out.push({ say: 'Une note entre `<!--` et `-->`', dom: (c) => notes(c.html) >= notes(sol) })
  return out
}
// Exercice de code. o : libre (réglages au choix), texte (textes au choix), tests (en plus), seuls (à la place), but, was.
export const W = (q, plan, start, sol, hint, o = {}) => {
  const [c0, h0] = typeof start === 'string' ? ['', start] : start, [c1, h1] = typeof sol === 'string' ? ['', sol] : sol, { libre = [], texte, tests = [], seuls, ...more } = o
  return { t: 'code', q, plan, start: page(start), sol: page(sol), hint, tests: seuls || [...cssTests(c0, c1, libre), ...(h0 !== h1 ? htmlTests(h1, texte) : []), ...tests], ...more }
}
// Une explication sans « avant ».
export const I2 = (title, simple, text, code, ...pas) => ({ t: 'info', title, simple, text, code: page(code), view: true, pas })
// La même page, seul le CSS change.
export const S = (q, plan, html, start, sol, hint, o) => W(q, plan, [start, html], [sol, html], hint, o)
// Une explication : la page sans la nouveauté, puis avec.
export const N = (title, simple, text, avant, code, ...pas) => ({ t: 'info', title, simple, text, avant: page(avant), code: page(code), view: true, pas })
export const Q = (q, opts, a, why, code, o) => ({ t: 'choice', q, opts, a, why, code: code && page(code), ...o })
export const M = (q, ...pairs) => ({ t: 'match', q, pairs })
// Trous : dans `code`, les réponses sont entre [[ ]]. `faux` : les autres étiquettes.
export const F = (q, code, faux, why, o) => { const c = page(code), a = [...c.matchAll(/\[\[(.+?)\]\]/g)].map((m) => m[1]), bank = [...a, ...faux].sort((x, y) => (x < y ? -1 : 1)); return { t: 'fill', q, code: c.replace(/\[\[.+?\]\]/g, '___'), bank, a, why, ...o } }
// Ligne fausse : le code juste, la bonne ligne, et ce qui est écrit à la place.
export const B = (q, code, good, bad, why, o) => { const l = page(code).split('\n'), i = l.findIndex((x) => x.trim() === good); if (i < 0) throw Error(`Ligne introuvable : ${good}`); l[i] = l[i].replace(good, bad); return { t: 'bug', q, code: l.join('\n'), line: i + 1, why, ...o } }
export const O = (q, code, why, o) => { const s = W(q, [], typeof code === 'string' ? '' : ['', ''], code, ''); return { t: 'order', q, lines: s.sol.split('\n').filter((x) => x.trim()), src: { t: 'code', tests: s.tests }, why, ...o } }
export const L = (id, key, title, neuf, steps, plus = []) => ({ id, key, title, neuf, steps, plus })
export const dom = (say, x) => ({ say, dom: x })
