// Python : MicroPython compilé en WebAssembly, dans un Worker. Fonctionne hors ligne.
import { MODULES, DEBUT, ESSAIS, preparer } from './pylib.js'
let assets
async function load() {
  assets ||= Promise.all([
    import('@micropython/micropython-webassembly-pyscript/micropython.mjs?raw'),
    import('../../node_modules/@micropython/micropython-webassembly-pyscript/micropython.wasm?url&inline'),
  ]).then(([src, wasm]) => {
    const bin = atob(wasm.default.split(',')[1]); const bytes = new Uint8Array(bin.length)
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
    const code = src.default + `
;self.onmessage=async({data})=>{
  self.fetch=async()=>new Response(data.wasm,{headers:{'content-type':'application/wasm'}});
  const mp=await loadMicroPython({url:'https://local/micropython.wasm',heapsize:8388608,stdout:x=>postMessage({t:'out',x})});
  mp.globals.set('__in',JSON.stringify(data.input||[]));
  mp.runPython('import builtins as __b, json as __j\\n__q=__j.loads(__in)\\ndef __i(p=""):\\n  v=__q.pop(0) if __q else ""\\n  print(str(p)+v)\\n  return v\\n__b.input=__i\\nif not hasattr(__b,"FileNotFoundError"):\\n  __b.FileNotFoundError=OSError');
  mp.FS.mkdir('/.lib');mp.FS.mkdir('/.lib/fastapi');for(const n in data.modules)mp.FS.writeFile('/.lib/'+n,data.modules[n]);
  for(const n in data.fichiers){const d=n.split('/').slice(0,-1);d.forEach((_,i)=>{try{mp.FS.mkdir(d.slice(0,i+1).join('/'))}catch{}});mp.FS.writeFile(n,data.fichiers[n])}
  mp.runPython(data.debut);
  postMessage({t:'ready'});
  try{mp.runPython(data.code);if(data.essais.length){mp.runPython(data.lanceur);mp.runPython('__essais('+JSON.stringify(data.essais)+')')}}catch(e){postMessage({t:'fatal',x:e.message});return}
  data.tests.forEach((s,i)=>{let ok=false;try{mp.runPython(s.check?s.check+'\\n__r = bool(__ok)':'__r = bool('+s.py+')');ok=mp.globals.get('__r')===true}catch{}postMessage({t:'test',i,ok})});
  postMessage({t:'end'});
};`
    return { url: URL.createObjectURL(new Blob([code], { type: 'text/javascript' })), bytes }
  }).catch((e) => { assets = null; throw e })
  return assets
}
const FR = [
  [/NameError: name '(.+)' isn't defined/, (m) => `« ${m[1]} » n'existe pas. Vérifie l'orthographe, ou mets des guillemets si c'est du texte.`],
  [/IndentationError|unexpected indent|unindent/, () => `Problème de décalage : les lignes d'un même bloc commencent au même niveau (4 espaces).`],
  [/SyntaxError/, () => `Python ne comprend pas cette ligne. Cherche un deux-points :, une parenthèse ou un guillemet oublié.`],
  [/unsupported types for (?:__\w+__): '(\w+)', '(\w+)'/, (m) => `Tu mélanges deux types : ${m[1]} et ${m[2]}. Convertis avec str() ou int().`],
  [/AttributeError: '(.+)' object has no attribute '(.+)'/, (m) => `« .${m[2]} » n'existe pas sur ${m[1]} dans ce Python embarqué.`],
  [/ImportError: no module named '(.+)'/, (m) => `Le module « ${m[1]} » n'est pas inclus dans ce Python embarqué.`],
  [/KeyError: (.+)/, (m) => `La clé ${m[1]} n'existe pas dans le dictionnaire.`],
  [/IndexError/, () => `Tu demandes un élément qui n'existe pas. La liste commence à 0.`],
  [/ZeroDivisionError/, () => `Division par zéro.`],
]
export async function runPy(code, { tests = [], input = [], timeout = 4000, fichiers = {} } = {}) {
  const lines = [], results = tests.map(() => false)
  let a
  try { a = await load() } catch { return { lines, tests: results, ok: false, error: { msg: 'Python ne s’est pas chargé. Vérifie ta connexion et relance.' } } }
  return new Promise((resolve) => {
    const w = new Worker(a.url, { type: 'module' })
    let error = null, done = false, timer
    const finish = () => { if (done) return; done = true; clearTimeout(timer); w.terminate(); resolve({ lines, error, tests: results, ok: !error && results.every(Boolean) }) }
    timer = setTimeout(() => { error = { msg: 'Python met trop de temps à démarrer. Relance.' }; finish() }, 15000)
    w.onmessage = ({ data }) => {
      if (data.t === 'ready') { clearTimeout(timer); timer = setTimeout(() => { error = { msg: `Arrêté après ${timeout / 1000} s : ton code tourne sans fin.` }; finish() }, timeout) }
      else if (data.t === 'out') { if (lines.length < 300) lines.push({ kind: 'out', text: data.x }) }
      else if (data.t === 'test') results[data.i] = data.ok
      else if (data.t === 'fatal') {
        const last = data.x.trim().split('\n').pop(); const ln = [...data.x.matchAll(/line (\d+)/g)].pop()?.[1]
        const hit = FR.find(([re]) => re.test(data.x))
        error = { msg: last, line: ln && +ln, help: hit?.[1](data.x.match(hit[0])) }; finish()
      } else finish()
    }
    w.onerror = (e) => { error = { msg: e.message || 'Python ne démarre pas sur ce navigateur.' }; finish() }
    const lisibles = Object.fromEntries(Object.entries(fichiers).map(([n, c]) => [n, /\.py$/.test(n) ? preparer(c) : c]))
    w.postMessage({ code: preparer(code), fichiers: lisibles, modules: MODULES, debut: DEBUT, lanceur: ESSAIS, essais: [...code.matchAll(/^def (test_\w+)\(\)/gm)].map((m) => m[1]), tests: tests.map((t) => ({ py: t.py, check: t.check })), input, wasm: a.bytes })
  })
}
