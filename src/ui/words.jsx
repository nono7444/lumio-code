import { createContext, useContext, useMemo, useState } from 'react'
import { BookOpen, BookText, Search } from 'lucide-react'
import { codeWords, splitWords, allWords } from '../content/lexique.js'
import { Sheet, Rich, Code } from './kit.jsx'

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
const BASIC = new Set(['const', 'let', '=', 'true', 'false', 'True', 'False', 'return', 'print', 'function', 'def', ':', 'string', 'number', '<style>', '<script>', '<p>', '<div>', 'class', 'console.log', 'color', 'px', 'import', 'from', 'export', 'default', 'if', 'for', 'in', '<View>', '<Text>'])
const wordsOf = (s) => {
  const code = [s.code, s.lines?.join('\n'), s.t === 'code' ? s.sol : '', s.t === 'term' ? s.sol.join('\n') : '', s.bank?.join('\n'), s.t === 'match' ? s.pairs.map((p) => p[0]).join('\n') : ''].filter(Boolean).join('\n')
  const w = codeWords(code, s.t === 'term' ? 'sh' : s.lang)
  return [...w.filter((x) => !BASIC.has(x.k)), ...w.filter((x) => BASIC.has(x.k))]
}
// Sous la consigne : les mots du code, et un retour au cours.
export function Helpers({ s, course }) {
  const ask = useContext(Ask), [open, setOpen] = useState(false), words = useMemo(() => wordsOf(s), [s])
  // Dans une association, définir les mots donnerait les réponses.
  const show = s.t === 'match' ? [] : words
  return <>
    {show.length > 0 && <div className="wordbar"><span>Mots utiles</span>{show.slice(0, 5).map((w) => <button type="button" key={w.k} onClick={() => ask([{ ...w, code: true }])}><code>{w.k}</code></button>)}{show.length > 5 && <button type="button" onClick={() => ask(show.map((w) => ({ ...w, code: true })))}>Tous ({show.length})</button>}</div>}
    {course && <button type="button" className="quiet recall" onClick={() => setOpen(true)}><BookOpen size={18} />Revoir le cours</button>}
    {open && <Sheet title={course.title} onClose={() => setOpen(false)}><div className="rich"><Rich text={course.text} /></div><Code code={course.code} lang={course.lang} />{course.out && <div className="console">{course.out.split('\n').map((l, i) => <pre key={i}>{l}</pre>)}</div>}</Sheet>}
  </>
}
export const Defs = ({ list }) => <dl className="defs">{list.map((w) => <div key={w.k}><dt className={w.code ? 'mono' : ''}>{w.k}</dt><dd>{w.d}</dd></div>)}</dl>
export function Asker({ children }) {
  const [list, setList] = useState(null)
  return <Ask.Provider value={setList}>{children}{list && <Sheet title={list.length > 1 ? 'Les mots de cet exercice' : 'Définition'} onClose={() => setList(null)}><Defs list={list} /></Sheet>}</Ask.Provider>
}
export function Lexique({ onClose }) {
  const [q, setQ] = useState(''), all = useMemo(allWords, []), flat = (x) => x.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
  const n = flat(q.trim()), hit = all.map(([t, l]) => [t, n ? l.filter((w) => flat(w.k).includes(n) || (n.length > 2 && flat(w.d).includes(n))) : l]).filter(([, l]) => l.length)
  return <Sheet title="Lexique" onClose={onClose}><div className="find"><Search size={19} /><input aria-label="Chercher un mot" placeholder="Chercher un mot" value={q} onChange={(e) => setQ(e.target.value)} autoCapitalize="off" autoCorrect="off" /></div>
    {hit.length ? hit.map(([t, l]) => <details key={t} open={!!n}><summary>{t}<em>{l.length}</em></summary><Defs list={l} /></details>) : <p className="dim">Aucun mot trouvé. Essaie avec moins de lettres.</p>}</Sheet>
}
export { BookText }
