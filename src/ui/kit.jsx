import { useEffect, useRef, useState, useMemo } from 'react'
import { BatteryFull, Flame, Zap, ArrowLeft, ArrowRight, Undo2 } from 'lucide-react'
import { useStore, streakNow, MAX, sound } from '../store.js'
import { pageOf, lirePage, lirePolice, veutPolice } from '../run/html.js'
import { typeTerm } from '../run/term.js'
import { HOME } from '../run/shell.js'
import { ChevronUp, ChevronDown } from 'lucide-react'

export function Cap({ children, tone = 'bone', className = '', onClick, ...p }) {
  return <button type="button" className={`cap ${tone} ${className}`} onClick={(e) => { sound('tap'); onClick?.(e) }} {...p}><span className="top">{children}</span></button>
}
// Luci, la luciole : mascotte originale de Lumio Code.
export function Luci({ mood = 'ok', size = 96 }) {
  return (
    <svg className={`luci ${mood}`} width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <g fill="none" stroke="#d9d4c7" strokeWidth="4" strokeLinecap="round"><path d="M50 26 C46 14 38 10 30 12" /><path d="M70 26 C74 14 82 10 90 12" /></g>
      <circle cx="29" cy="12" r="5" fill="var(--c)" /><circle cx="91" cy="12" r="5" fill="var(--c)" />
      <g className="wings" fill="#efece4" opacity=".38"><path d="M38 58 C10 40 0 62 10 76 C20 88 36 80 42 70Z" /><path d="M82 58 C110 40 120 62 110 76 C100 88 84 80 78 70Z" /></g>
      <path className="belly" d="M36 66 H84 C86 96 74 114 60 114 C46 114 34 96 36 66Z" fill="var(--c)" />
      <g stroke="#fff" strokeOpacity=".55" strokeWidth="3" fill="none"><path d="M38 82 Q60 90 82 82" /><path d="M42 96 Q60 103 78 96" /></g>
      <path d="M60 22 C84 22 94 38 92 54 C90 70 76 75 60 75 C44 75 30 70 28 54 C26 38 36 22 60 22Z" fill="#4a4338" />
      <path d="M60 32 C77 32 84 42 83 53 C82 64 73 68 60 68 C47 68 38 64 37 53 C36 42 43 32 60 32Z" fill="#f3ead6" />
      {mood === 'sad'
        ? <g stroke="#2b2620" strokeWidth="4" strokeLinecap="round" fill="none"><path d="M45 47 l9 -4" /><path d="M75 47 l-9 -4" /><path d="M50 53 v1" /><path d="M70 53 v1" /><path d="M54 62 q6 -5 12 0" /></g>
        : mood === 'win'
          ? <g stroke="#2b2620" strokeWidth="4" strokeLinecap="round" fill="none"><path d="M45 51 q5 -6 10 0" /><path d="M65 51 q5 -6 10 0" /><path d="M52 57 q8 11 16 0" fill="#2b2620" /></g>
          : <g fill="#2b2620"><ellipse cx="50" cy="49" rx="4" ry="5.5" /><ellipse cx="70" cy="49" rx="4" ry="5.5" /><path d="M54 58 q6 5 12 0" fill="none" stroke="#2b2620" strokeWidth="3.5" strokeLinecap="round" /></g>}
    </svg>)
}
export function Stats() {
  const s = useStore()
  return <div className="stats">
    <span aria-label={`Série de ${streakNow(s)} jours`}><Flame size={18} />{streakNow(s)}</span>
    <span aria-label={`${s.sparks} étincelles`}><Zap size={18} />{s.sparks}</span>
    <Battery n={s.cells} />
  </div>
}
export const Battery = ({ n }) => <span className="bat" role="img" aria-label={`Batterie : ${n} sur ${MAX}`}>{Array.from({ length: MAX }, (_, i) => <i key={i} className={i < n ? 'on' : ''} />)}</span>

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const KW = { sql: 'SELECT|FROM|WHERE|ORDER|BY|GROUP|LIMIT|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|INDEX|ON|JOIN|LEFT|AND|OR|NOT|NULL|PRIMARY|KEY|UNIQUE|REFERENCES|DEFAULT|CHECK|BETWEEN|INTEGER|TEXT|REAL|DESC|ASC|AS|BEGIN|COMMIT|IN|LIKE', sh: 'sudo|cd|ls|pwd|cat|cp|mv|rm|mkdir|touch|echo|grep|tail|head|wc|chmod|git|docker|npm|npx|ssh|exit|curl|df|bash', docker: 'FROM|WORKDIR|COPY|RUN|CMD|USER|EXPOSE|ENV', js: 'const|let|var|if|else|for|of|in|while|function|return|import|from|export|new|await|async|true|false|null|undefined|type|interface|string|number|boolean', py: 'def|return|if|elif|else|for|in|while|import|from|as|and|or|not|True|False|None|class|try|except|with|print|len|range' }
export function paint(code, lang) {
  const wrap = (c, x) => `<i class="t-${c}">${esc(x)}</i>`
  if (lang === 'html') return code.replace(/(<!--[\s\S]*?-->)|(<[!/]?[a-zA-Z][\w-]*)|("[^"]*")|(\/?>)|([.#]?[\w-]+)(?=\s*:\s*[^;{}\n]*;)|([\s\S])/g, (m, c, t, s, e, p) => (c ? wrap('c', m) : t || e ? wrap('k', m) : s ? wrap('s', m) : p ? wrap('f', m) : esc(m)))
  if (lang === 'css') return code.replace(/(\/\*[\s\S]*?\*\/)|([\w-]+)(?=\s*:\s*[^;{}]*;)|(#[\da-f]{3,8}\b|\b\d[\d.]*(?:px|vh|%|s|em|rem)?)|([.#]?[\w-]+(?:\.\w+)?)(?=\s*\{)|([\s\S])/gi, (m, c, p, n, sel) => (c ? wrap('c', m) : p ? wrap('f', m) : n ? wrap('n', m) : sel ? wrap('k', m) : esc(m)))
  if (lang === 'yaml') return code.replace(/(#[^\n]*)|([\w-]+)(?=:(?:\s|$))|("[^"\n]*"|'[^'\n]*')|(-)(?=\s)|([\s\S])/g, (m, c, k, s, d) => (c ? wrap('c', m) : k ? wrap('k', m) : s ? wrap('s', m) : d ? wrap('f', m) : esc(m)))
  if (['sql', 'sh', 'docker'].includes(lang)) return code.replace(new RegExp(`(${lang === 'sql' ? '--' : '#'}[^\\n]*)|("[^"\\n]*"|'[^'\\n]*')|(?<![\\w./-])(${KW[lang]})(?![\\w./-])|\\b(\\d[\\d.]*)\\b|([\\w./-]+)|([\\s\\S])`, lang === 'sql' ? 'gi' : 'g'), (m, c, s, k, n) => (c ? wrap('c', m) : s ? wrap('s', m) : k ? wrap('k', m) : n ? wrap('n', m) : esc(m)))
  const re = lang === 'py'
    ? new RegExp(`(#[^\\n]*)|(f?"[^"\\n]*"?|f?'[^'\\n]*'?)|\\b(${KW.py})\\b|\\b(\\d[\\d.]*)\\b|([A-Za-zÀ-ÿ_]\\w*)(?=\\()|([A-Za-zÀ-ÿ_]\\w*)|([\\s\\S])`, 'g')
    : new RegExp(`(//[^\\n]*)|("[^"\\n]*"?|'[^'\\n]*'?|\`[^\`]*\`?)|\\b(${KW.js})\\b|\\b(\\d[\\d.]*)\\b|([A-Za-zÀ-ÿ_$][\\w$]*)(?=\\()|([A-Za-zÀ-ÿ_$][\\w$]*)|([\\s\\S])`, 'g')
  return code.replace(re, (m, c, s, k, n, f) => (c ? wrap('c', m) : s ? wrap('s', m) : k ? wrap('k', m) : n ? wrap('n', m) : f ? wrap('f', m) : esc(m)))
}
export const Code = ({ code, lang }) => <pre className="code"><code dangerouslySetInnerHTML={{ __html: paint(code, lang) }} /></pre>
// `mot` → code, ligne vide → paragraphe
export const Rich = ({ text }) => text.split('\n\n').map((p, i) => <p key={i}>{p.split(/(`(?:` ` `|[^`]+)`)/).map((x, j) => (x.length > 2 && x[0] === '`' ? <code key={j}>{x.slice(1, -1).trim()}</code> : x))}</p>)

const PAD = {
  html: ['<', '>', '/', '"', '=', '{', '}', ':', ';', '-', '.', '#'], css: ['{', '}', ':', ';', '-', '.', '#', '(', ')', '%', '/'],
  js: ['(', ')', '"', '`', '${', '{', '}', '=', '>', '<', '.', ';', '/', '*', '%', '[', ']', '|', '&'], py: [':', '(', ')', '"', 'f"', '{', '}', '[', ']', '=', '.', '#', '-', '>', '<'],
}
PAD.ts = [':', ...PAD.js]
PAD.react = ['<', '>', '/', '{', '}', '(', ')', '=', '"', "'", '`', '${', '.', ',', ':', '?', '&', '[', ']', '|', ';']
PAD.sh = ['"', '$', '[', ']', '-', '/', '*', '.', '=', '>', '|', '#']
PAD.json = ['"', '{', '}', ':', ',', '[', ']']
PAD.sql = ["'", '(', ')', ',', ';', '=', '*', '>', '<', '.', '_']
PAD.yaml = [':', '-', '"', '/', '.', '$', '{', '}']
PAD.docker = ['"', '[', ']', '.', '/', ',', '*', ':', '-', '=']
const PAIR = { '(': ')', '{': '}', '[': ']', '"': '"', '`': '`', '${': '}', 'f"': '"' }
// Ordinateur : souris et vrai clavier.
export const DESK = matchMedia('(hover:hover) and (pointer:fine)').matches
export const MOD = /Mac/.test(navigator.platform) ? '⌘' : 'Ctrl'
export function Editor({ value, onChange, lang, label = 'Ton code', rows = 6, errLine, onRun, focus }) {
  const ta = useRef(null), past = useRef([])
  const html = useMemo(() => paint(value, lang), [value, lang])
  const lines = value.split('\n').length
  const push = (v) => { past.current.push(value); if (past.current.length > 80) past.current.shift(); onChange(v) }
  const insert = (txt, back = 0) => {
    const t = ta.current; t.focus(); const a = t.selectionStart, b = t.selectionEnd
    push(value.slice(0, a) + txt + value.slice(b))
    requestAnimationFrame(() => { t.selectionStart = t.selectionEnd = a + txt.length - back })
  }
  const move = (d) => { const t = ta.current; t.focus(); t.selectionStart = t.selectionEnd = Math.max(0, t.selectionStart + d) }
  const indent = lang === 'py' ? '    ' : '  '
  const key = (e) => {
    const mod = e.metaKey || e.ctrlKey, t = e.target
    if (mod && e.key === 'Enter') { if (onRun) { e.preventDefault(); onRun() } return }
    if (mod && !e.shiftKey && e.key.toLowerCase() === 'z') { e.preventDefault(); const v = past.current.pop(); if (v !== undefined) onChange(v); return }
    if (e.key === 'Tab') {
      const a = t.selectionStart, b = t.selectionEnd
      if (!e.shiftKey && a === b) { e.preventDefault(); return insert(indent) }
      // Plusieurs lignes choisies : on les décale ensemble.
      const from = value.lastIndexOf('\n', a - 1) + 1, old = value.slice(from, b), re = lang === 'py' ? /^ {1,4}/ : /^ {1,2}/
      const now = old.split('\n').map((l) => (e.shiftKey ? l.replace(re, '') : indent + l)).join('\n')
      if (now === old) return
      e.preventDefault(); push(value.slice(0, from) + now + value.slice(b))
      requestAnimationFrame(() => { t.selectionStart = a === b ? Math.max(from, a + now.length - old.length) : from; t.selectionEnd = from + now.length; if (a === b) t.selectionEnd = t.selectionStart })
    }
    if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
      e.preventDefault()
      const at = e.target.selectionStart, line = value.slice(0, at).split('\n').pop(), pad = line.match(/^ */)[0]
      insert('\n' + pad + (/[{[(:]\s*$/.test(line) && (lang === 'py' || !/:\s*$/.test(line)) ? indent : ''))
    }
  }
  return <div className="editor">
    <div className="edscroll" style={{ minHeight: `${Math.max(rows, 3) * 1.6 + 1.6}em` }}>
      <div className="gut" aria-hidden="true">{Array.from({ length: lines }, (_, i) => <span key={i} className={errLine === i + 1 ? 'bad' : ''}>{i + 1}</span>)}</div>
      <div className="edwrap">
        <pre aria-hidden="true" dangerouslySetInnerHTML={{ __html: html + '\n' }} />
        <textarea ref={ta} autoFocus={DESK && focus} aria-label={label} value={value} onKeyDown={key} wrap="off"
          onChange={(e) => { const p = e.target.selectionStart; const v = e.target.value.replace(/[“”«»]/g, '"').replace(/[‘’](?=[^a-zà-ÿ]|$)|(?<![a-zà-ÿ])[‘’]/gi, "'").replace(/\u00a0/g, ' '); push(v); const t = e.target; requestAnimationFrame(() => { if (t.value === v && t.selectionStart !== p) t.selectionStart = t.selectionEnd = p }) }}
          autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck="false" />
      </div>
    </div>
    <div className="pad" onPointerDown={(e) => { if (e.target.closest('button')) e.preventDefault() }}>
      <button type="button" aria-label="Annuler" onClick={() => { const v = past.current.pop(); if (v !== undefined) onChange(v) }}><Undo2 size={17} /></button>
      <button type="button" aria-label="Curseur à gauche" onClick={() => move(-1)}><ArrowLeft size={17} /></button>
      <button type="button" aria-label="Curseur à droite" onClick={() => move(1)}><ArrowRight size={17} /></button>
      <button type="button" onClick={() => insert(indent)}>Tab</button>
      {PAD[lang].map((k) => <button type="button" key={k} onClick={() => (PAIR[k] ? insert(k + PAIR[k], 1) : insert(k))}>{k}</button>)}
    </div>
  </div>
}
export function Output({ res, busy, empty = 'Le résultat s’affichera ici.' }) {
  return <div className="console" aria-live="polite">
    {busy ? <p className="dim">Le code tourne…</p> : !res ? <p className="dim">{empty}</p> : <>
      {res.lines.map((l, i) => <pre key={i} className={l.kind}>{l.text || ' '}</pre>)}
      {res.error && <><pre className="err">{res.error.line ? `Ligne ${res.error.line} : ` : ''}{res.error.msg}</pre>{res.error.help && <p className="help">{res.error.help}</p>}</>}
      {!res.lines.length && !res.error && <p className="dim">Le code a tourné sans rien afficher.</p>}</>}
  </div>
}
const LANGUES = { fr: 'français', en: 'anglais', es: 'espagnol', it: 'italien', de: 'allemand', pt: 'portugais' }
// Autour de la page : l'onglet, et ce que le navigateur a compris de la page sans le montrer.
function Cadre({ html, cadre, children }) {
  const p = lirePage(html, cadre), l = (x) => (x ? x.join(', ') || 'vide' : 'pas encore')
  const faits = cadre === 'onglet' ? [['Règles de lecture', p.doctype ? 'd’aujourd’hui' : 'd’autrefois', p.doctype], ['Langue', p.lang ? LANGUES[p.lang] || p.lang : 'inconnue', p.lang]] : cadre === 'corps' ? [['Dans la tête', l(p.head), p.head], ['Dans le corps', l(p.body), p.body]] : []
  return <div className={`navi ${cadre}`}>{cadre !== 'tel' && <p className="ong"><span>{p.title || 'page.html'}</span></p>}{children}
    {faits.length > 0 && <dl>{faits.map(([k, v, ok]) => <div key={k} className={ok ? 'ok' : ''}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}</div>
}
// La même page, sur un téléphone en mode clair puis en mode sombre.
const Modes = ({ html }) => <div className="modes">{[['clair', 'Mode clair'], ['sombre', 'Mode sombre']].map(([c, t]) => <div key={c}><Preview html={html} cadre={c} /><p>{t}</p></div>)}</div>
export function Preview(p) { return p.cadre === 'modes' ? <Modes html={p.html} /> : <Page {...p} /> }
function Page({ html, css, js, tall, onLog, cadre, fichiers }) {
  const [doc, setDoc] = useState(() => pageOf({ html, css, js, cadre, fichiers })), f = useRef(null)
  useEffect(() => { const t = setTimeout(() => setDoc(pageOf({ html, css, js, cadre, fichiers })), 350); return () => clearTimeout(t) }, [html, css, js, cadre, fichiers])
  useEffect(() => { let on = true; if (veutPolice(html || '')) lirePolice().then(() => on && setDoc(pageOf({ html, css, js, cadre, fichiers }))).catch(() => {}); return () => { on = false } }, [html])
  useEffect(() => {
    if (!onLog) return
    const h = (e) => { if (e.source === f.current?.contentWindow && e.data?.lumio) onLog(e.data) }
    addEventListener('message', h); return () => removeEventListener('message', h)
  }, [onLog])
  const vue = <iframe ref={f} className={`preview ${tall ? 'tall' : ''}`} title="Aperçu de la page" sandbox="allow-scripts allow-forms" srcDoc={doc} />
  return cadre && !/clair|sombre/.test(cadre) ? <Cadre html={html} cadre={cadre}>{vue}</Cadre> : vue
}
// Écran React ou React Native, avec une télécommande pour la télé.
export function ReactPreview({ code, tv, tall, fichiers, nomf }) {
  const [p, setP] = useState(null), f = useRef(null), key = useRef(Math.random().toString(36)), [err, setErr] = useState('')
  useEffect(() => {
    let on = true
    const t = setTimeout(() => import('../run/react.js').then((m) => m.pageReact(code, { tv, key: key.current, fichiers, nomf })).then((r) => { if (!on) return; setErr(r.error ? `${r.error.line ? `Ligne ${r.error.line} : ` : ''}${r.error.msg}` : ''); if (r.html) setP(r.html) }).catch(() => on && setErr('L’aperçu ne s’est pas chargé. Vérifie ta connexion.')), p ? 700 : 0)
    return () => { on = false; clearTimeout(t) }
  }, [code, tv])
  useEffect(() => { const h = (e) => { if (e.source === f.current?.contentWindow && e.data?.lumioKey === key.current && e.data.fatal) setErr(e.data.fatal) }; addEventListener('message', h); return () => removeEventListener('message', h) }, [])
  const box = useRef(null), [w, setW] = useState(320)
  useEffect(() => { if (!tv || !box.current) return; const o = new ResizeObserver(() => box.current && setW(box.current.clientWidth)); o.observe(box.current); return () => o.disconnect() }, [tv, !!p])
  const go = (remote) => f.current?.contentWindow.postMessage({ remote }, '*')
  return <div className="rprev">
    {p ? <div ref={box} className={`rbox ${tv ? 'tv' : ''}`}><iframe ref={f} style={tv ? { transform: `scale(${w / 960})` } : undefined} className={`preview ${tall ? 'tall' : 'mid'}`} title="Aperçu de l’appli" sandbox="allow-scripts" srcDoc={p} /></div> : <p className="dim wait">L’aperçu se prépare…</p>}
    {tv && <div className="remote" role="group" aria-label="Télécommande">{[['left', 'Gauche', <ArrowLeft key="i" />], ['up', 'Haut', <ChevronUp key="i" />], ['ok', 'OK', 'OK'], ['down', 'Bas', <ChevronDown key="i" />], ['right', 'Droite', <ArrowRight key="i" />], ['back', 'Retour', <Undo2 key="i" />]].map(([k, n, x]) => <button type="button" key={k} aria-label={n} onClick={() => go(k)}>{x}</button>)}</div>}
    {err && <p className="err" role="status">{err}</p>}
  </div>
}
export function TermBox({ v, onChange }) {
  const [cmd, setCmd] = useState(''), [busy, setBusy] = useState(false), h = useRef(0), box = useRef(null), inp = useRef(null)
  useEffect(() => { if (box.current) box.current.scrollTop = box.current.scrollHeight }, [v?.lines.length, busy])
  if (!v) return <p className="dim">Le terminal s’ouvre…</p>
  const go = async (e) => { e.preventDefault(); if (busy || !cmd.trim()) return; const c = cmd; setCmd(''); setBusy(true); const n = await typeTerm(v, c); h.current = n.hist.length; onChange(n); setBusy(false) }
  const put = (x) => { const t = inp.current; t.focus(); const a = t.selectionStart ?? cmd.length; setCmd(cmd.slice(0, a) + x + cmd.slice(t.selectionEnd ?? a)); requestAnimationFrame(() => { t.selectionStart = t.selectionEnd = a + x.length }) }
  const key = (e) => { const d = { ArrowUp: -1, ArrowDown: 1 }[e.key]; if (d) { e.preventDefault(); h.current = Math.max(0, Math.min(v.hist.length, h.current + d)); setCmd(v.hist[h.current] || '') } }
  return <div className="term"><div className="tlog short" ref={box} role="log" aria-label="Terminal">{v.lines.map((l, i) => <pre key={i} className={l.kind}>{l.text || ' '}</pre>)}
    <form onSubmit={go}><label htmlFor="xcmd">{v.cwd.replace(HOME, '~')} $</label><input id="xcmd" autoFocus={DESK} ref={inp} value={cmd} onKeyDown={key} onChange={(e) => setCmd(e.target.value.replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/—/g, '--'))} autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck="false" enterKeyHint="go" /></form></div>
    <div className="pad" onPointerDown={(e) => { if (e.target.closest('button')) e.preventDefault() }}>{['-', '.', '/', '"', '>', '|', '~', '*', '_', '+', '&'].map((k) => <button type="button" key={k} onClick={() => put(k)}>{k}</button>)}</div></div>
}
export function Sheet({ title, onClose, children }) {
  const r = useRef(null)
  useEffect(() => { const prev = document.activeElement; r.current?.focus(); const k = (e) => e.key === 'Escape' && onClose(); addEventListener('keydown', k); return () => { removeEventListener('keydown', k); prev?.focus?.() } }, [])
  return <div className="veil" onClick={(e) => e.target === e.currentTarget && onClose()}>
    <div className="sheet" role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} ref={r}><div className="shead"><h2>{title}</h2><button type="button" className="quiet" onClick={onClose}>Fermer</button></div>{children}</div></div>
}
