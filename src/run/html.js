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
  const prop = (sel, p) => flat(rs).filter((r) => r.selectorText?.split(',').map((x) => x.trim()).includes(sel)).map((r) => r.style?.getPropertyValue(p).trim()).filter(Boolean).pop() || ''
  // Valeur d'un réglage dans un bloc @media / @container dont la condition correspond à re.
  const media = (re, sel, p) => {
    const inside = (list) => list.flatMap((r) => (r.cssRules && !r.selectorText ? (re.test(r.conditionText || r.containerQuery || r.cssText.split('{')[0]) ? flat([...r.cssRules]) : inside([...r.cssRules])) : r.cssRules?.length ? [...r.cssRules].filter((n) => n.cssRules && re.test(n.conditionText || n.cssText.split('{')[0])).flatMap((n) => [...n.cssRules].map((d) => ({ selectorText: d.selectorText || r.selectorText, style: d.style }))) : []))
    return inside(rs).filter((r) => r.selectorText?.split(',').map((x) => x.trim()).includes(sel)).map((r) => r.style?.getPropertyValue(p).trim()).filter(Boolean).pop() || ''
  }
  const script = [...doc.querySelectorAll('script')].map((x) => x.textContent).join('\n')
  const ctx = { media, script, doc, q: (s) => doc.querySelector(s), all: (s) => [...doc.querySelectorAll(s)], text: (s) => doc.querySelector(s)?.textContent.trim() || '', prop, html, css: allCss, js }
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
    f.sandbox = 'allow-scripts'; f.style.cssText = 'position:fixed;width:300px;height:300px;left:-999px;top:0;border:0'; f.tabIndex = -1; f.setAttribute('aria-hidden', 'true')
    f.srcdoc = pageOf({ html }) .replace(/<\/html>$/, `<script>setTimeout(()=>{const before=${read};document.querySelector(${JSON.stringify(click)})?.click();setTimeout(()=>parent.postMessage({key:'${key}',ok:!before&&${read}},'*'),60)},60)<\/script></html>`)
    addEventListener('message', h); document.body.append(f)
  })
}
export function pageOf({ html = '', css = '', js = '', base = BLANK }) {
  const hook = `<script>(()=>{const s=(t,a)=>parent.postMessage({lumio:1,t,x:a.map(v=>typeof v==='object'?JSON.stringify(v):String(v)).join(' ')},'*');for(const k of['log','error'])console[k]=(...a)=>s(k==='log'?'out':'err',a);addEventListener('error',e=>s('err',[e.message]));document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a');if(a)e.preventDefault()});document.addEventListener('submit',e=>e.preventDefault())})()<\/script>`
  return `<!DOCTYPE html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${base}\n${css}</style>${hook}${html}${js ? `<script>${js.replace(/<\/script/gi, '<\\/script')}<\/script>` : ''}</html>`
}
