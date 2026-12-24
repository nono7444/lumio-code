// Vérifie une page écrite librement : on l'affiche hors écran et on regarde le vrai résultat.
// Ainsi toutes les bonnes façons d'écrire sont acceptées. Le JavaScript de la page ne tourne pas.
import { BLANK } from './html.js'
const VOID = new Set(['img', 'input', 'br', 'hr', 'meta', 'link', 'source'])
const TAGS = new Set('html head body title style script h1 h2 h3 h4 p a ul ol li img div span b strong em i small button form label input header nav main section article footer br hr meta link select option textarea source figure figcaption aside h5 h6 table thead tbody tr td th video audio iframe svg path circle pre code blockquote mark sup sub time dialog details summary fieldset legend template'.split(' '))
export const flat = (x) => String(x || '').toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[^a-z0-9]/g, '')

// Les fautes de frappe les plus courantes, avec leur ligne. null si rien trouvé.
export function typo(code) {
  const src = code.replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, ' ')), at = (i) => src.slice(0, i).split('\n').length
  const noCss = src.replace(/(<style[^>]*>)([\s\S]*?)(<\/style>|$)/gi, (m, a, b, c) => a + b.replace(/[^\n]/g, ' ') + c)
  const open = []
  for (const m of noCss.matchAll(/<(\/?)([a-zA-Z][\w-]*)((?:"[^"]*"|[^">])*)(>?)/g)) {
    const [, end, raw, rest, close] = m, name = raw.toLowerCase(), line = at(m.index)
    if (!close || rest.includes('<')) return { line, msg: `Il manque un > pour finir la balise ${name}, ou un guillemet est resté ouvert.` }
    if (!TAGS.has(name)) return { line, msg: `La balise ${raw} n’existe pas. Vérifie son nom.` }
    if (!end) { if (!VOID.has(name) && !(/\/\s*$/.test(rest) && /^(path|circle)$/.test(name))) open.push([name, line]); continue }
    if (VOID.has(name)) continue
    const last = open.pop()
    if (!last) return { line, msg: `</${name}> ferme une balise qui n’a pas été ouverte.` }
    if (last[0] !== name) return { line: last[1], msg: `<${last[0]}> est ouverte ligne ${last[1]}, mais </${name}> arrive avant </${last[0]}>.` }
  }
  if (open.length) { const [n, l] = open.pop(); return { line: l, msg: `<${n}> n’est jamais refermée. Ajoute </${n}>.` } }
  for (const m of src.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)) {
    const from = m.index + m[0].indexOf('>') + 1, css = m[1].replace(/\/\*[\s\S]*?\*\//g, (x) => x.replace(/[^\n]/g, ' ')), stack = []
    for (let i = 0; i < css.length; i++) {
      if (css[i] === '{') stack.push(i)
      if (css[i] === '}' && stack.pop() === undefined) return { line: at(from + i), msg: 'Il y a une accolade } en trop.' }
    }
    if (stack.length) return { line: at(from + stack.pop()), msg: 'Cette accolade { n’est jamais refermée. Ajoute }.' }
    const semi = /^[ \t]*-{0,2}[a-z][\w-]*[ \t]*:[^;{}\n]*\n\s*(?:[a-z-][\w-]*[ \t]*:[^;{}\n]*[;}\n]|&)/im.exec(css)
    if (semi) return { line: at(from + semi.index + semi[0].search(/\S/)), msg: 'Il manque un point-virgule ; à la fin de cette ligne.' }
    const eq = /^[ \t]*[a-z-]+[ \t]*=[^;{}\n]*;/im.exec(css)
    if (eq) return { line: at(from + eq.index), msg: 'En CSS, on écrit deux-points : et pas =.' }
    for (const s of css.matchAll(/(?:^|[}\s])([a-z][\w-]*)\s*\{/gi)) if (!TAGS.has(s[1].toLowerCase()) && new RegExp(`class="[^"]*\\b${s[1]}\\b`).test(src)) return { line: at(from + s.index + s[0].indexOf(s[1])), msg: `${s[1]} est une classe : mets un point devant, .${s[1]}` }
  }
  return null
}
const DESSIN = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200'/%3E".replaceAll(' ', '%20')
const frame = (html) => new Promise((ok, no) => {
  const f = document.createElement('iframe'), t = setTimeout(() => { f.remove(); no(new Error('page')) }, 4000)
  f.sandbox = 'allow-same-origin'; f.tabIndex = -1; f.setAttribute('aria-hidden', 'true')
  f.style.cssText = 'position:fixed;left:-3000px;top:0;width:390px;height:800px;border:0;visibility:hidden'
  f.onload = () => { clearTimeout(t); ok(f) }
  // Les fausses adresses d'images ne sont pas chargées.
  f.srcdoc = `<!DOCTYPE html><html lang="fr"><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:"><meta name="viewport" content="width=device-width"><style>${BLANK}</style>${html}</html>`
  document.body.append(f)
})
export async function checkPage(code, goals) {
  const f = await frame(code), d = f.contentDocument, w = f.contentWindow
  // Seulement le style écrit dans la page : un fichier relié n'existe pas ici.
  const feuilles = [...d.styleSheets].slice(1).filter((x) => x.ownerNode?.localName === 'style')
  // Chaque image reçoit un dessin, sinon le navigateur ignore sa largeur. Son `src` ne change pas.
  await Promise.all([...d.images].map((i) => { i.srcset = DESSIN; return i.decode().catch(() => {}) }))
  // La page peut avoir été calculée avant que le cadre ait sa taille : on le redimensionne pour que vh et vw soient justes.
  for (const h of [700, 800]) { f.style.height = h + 'px'; void f.offsetHeight; void d.documentElement.offsetHeight; w.getComputedStyle(d.body).height }
  const css = [...code.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join('\n').replace(/\/\*[\s\S]*?\*\//g, '')
  const all = (s) => [...d.querySelectorAll(s)], cs = (el, p) => w.getComputedStyle(el).getPropertyValue(p).trim()
  const probe = d.createElement('i'); d.body.append(probe)
  const color = (v) => { probe.style.color = ''; probe.style.color = v; return cs(probe, 'color') }
  const shape = (v) => { probe.style.cssText = 'display:inline-block;transform:' + v; return cs(probe, 'transform') }
  const rules = [], keys = []
  const walk = (list, cond) => { for (const r of list) { if (r.selectorText) { rules.push({ sel: r.selectorText, style: r.style, cond }); if (r.cssRules?.length) walk([...r.cssRules].map((x) => (x.selectorText ? { selectorText: x.selectorText.replaceAll('&', r.selectorText), style: x.style, cssRules: x.cssRules } : x)), cond) } else if (r.type === 7) keys.push(r); else if (r.cssRules) walk(r.cssRules, cond + ' ' + r.cssText.split('{')[0]) } }
  for (const s of feuilles) walk(s.cssRules, '')
  const c = {
    code, css, d, all, q: (s) => d.querySelector(s), cs, color, rules,
    has: (s, txt) => all(s).some((e) => flat(e.textContent).includes(flat(txt))),
    every: (s, fn) => { const l = all(s); return l.length > 0 && l.every(fn) },
    is: (s, p, v) => c.every(s, (e) => cs(e, p) === v),
    cols: (s) => { const e = d.querySelector(s); return !e || cs(e, 'display') !== 'grid' ? 0 : cs(e, 'grid-template-columns').split(' ').filter((x) => parseFloat(x) > 0).length },
    at: (px, fn) => { f.style.width = px + 'px'; void f.offsetWidth; void d.documentElement.offsetWidth; try { return fn() } finally { f.style.width = '390px'; void f.offsetWidth; void d.documentElement.offsetWidth } },
    // Même forme : on compare le résultat calculé par le navigateur, à un cheveu près.
    sameShape: (got, want) => { probe.style.cssText = 'display:inline-block;transform:' + want; const n = (x) => (x === 'none' ? 'matrix(1, 0, 0, 1, 0, 0)' : x).match(/-?[\d.]+(?:e-?\d+)?/g).map(Number), a = n(got), b = n(cs(probe, 'transform')); return a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) < 0.002) },
    // Un état (:hover, :active) ne se voit pas dans une page au repos : on lit la règle qui vise ces éléments.
    state: (s, etat, p, v) => all(s).length > 0 && all(s).every((e) => rules.some((r) => !r.cond.trim() && r.sel.split(',').some((x) => x.includes(':' + etat) && e.matches(x.replaceAll(':' + etat, '').trim() || '*')) && (p === 'background' ? color(r.style.backgroundColor) === color(v) && r.style.backgroundColor : p === 'transform' ? r.style.transform && c.sameShape(r.style.transform.startsWith('matrix') ? r.style.transform : shape(r.style.transform), v) : +r.style.getPropertyValue(p) === +v && r.style.getPropertyValue(p) !== ''))),
    frames: (name, p, from, to) => { const k = keys.filter((x) => x.name === name).at(-1); const at = (t) => [...(k?.cssRules || [])].filter((x) => x.keyText.split(',').some((y) => y.trim() === t)).map((x) => x.style.getPropertyValue(p)).filter(Boolean).pop(); return !!k && +(at('0%') ?? 1) === +from && +(at('100%') ?? 1) === +to && (at('0%') ?? at('100%')) !== undefined },
    usesVar: (s, p, name) => all(s).some((e) => rules.some((r) => { try { return e.matches(r.sel) && new RegExp(`var\\(\\s*--${name}\\b`).test(r.style.cssText) } catch { return false } })),
    nests: (s, inner) => { const want = inner.replace(/\s/g, ''), find = (l) => [...l].some((r) => r.selectorText && ((r.selectorText.split(',').some((x) => x.trim() === s) && [...r.cssRules].some((k) => k.selectorText && [want, want.replace('&', '')].includes(k.selectorText.replace(/\s/g, '')))) || find(r.cssRules))); return feuilles.some((x) => find(x.cssRules)) },
    // Sans les transitions, pour lire tout de suite la couleur d'arrivée.
    still: (fn) => { const s = d.createElement('style'); s.textContent = '*{transition:none!important}'; d.body.append(s); try { return fn() } finally { s.remove() } },
  }
  const tests = goals.map((g) => { try { return !!g.ok(c) } catch { return false } })
  f.remove()
  return { tests, ok: tests.every(Boolean) }
}
