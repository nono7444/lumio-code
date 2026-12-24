// React et React Native : compile le TSX, puis l'affiche dans un cadre isolé avec le moteur d'aperçu.
import { makeNet } from './net.js'
import { explain } from './js.js'
let mod
const load = () => (mod ||= Promise.all([import('typescript'), import('./gen/react.txt?raw')]).then(([t, r]) => ({ ts: t.default || t, rt: r.default.replace(/<\/script/gi, '<\\/script') })).catch((e) => { mod = null; throw e }))
const safe = (s) => s.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--')
export async function pageReact(code, { tests, tv, key = 'vue', fichiers = {}, nomf = 'App.tsx' } = {}) {
  const { ts, rt } = await load()
  const traduire = (c) => ts.transpileModule(c, { fileName: 'App.tsx', reportDiagnostics: true, compilerOptions: { jsx: ts.JsxEmit.React, module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true } })
  const o = traduire(code)
  // Les autres fichiers du dossier : chacun devient un module, et les .css vont dans la page. Tailwind est le vrai, chargé seulement si besoin.
  const css = Object.entries(fichiers).filter(([n]) => /\.css$/.test(n)).map(([, c]) => c).join('\n'), tw = /@import "tailwindcss"/.test(css) ? (await import('../../node_modules/@tailwindcss/browser/dist/index.global.js?raw')).default : ''
  const autres = Object.entries(fichiers).filter(([n]) => /\.[jt]sx?$/.test(n)).map(([n, c]) => `${JSON.stringify(n)}:function(require,module,exports){const React=__require('react').default;${traduire(c).outputText}\n}`).join(',')
  const d = o.diagnostics?.[0]
  if (d) return { error: { line: d.file.getLineAndCharacterOfPosition(d.start).line + 1, msg: ts.flattenDiagnosticMessageText(d.messageText, '\n'), help: 'Le code n’est pas compris. Vérifie les accolades, les parenthèses et la fermeture des balises.' } }
  const run = tests ? `(async()=>{const r=[];await __t.wait(80);for(const f of [${tests.map((t) => `async(t)=>(${t.ui || 'true'})`).join(',')}]){try{r.push(!!(await f(__t)))}catch(e){r.push(false)}}__say({done:r})})()` : ''
  return { html: `<!DOCTYPE html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body,#root{height:100%;margin:0}#root{display:flex;flex-direction:column;overflow:auto}body{font-family:system-ui,sans-serif;background:#fff}${tv ? '*:focus{outline:none}' : ''}</style>${css && `<style${tw ? ' type="text/tailwindcss"' : ''}>${css}</style>`}${tw && `<script>${safe(tw)}</script>`}<div id="root"></div>
<script>globalThis.__tv=${!!tv};globalThis.__say=(m)=>parent.postMessage({lumioKey:${JSON.stringify(key)},...m},'*');globalThis.__fail=(e)=>__say({fatal:String(e&&e.message||e)});addEventListener('error',e=>__fail(e.error||e.message));addEventListener('unhandledrejection',e=>__fail(e.reason));for(const k of['log','warn','error']){console[k]=(...a)=>__say({log:a.map(v=>typeof v==='string'?v:v instanceof Error?v.message:JSON.stringify(v)).join(' '),k})}const __net=(${safe(makeNet.toString())})();globalThis.fetch=__net.fetch;globalThis.__calls=__net.calls;globalThis.__down=__net.setDown;</script>
<script>${rt}</script>
<script>(()=>{const exports={},module={exports};const require=__modules({${safe(autres)}},${JSON.stringify(nomf)},module);const React=__require('react').default;(function(exports){${safe(o.outputText)}\n})(module.exports);__mount(module.exports.default)})();${run && safe(run)}</script></html>` }
}
export async function runReact(code, { tests = [], tv, fichiers, nomf } = {}) {
  const key = Math.random().toString(36), lines = []
  const no = (error) => ({ lines, error, tests: tests.map(() => false), ok: false })
  let p
  try { p = await pageReact(code, { tests, tv, key, fichiers, nomf }) } catch { return no({ msg: 'React ne s’est pas chargé. Vérifie ta connexion et relance.' }) }
  if (p.error) return no(p.error)
  return new Promise((resolve) => {
    const f = document.createElement('iframe')
    const done = (r) => { clearTimeout(t); removeEventListener('message', h); f.remove(); resolve(r) }
    const h = (e) => {
      if (e.source !== f.contentWindow || e.data?.lumioKey !== key) return
      const m = e.data
      if (m.fatal) done(no({ msg: m.fatal, help: explain(m.fatal) || undefined }))
      else if (m.done) { const r = m.done.map((ok, i) => ok && (!tests[i].src || tests[i].src.test(code))); done({ lines, error: null, tests: r, ok: r.every(Boolean) }) }
      else if (m.log !== undefined && lines.length < 50 && m.k !== 'warn') lines.push({ kind: m.k === 'error' ? 'err' : 'out', text: m.log })
    }
    const t = setTimeout(() => done(no({ msg: 'L’écran ne répond pas. Cherche une boucle sans fin, souvent un setState hors d’un appui ou d’un useEffect.' })), 9000)
    f.sandbox = 'allow-scripts'; f.tabIndex = -1; f.setAttribute('aria-hidden', 'true')
    f.style.cssText = 'position:fixed;left:-2000px;top:0;border:0;width:' + (tv ? 960 : 390) + 'px;height:' + (tv ? 540 : 700) + 'px'
    f.srcdoc = p.html; addEventListener('message', h); document.body.append(f)
  })
}
