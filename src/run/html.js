// HTML / CSS : vérifications sur le document analysé + page complète pour l'aperçu.
export const BLANK = 'body{font-family:system-ui,sans-serif;margin:16px;color:#1b1c1f;background:#fff}'
export function split(code) {
  const css = [...code.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join('\n')
  return { css, html: code }
}
function rules(css) {
  try { const s = new CSSStyleSheet(); s.replaceSync(css); return [...s.cssRules] } catch { return [] }
}
export function checkHTML({ html = '', css = '', js = '' }, tests) {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  const allCss = css + '\n' + split(html).css
  const rs = rules(allCss)
  const flat = (list) => list.flatMap((r) => (r.cssRules && !r.selectorText ? flat([...r.cssRules]) : [r]))
  const read = (list, sel, p) => list.filter((r) => r.selectorText?.split(',').map((x) => x.trim()).includes(sel)).map((r) => r.style?.getPropertyValue(p).trim()).filter(Boolean).pop() || ''
  // prop lit partout, top seulement hors des blocs @media et @container.
  const prop = (sel, p) => read(flat(rs), sel, p), top = (sel, p) => read(rs, sel, p)
  // Valeur d'un réglage dans un bloc @media / @container dont la condition correspond à re.
  const media = (re, sel, p) => {
    const inside = (list) => list.flatMap((r) => (r.cssRules && !r.selectorText ? (re.test(r.conditionText || r.containerQuery || r.cssText.split('{')[0]) ? flat([...r.cssRules]) : inside([...r.cssRules])) : r.cssRules?.length ? [...r.cssRules].filter((n) => n.cssRules && re.test(n.conditionText || n.cssText.split('{')[0])).flatMap((n) => [...n.cssRules].map((d) => ({ selectorText: d.selectorText || r.selectorText, style: d.style }))) : []))
    return inside(rs).filter((r) => r.selectorText?.split(',').map((x) => x.trim()).includes(sel)).map((r) => r.style?.getPropertyValue(p).trim()).filter(Boolean).pop() || ''
  }
  const script = [...doc.querySelectorAll('script')].map((x) => x.textContent).join('\n')
  const ctx = { media, script, doc, q: (s) => doc.querySelector(s), all: (s) => [...doc.querySelectorAll(s)], text: (s) => doc.querySelector(s)?.textContent.trim() || '', prop, top, html, css: allCss, js }
  const res = tests.map((t) => { try { return !!(t.dom ? t.dom(ctx) : true) } catch { return false } })
  return { lines: [], error: null, tests: res, ok: res.every(Boolean) }
}
// Fait tourner la page dans un cadre isolé, touche un élément et relit un texte.
export function liveCheck(html, { click, then: [sel, want] }) {
  return new Promise((resolve) => {
    const f = document.createElement('iframe'), key = Math.random().toString(36)
    const read = `document.querySelector(${JSON.stringify(sel)})?.textContent.trim()===${JSON.stringify(want)}`
    const done = (ok) => { clearTimeout(t); removeEventListener('message', h); f.remove(); resolve(ok) }
    const h = (e) => { if (e.source === f.contentWindow && e.data?.key === key) done(e.data.ok) }
    const t = setTimeout(() => done(false), 2500)
    f.sandbox = 'allow-scripts allow-forms'; f.style.cssText = 'position:fixed;width:300px;height:300px;left:-999px;top:0;border:0'; f.tabIndex = -1; f.setAttribute('aria-hidden', 'true')
    f.srcdoc = pageOf({ html }) .replace(/<\/html>$/, `<script>setTimeout(()=>{const before=${read};document.querySelector(${JSON.stringify(click)})?.click();setTimeout(()=>parent.postMessage({key:'${key}',ok:!before&&${read}},'*'),60)},60)<\/script></html>`)
    addEventListener('message', h); document.body.append(f)
  })
}
// Les images des exercices sont inventées (chat.jpg) : un petit dessin les remplace, sauf « absente… » qui montre le texte de alt.
// Une page entière, avec ses réglages. `fichiers` : les autres fichiers du dossier. `cadre` : ce que l'aperçu imite.
//   accents : sans la ligne charset, les accents se cassent. tel : sans la ligne viewport, un téléphone montre la page en tout petit.
const casse = (t) => t.replace(/[^\x00-\x7f]+/g, (x) => new TextDecoder('windows-1252').decode(new TextEncoder().encode(x)))
const meta = (html, re) => (html.replace(/<!--[\s\S]*?-->/g, '').match(/<meta[^>]*>/gi) || []).some((x) => re.test(x))
const sansAccents = (html, cadre) => /accents|tel/.test(cadre) && !meta(html, /charset\s*=\s*["']?utf-8/i)
export function lirePage(html, cadre = '') {
  const t = html.replace(/<!--[\s\S]*?-->/g, ''), dans = (n) => { const m = t.match(new RegExp(`<${n}(?:\\s[^>]*)?>([\\s\\S]*?)</${n}>`, 'i')); return m && [...new DOMParser().parseFromString(`<body><div>${m[1]}</div>`, 'text/html').body.firstChild.children].map((e) => e.localName) }
  const title = t.match(/<title>([^<]*)<\/title>/i)?.[1].trim() || ''
  return { title: sansAccents(html, cadre) ? casse(title) : title, lang: t.match(/<html[^>]*\slang\s*=\s*["']?([a-z]{2})/i)?.[1].toLowerCase(), doctype: /^\s*<!doctype html\s*>/i.test(t), head: dans('head'), body: dans('body') }
}
// Les images inventées dans le style (url("mer.jpg")) et l'affiche d'une vidéo deviennent un dessin, comme les <img>.
const dessin = (n) => { const h = [...n].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7); return 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="480" height="300" viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice"><rect width="480" height="300" fill="hsl(${h} 55% 72%)"/><circle cx="370" cy="80" r="40" fill="hsl(${h + 40} 90% 88%)"/><path d="M0 300V210l130-90 100 80 90-50 160 110v40z" fill="hsl(${h} 40% 42%)"/></svg>`).replace(/[()']/g, (c) => '%' + c.charCodeAt(0).toString(16)) }
const images = (t) => t.replace(/url\(\s*["']?([\w-]+\.(?:jpg|png))["']?\s*\)/g, (_, n) => `url("${dessin(n)}")`).replace(/(<video[^>]*\sposter=)["']([\w-]+\.(?:jpg|png))["']/g, (_, a, n) => `${a}"${dessin(n)}"`)
// La police des leçons : machine.woff2. Elle est lue une fois, puis glissée dans la page.
let police = ''
export async function lirePolice() {
  if (police) return
  const f = (await import('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-800-normal.woff2?url')).default, b = await (await fetch(f)).blob()
  police = await new Promise((ok) => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(b) })
}
export const veutPolice = (t) => !police && /url\(\s*["']?machine\.woff2/.test(t)
export function pageOf({ html = '', css = '', js = '', base = BLANK, cadre = '', fichiers }) {
  if (sansAccents(html, cadre)) html = casse(html)
  html = images(html).replace(/url\(\s*["']?machine\.woff2["']?\s*\)/g, police ? `url("${police}")` : 'local("x")'); css = images(css)
  // Le téléphone en mode sombre : la page qui accepte les deux modes prend le sombre, et les couleurs de départ suivent.
  if (/clair|sombre/.test(cadre)) base += 'body{color:CanvasText;background:Canvas}'
  if (cadre === 'sombre') html = html.replace(/color-scheme\s*:\s*light\s+dark/g, 'color-scheme:dark')
  else if (cadre === 'clair') html = html.replace(/color-scheme\s*:\s*light\s+dark/g, 'color-scheme:light')
  if (cadre === 'tel' && !meta(html, /name\s*=\s*["']?viewport[\s\S]*width=device-width/i)) base += 'html{zoom:.36}'
  if (fichiers) html = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<link\b[^>]*>/gi, (l) => { const f = fichiers[l.match(/href\s*=\s*["']?([^"'\s>]+)/i)?.[1]]; return f && /rel\s*=\s*["']?stylesheet/i.test(l) ? `<style>${f}</style>` : '' })
  const hook = `<script>(()=>{const m=new Map();Object.defineProperty(window,'localStorage',{value:{setItem:(k,v)=>{m.set(String(k),String(v))},getItem:k=>m.has(String(k))?m.get(String(k)):null,removeItem:k=>{m.delete(String(k))},clear:()=>m.clear()}});const s=(t,a)=>parent.postMessage({lumio:1,t,x:a.map(v=>typeof v==='object'?JSON.stringify(v):String(v)).join(' ')},'*');for(const k of['log','error'])console[k]=(...a)=>s(k==='log'?'out':'err',a);addEventListener('error',e=>s('err',[e.message]));addEventListener('error',e=>{const i=e.target;if(i.tagName!=='IMG')return;const n=i.getAttribute('src')||'';if(!/^[\\w-]+\\.(jpg|png)$/.test(n)||/^absente/.test(n))return;const h=[...n].reduce((a,c)=>(a*31+c.charCodeAt(0))%360,7);i.src='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="90"><rect width="120" height="90" fill="hsl('+h+' 55% 72%)"/><circle cx="92" cy="24" r="11" fill="hsl('+(h+40)+' 90% 88%)"/><path d="M0 90V66l34-26 26 22 22-14 38 30v12z" fill="hsl('+h+' 40% 42%)"/><text x="60" y="84" font-family="sans-serif" font-size="11" text-anchor="middle" fill="white">'+n+'</text></svg>')},true);document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a');if(a)e.preventDefault()});document.addEventListener('submit',e=>e.preventDefault())})()<\/script>`
  return `<!DOCTYPE html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${base}\n${css}</style>${hook}${html}${js ? `<script>${js.replace(/<\/script/gi, '<\\/script')}<\/script>` : ''}</html>`
}
