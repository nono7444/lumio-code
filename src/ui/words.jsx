import { createContext, useContext, useMemo, useState } from 'react'
import { BookOpen, BookText, Search, ExternalLink } from 'lucide-react'
import { codeWords, splitWords, allWords, names, explainLine } from '../content/lexique.js'
import { Sheet, paint, DESK } from './kit.jsx'

export const Ask = createContext(() => {})
const nb = (t) => t.replace(/« /g, '«\u00a0').replace(/ ([»?:;!])/g, '\u00a0$1')
// Texte où les mots du lexique se touchent pour avoir leur définition. `code` reste tel quel.
export function Say({ text, seen }) {
  const ask = useContext(Ask), parts = useMemo(() => {
    const s = new Set(seen || [])
    return text.split(/(`(?:` ` `|[^`]+)`)/).flatMap((x) => (x.length > 2 && x[0] === '`' ? [{ code: x.slice(1, -1).trim() }] : splitWords(x, s)))
  }, [text])
  return parts.map((p, i) => (typeof p === 'string' ? nb(p) : p.code !== undefined ? <code key={i}>{p.code}</code> : <button type="button" className="word" key={i} onClick={() => ask([p])}>{p.shown}</button>))
}
export const SayRich = ({ text }) => text.split('\n\n').map((p, i) => <p key={i}><Say text={p} /></p>)
// Code dont chaque ligne s'explique au toucher.
export function LineCode({ code, lang }) {
  const ask = useContext(Ask), N = useMemo(() => names(code, lang), [code, lang]), lines = code.split('\n')
  return <div className="linecode"><div className="lines">{lines.map((l, i) => (l.trim()
    ? <button type="button" key={i} aria-label={`Expliquer la ligne ${i + 1} : ${l.trim()}`} onClick={() => ask(Object.assign(explainLine(code, i, lang, N), { line: l.trim(), at: lines.length > 1 ? i + 1 : 0, lang }))}><code dangerouslySetInnerHTML={{ __html: paint(l, lang) }} /></button>
    : <div key={i}>&nbsp;</div>))}</div><p>{DESK ? 'Clique sur une ligne' : 'Touche une ligne'} pour la comprendre.</p></div>
}
// Une explication : la phrase simple, l'image, le détail, le code, puis ce que fait le code.
const Console = ({ out }) => <div className="console">{out.split('\n').map((l, i) => <pre key={i}>{l}</pre>)}</div>
// Les autres fichiers du dossier, à lire seulement, et le nom de celui que l'on écrit.
const LANGF = { js: 'js', mjs: 'js', ts: 'ts', tsx: 'react', jsx: 'react', py: 'py', css: 'css', json: 'json', html: 'html', sql: 'sql', sh: 'sh' }, MAIN = { js: 'main.js', ts: 'main.ts', py: 'main.py', react: 'App.jsx', json: 'tsconfig.json', sh: 'main.sh' }
export const principal = (s) => s.nomf || MAIN[s.lang] || 'page.html'
export const Fichiers = ({ l }) => Object.entries(l).map(([n, c]) => <div className="fichier" key={n}><p className="nomf">{n}</p><LineCode code={c} lang={LANGF[n.split('.').pop()] || 'css'} /></div>)
export const Course = ({ s, vue }) => <>
  {s.simple && <p className="simple"><strong>En clair</strong><Say text={s.simple} /></p>}
  <div className="rich"><SayRich text={s.text} /></div>
  {s.talk && <ol className="talk">{s.talk.map(([a, b], i) => <li key={i} className={a === s.talk[0][0] && !/^\d/.test(a) ? 'moi' : ''}><strong>{a}</strong>{b}</li>)}</ol>}
  {s.parts && <><p className="url" aria-hidden="true">{s.parts.map(([a], i) => <span key={i}>{a}</span>)}</p><ul className="parts">{s.parts.map(([a, b], i) => <li key={i}><code>{a}</code>{b}</li>)}</ul></>}
  {vue}
  {Array.isArray(s.avant) && <div className="avap"><h2>Avant</h2><LineCode code={s.avant[0]} lang={s.lang} />{s.avant[1] && <Console out={s.avant[1]} />}<h2>Après</h2></div>}
  {s.fichiers && <Fichiers l={s.fichiers} />}{s.fichiers && <p className="nomf">{principal(s)}</p>}{s.code && <LineCode code={s.code} lang={s.lang} />}
  {s.out && <Console out={s.out} />}
  {s.pas && <section className="plan"><h2>Ce que fait ce code</h2><ol>{s.pas.map((x) => <li key={x}><span><Say text={x} /></span></li>)}</ol></section>}
</>
const BASIC = new Set(['<!doctype html>', '<html>', '<head>', '<body>', 'body', 'lang', 'const', 'let', '=', 'true', 'false', 'True', 'False', 'return', 'print', 'function', 'def', ':', 'string', 'number', '<style>', '<script>', '<p>', '<div>', 'class', 'console.log', 'color', 'px', 'import', 'from', 'export', 'default', 'if', 'for', 'in', '<View>', '<Text>'])
const wordsOf = (s) => {
  const code = [s.code, s.lines?.join('\n'), s.t === 'code' ? s.sol : '', s.t === 'term' ? s.sol.join('\n') : '', s.bank?.join('\n'), s.t === 'match' ? s.pairs.map((p) => p[0]).join('\n') : ''].filter(Boolean).join('\n')
  const w = codeWords(code, s.t === 'term' ? 'sh' : s.lang)
  return [...w.filter((x) => !BASIC.has(x.k)), ...w.filter((x) => BASIC.has(x.k))]
}
// Sous la consigne : les mots du code, et un retour au cours.
export function Helpers({ s, course }) {
  const ask = useContext(Ask), [open, setOpen] = useState(false), words = useMemo(() => wordsOf(s), [s])
  // Dans une association, définir les mots donnerait les réponses.
  const show = s.t === 'match' || s.ref?.match(/#[wr]:/) ? [] : words
  return <>
    {show.length > 0 && <div className="wordbar"><span>{s.t === 'info' ? 'Mots de ce code' : 'Mots utiles'}</span>{show.slice(0, 5).map((w) => <button type="button" key={w.k} onClick={() => ask([w])}><code>{w.k}</code></button>)}{show.length > 5 && <button type="button" onClick={() => ask(show)}>Tous ({show.length})</button>}</div>}
    {course && <button type="button" className="quiet recall" onClick={() => setOpen(true)}><BookOpen size={18} />Revoir le cours</button>}
    {open && <Sheet title={course.title} onClose={() => setOpen(false)}><Course s={course} /></Sheet>}
  </>
}
export const Defs = ({ list }) => <dl className="defs">{list.map((w) => <div key={w.k}><dt className={w.code ? 'mono' : ''}>{w.k}</dt><dd>{w.d}{w.ex && <div className="ex"><code>{w.ex[0]}</code><span className={w.ex[2] ? 'res' : ''}>{w.ex[1]}</span></div>}{w.steps && <ol>{w.steps.map((x) => <li key={x}>{x}</li>)}</ol>}{w.url && <a href={w.url} target="_blank" rel="noreferrer">Page officielle<ExternalLink size={15} /></a>}</dd></div>)}</dl>
export function Asker({ children }) {
  const [list, setList] = useState(null)
  return <Ask.Provider value={setList}>{children}{list && <Sheet title={list.line ? (list.at ? `Ligne ${list.at}` : 'Cette ligne') : list.length > 1 ? 'Les mots de ce code' : 'Définition'} onClose={() => setList(null)}>{list.line && <pre className="code"><code dangerouslySetInnerHTML={{ __html: paint(list.line, list.lang) }} /></pre>}{list.length ? <Defs list={list} /> : <p>Cette ligne contient simplement du texte affiché tel quel.</p>}</Sheet>}</Ask.Provider>
}
export function Lexique({ onClose }) {
  const [q, setQ] = useState(''), all = useMemo(allWords, []), flat = (x) => x.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
  const n = flat(q.trim()), hit = all.map(([t, l]) => [t, n ? l.filter((w) => flat(w.k).includes(n) || (n.length > 2 && flat(w.d).includes(n))) : l]).filter(([, l]) => l.length)
  return <Sheet title="Lexique" onClose={onClose}><div className="find"><Search size={19} /><input aria-label="Chercher un mot" placeholder="Chercher un mot" value={q} onChange={(e) => setQ(e.target.value)} autoCapitalize="off" autoCorrect="off" /></div>
    {hit.length ? hit.map(([t, l]) => <details key={t} open={!!n}><summary>{t}<em>{l.length}</em></summary><Defs list={l} /></details>) : <p className="dim">Aucun mot trouvé. Essaie avec moins de lettres.</p>}</Sheet>
}
export { BookText }
