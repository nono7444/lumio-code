// Exécute du JavaScript dans un Worker : isolé de l'appli, et arrêté tout seul en cas de boucle infinie.
const PRELUDE = `const __f=v=>typeof v==='string'?v:v===undefined?'undefined':typeof v==='function'?'[Function: '+(v.name||'anonyme')+']':v instanceof Error?v.name+': '+v.message:(()=>{try{return JSON.stringify(v,null,Array.isArray(v)&&v.every(x=>typeof x!=='object')?0:1)?.replace(/\\n\\s*/g,' ')??String(v)}catch{return String(v)}})();const __s=t=>(...a)=>postMessage({t,x:a.map(__f).join(' ')});console.log=console.info=__s('out');console.warn=__s('out');console.error=__s('err');self.__tests=[];self.addEventListener('unhandledrejection',e=>{e.preventDefault();postMessage({t:'fatal',x:String(e.reason?.message||e.reason)})});`

import { makeNet } from './net.js'
import { makeExpress } from './express.js'
// Ajouté seulement quand le code parle à un serveur ou utilise Express.
const NODE = (fichiers = {}) => `const __net=(${makeNet.toString()})();self.fetch=__net.fetch;const __calls=__net.calls,__down=__net.setDown;const __ex=(${makeExpress.toString()})(${JSON.stringify(fichiers)});self.WebSocket=__ex.WebSocket;const __req=__ex.request;self.process={env:{TRACKER_KEY:'cle-tracker',JELLYFIN_URL:'http://jellyfin:8096',JELLYFIN_KEY:'cle-jellyfin',RADARR_KEY:'cle-radarr',SONARR_KEY:'cle-sonarr',PROWLARR_KEY:'cle-prowlarr',ALLDEBRID_KEY:'cle-alldebrid',PORT:'3456'},__l:{},on(n,f){this.__l[n]=f},emit(n){this.__l[n]?.()},exit(){}};`
// Les outils de test de Node, en plus petit : chaque test affiche s'il passe. Le stockage du navigateur n'existe pas dans un Worker.
const TEST = `const __pareil=(a,b)=>JSON.stringify(a)===JSON.stringify(b)&&typeof a===typeof b;const __rate=(m)=>{throw Object.assign(new Error(m),{name:'AssertionError'})};const __assert=Object.assign((v,m)=>{v||__rate(m||'attendu : vrai')},{ok:(v,m)=>{v||__rate(m||'attendu : vrai')},equal:(a,b,m)=>{Object.is(a,b)||__rate(m||'reçu '+__f(a)+', attendu '+__f(b))},deepEqual:(a,b,m)=>{__pareil(a,b)||__rate(m||'reçu '+__f(a)+', attendu '+__f(b))},throws:(f)=>{let e;try{f()}catch(x){e=x}e||__rate('aucune erreur')}});const __test=(n,f)=>{const ok=()=>console.log('✔ '+n),non=(e)=>console.log('✖ '+n+' : '+e.message);try{const r=f();return r?.then?r.then(ok,non):ok()}catch(e){non(e)}};`
const GARDE = `self.localStorage=(()=>{const m=new Map();return{setItem:(k,v)=>{m.set(String(k),String(v))},getItem:(k)=>m.has(String(k))?m.get(String(k)):null,removeItem:(k)=>{m.delete(String(k))},clear:()=>m.clear()}})();`
// zod en plus petit : mêmes noms, mêmes réponses pour ce que les leçons utilisent.
const ZOD = `const __z=(()=>{const S=(voir)=>{const s={__voir:voir,safeParse(x){const issues=[],data=voir(x,[],issues);return issues.length?{success:false,error:{issues}}:{success:true,data}},parse(x){const r=s.safeParse(x);if(r.success)return r.data;throw Object.assign(new Error(r.error.issues.map(i=>(i.path.join('.')||'valeur')+' : '+i.message).join(', ')),{name:'ZodError',issues:r.error.issues})},optional:()=>S((x,p,i)=>x===undefined?x:voir(x,p,i)),nullable:()=>S((x,p,i)=>x===null?x:voir(x,p,i))};return s};const sorte=(t,nom)=>(x,p,i)=>{typeof x===t&&!Number.isNaN(x)||i.push({path:p,message:nom+' attendu'});return x};const plus=(voir,taille)=>{const s=S(voir),aj=(bon,m)=>plus((x,p,i)=>{const n=i.length,v=voir(x,p,i);if(i.length===n&&!bon(x))i.push({path:p,message:m});return v},taille);s.min=(n,m)=>aj(x=>taille(x)>=n,m||'minimum '+n);s.max=(n,m)=>aj(x=>taille(x)<=n,m||'maximum '+n);s.int=()=>aj(Number.isInteger,'nombre entier attendu');return s};return{string:()=>plus(sorte('string','texte'),x=>x.length),number:()=>plus(sorte('number','nombre'),x=>x),boolean:()=>S(sorte('boolean','vrai ou faux')),enum:(l)=>S((x,p,i)=>{l.includes(x)||i.push({path:p,message:'choix attendu : '+l.join(', ')});return x}),array:(s)=>S((x,p,i)=>{if(!Array.isArray(x)){i.push({path:p,message:'liste attendue'});return x}return x.map((v,k)=>s.__voir(v,[...p,k],i))}),object:(o)=>S((x,p,i)=>{if(typeof x!=='object'||!x||Array.isArray(x)){i.push({path:p,message:'fiche attendue'});return x}const r={};for(const k in o){const v=o[k].__voir(x[k],[...p,k],i);if(k in x)r[k]=v}return r})}})();`
// Une petite page pour TypeScript, qui n'a pas d'aperçu : les éléments de index.html, retrouvés par leur nom.
const PAGE = (html) => { const l = [...new DOMParser().parseFromString(html, 'text/html').querySelectorAll('[id]')].map((e) => ({ id: e.id, tag: e.localName, value: e.value ?? '', checked: !!e.checked, disabled: !!e.disabled, textContent: e.textContent })); return `self.HTMLElement=class extends EventTarget{click(){this.dispatchEvent(new Event('click'))}};self.HTMLInputElement=class extends HTMLElement{};self.HTMLButtonElement=class extends HTMLElement{};self.document=(()=>{const l=${JSON.stringify(l)}.map(({tag,...x})=>Object.assign(new({input:HTMLInputElement,button:HTMLButtonElement}[tag]||HTMLElement)(),x,{tag}));return{querySelector:s=>l.find(e=>'#'+e.id===s||e.tag===s)||null}})();` }
// Hacher un mot de passe : mêmes noms que Node, avec un calcul bien plus simple. Assez pour l'exercice, jamais pour de vrai.
const SECRET = `const __oct=(l)=>({l,length:l.length,toString:(f)=>f==='hex'?l.map(x=>x.toString(16).padStart(2,'0')).join(''):String.fromCharCode(...l)});const __crypto={randomBytes:(n)=>__oct([...crypto.getRandomValues(new Uint8Array(n))]),randomUUID:()=>crypto.randomUUID(),scryptSync:(m,s,n)=>{let h=2166136261;const t=String(s)+'|'+m,r=[];for(let k=0;k<n;k++){for(let i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i)^k,16777619)>>>0;r.push((h>>>13)&255)}return __oct(r)}};`
// SQLite dans le Worker, avec les noms de node:sqlite.
let base
const SQLITE = () => (base ||= Promise.all([import('sql.js/dist/sql-wasm-browser.js?raw'), import('../../node_modules/sql.js/dist/sql-wasm-browser.wasm?url&inline')]).then(([m, w]) => {
  return URL.createObjectURL(new Blob([`var module={exports:{}},exports=module.exports;${m.default}\nconst SQL=await (module.exports.default||module.exports)({wasmBinary:Uint8Array.from(atob(${JSON.stringify(w.default.split(',')[1])}),(c)=>c.charCodeAt(0))});
export class DatabaseSync{constructor(){this.db=new SQL.Database();this.db.run('PRAGMA foreign_keys = ON')}exec(q){this.db.exec(q)}close(){this.db.close()}prepare(q){const db=this.db,lire=(a)=>{const s=db.prepare(q),nom=a.length===1&&a[0]&&typeof a[0]==='object';s.bind(nom?Object.fromEntries(Object.entries(a[0]).flatMap(([k,v])=>[':','$','@'].map(p=>[p+k,v]))):a);const l=[];while(s.step())l.push(s.getAsObject());s.free();return l};db.prepare(q).free();return{all:(...a)=>lire(a),get:(...a)=>lire(a)[0],run:(...a)=>{lire(a);return{changes:db.getRowsModified(),lastInsertRowid:db.exec('SELECT last_insert_rowid()')[0].values[0][0]}}}}}`], { type: 'text/javascript' }))
}).catch((e) => { base = null; throw e }))
const LOCAL = { 'node:crypto': '{default:__crypto,...__crypto}', crypto: '{default:__crypto,...__crypto}', cors: '{default:__ex.cors}', helmet: '{default:__ex.helmet}', 'cookie-parser': '{default:__ex.cookieParser}', multer: '{default:__ex.multer}', supertest: '{default:__ex.supertest}', ws: '{WebSocketServer:__ex.WebSocketServer,default:__ex.WebSocket}','node:sqlite': 'await import(self.__sqlite)', zod: '{z:__z}', express: '{default:__ex.express,Router:__ex.express.Router}', 'node:test': '{default:__test,test:__test}', 'node:assert': '{default:__assert}', 'node:assert/strict': '{default:__assert}' }
const NEEDS = /['"](?:ws|cors|helmet|multer|supertest)['"]|['"]express['"]|jellyfin|radarr|sonarr|prowlarr|alldebrid|lumio:3456|api\.test|tracker[:.]|archive\.org|process\.|__req|__calls/i
const CDN = 'https://cdn.jsdelivr.net/npm/'

export const FR_ERRORS = [
  // Safari / iPhone
  [/Can't find variable: (\S+)/, (m) => `« ${m[1]} » n'existe pas. Vérifie l'orthographe, ou déclare-le avec let ou const.`],
  [/Attempted to assign to readonly property/, () => `Une const ne peut pas changer de valeur. Utilise let si elle doit changer.`],
  [/Cannot declare a \w+ variable twice: '(.+)'/, (m) => `« ${m[1]} » est déjà déclaré plus haut. Garde un seul let ou const.`],
  [/Cannot access uninitialized variable/, () => `Une variable est utilisée avant la ligne qui la crée.`],
  [/(undefined|null) is not an object/, (m) => `Tu lis une info sur quelque chose de vide (${m[1]}).`],
  [/Unexpected EOF/, () => `Il manque un guillemet, une accolade } ou une parenthèse ) .`],
  // Chrome / Android
  [/(\S+) is not defined/, (m) => `« ${m[1]} » n'existe pas. Vérifie l'orthographe, ou déclare-le avec let ou const.`],
  [/Assignment to constant variable/, () => `Une const ne peut pas changer de valeur. Utilise let si elle doit changer.`],
  [/Identifier '(.+)' has already been declared/, (m) => `« ${m[1]} » est déjà déclaré plus haut. Garde un seul let ou const.`],
  [/Cannot access '(.+)' before initialization/, (m) => `« ${m[1]} » est utilisé avant la ligne qui le crée.`],
  [/(.+) is not a function/, (m) => `« ${m[1]} » n'est pas une fonction.`],
  [/Cannot read propert(?:y|ies) of (undefined|null).*reading '(.+)'/, (m) => `Tu lis « .${m[2]} » sur quelque chose de vide (${m[1]}).`],
  [/missing \) after argument list/, () => `Il manque une parenthèse ) ou un guillemet.`],
  [/Unexpected end of input/, () => `Il manque une accolade } ou une parenthèse ) à la fin.`],
  [/Invalid or unexpected token/, () => `Un caractère n'a rien à faire là. Souvent, un guillemet n'est pas refermé.`],
  [/Unexpected (?:token|identifier|string|number)\s*'?([^']*)'?/, (m) => `Le code n'est pas compris${m[1] ? ` autour de « ${m[1]} »` : ''}. Regarde juste avant : il manque peut-être un signe.`],
]
export function explain(msg) {
  for (const [re, f] of FR_ERRORS) { const m = msg.match(re); if (m) return f(m) }
  return null
}

// Remplace  import x from 'paquet'  par un chargement du paquet npm depuis jsDelivr, sur la même ligne.
export function rewriteImports(code) {
  const pkgs = []
  let n = 0
  const out = code.replace(/^([ \t]*)import\s+(?:([^'"\n]+?)\s+from\s+)?(['"])([^'"\n]+)\3;?/gm, (all, sp, what, _q, name) => {
    if (/^\./.test(name)) return all
    const url = /^https?:/.test(name) ? name : `${CDN}${name}/+esm`, id = `__m${n++}`
    if (!LOCAL[name]) pkgs.push(name)
    let js = `${sp}const ${id}=${LOCAL[name] || `await import(${JSON.stringify(url)})`};`
    const named = what?.match(/\{([^}]*)\}/)?.[1], star = what?.match(/\*\s+as\s+(\w+)/)?.[1], def = what?.replace(/\{[^}]*\}|\*\s+as\s+\w+/g, '').replace(/,/g, '').trim()
    if (def) js += `const ${def}=${id}.default;`
    if (star) js += `const ${star}=${id};`
    if (named) js += `const {${named.replace(/\bas\b/g, ':')}}=${id};`
    return js
  })
  return { code: out, pkgs }
}

// fichiers : les autres fichiers du dossier ({ 'prix.js': '…' }). Chacun devient une adresse que l'import peut charger.
function relier(code, fichiers, urls) {
  return code.replace(/(\bfrom\s*|\bimport\s*)(['"])\.\/([\w.-]+)\2/g, (all, mot, _q, nom) => {
    const n = fichiers?.[nom] == null ? `${nom}.js` : nom
    if (fichiers?.[n] == null) return all
    urls[n] ||= URL.createObjectURL(new Blob([relier(rewriteImports(fichiers[n]).code, fichiers, urls)], { type: 'text/javascript' }))
    return `${mot}"${urls[n]}"`
  })
}

export async function runJS(source, { tests = [], timeout = 4000, fichiers } = {}) {
  const tout = source + Object.values(fichiers || {}).join('\n'), sqlite = /['"]node:sqlite['"]/.test(tout) ? await SQLITE() : ''
  return new Promise((resolve) => {
    const urls = {}, { code: lu, pkgs } = rewriteImports(source), code = relier(lu, fichiers, urls)
    const partage = Object.values(fichiers || {}).some((c) => /\bfrom\s*['"][^.'"]/.test(c))
    const isModule = partage || pkgs.length > 0 || !!sqlite || /(^|\n)\s*(import|export)\s/.test(code) || /(^|\n)\s*(?:(?:const|let|var)\s+[^=\n]+=\s*)?\(*await\s/.test(code)
    const wait = /__req|express|supertest|WebSocket|node:sqlite|setTimeout|fetch|Promise|async|await/.test(source + tests.map((t) => t.js).join())
    const checks = tests.map((t, i) => `try{postMessage({t:'test',i:${i},ok:!!(${wait ? 'await ' : ''}(${t.js}))})}catch(e){postMessage({t:'test',i:${i},ok:false})}`).join('\n')
    // Tout sur la 1re ligne avant le code : les numéros de ligne des erreurs restent justes.
    const node = (NEEDS.test(tout + tests.map((t) => t.js).join()) ? NODE(fichiers) : '') + (/localStorage/.test(source) ? GARDE : '') + (sqlite ? `self.__sqlite=${JSON.stringify(sqlite)};` : '') + (/['"](?:node:)?crypto['"]/.test(tout) ? SECRET : '') + (/['"]zod['"]/.test(tout) ? ZOD : '') + (fichiers?.['index.html'] ? PAGE(fichiers['index.html']) : '') + (/['"]node:(test|assert)/.test(tout) ? TEST : '')
    // Un autre fichier se sert d'un paquet : les outils doivent être prêts avant lui, donc dans un premier module.
    const avant = partage && `import ${JSON.stringify(URL.createObjectURL(new Blob([`${PRELUDE}${node};for(const n of ['__ex','__req','__calls','__down','__net','__z','__test','__assert','__crypto'])try{self[n]=eval(n)}catch{}`], { type: 'text/javascript' })))};`
    const shift = (avant || node).split('\n').length - 1
    const src = `${avant || PRELUDE + node}${code}\n;${wait ? `setTimeout(async()=>{${checks}\npostMessage({t:'end'})},${tests.length ? 400 : 1500});` : `${checks}\n;postMessage({t:'end'});`}`
    const url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }))
    const lines = [], results = tests.map(() => false)
    let worker, error = null, done = false
    const finish = () => {
      if (done) return
      done = true; clearTimeout(timer); worker?.terminate(); [url, ...Object.values(urls)].forEach((u) => URL.revokeObjectURL(u))
      resolve({ lines, error, tests: results, ok: !error && results.every(Boolean) })
    }
    const fail = (msg, line) => { error = { msg, line, help: explain(msg) }; finish() }
    const timer = setTimeout(() => fail(pkgs.length ? `Le paquet ${pkgs.join(', ')} ne répond pas. Vérifie son nom et ta connexion.` : `Arrêté après ${timeout / 1000} s : ton code tourne sans fin.`), pkgs.length ? 15000 : timeout)
    try { worker = new Worker(url, isModule ? { type: 'module' } : undefined) } catch (e) { return fail(String(e.message || e)) }
    worker.onmessage = ({ data }) => {
      if (data.t === 'test') results[data.i] = data.ok
      else if (data.t === 'end') finish()
      else if (data.t === 'fatal') fail(data.x)
      else if (lines.length < 300) lines.push({ kind: data.t, text: data.x })
      else if (lines.length === 300) { lines.push({ kind: 'err', text: '… affichage coupé après 300 lignes' }); finish() }
    }
    worker.onerror = (e) => { e.preventDefault?.(); fail(e.message ? e.message.replace(/^Uncaught /, '') : pkgs.length ? `Impossible de charger ${pkgs.join(', ')}.` : 'Erreur dans le code.', e.lineno > shift ? e.lineno - shift : undefined) }
  })
}
