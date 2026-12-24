import { useMemo, useState, useRef, useEffect } from 'react'
import { Play, Lightbulb, Check, Zap, Pause, RotateCcw } from 'lucide-react'
import { useStore, set, get, loseCell, win, refill, sound, MAX, keepPause, dropPause, place } from '../store.js'
import { lessonsOf, findLesson } from '../content/index.js'
import { findStep, lessonPlan, series, fresh } from '../content/drills.js'
import { otherOrder } from '../content/ordre.js'
import { Diploma } from './Profile.jsx'
import { Cap, Luci, Battery, Editor, Output, Preview, ReactPreview, TermBox, Sheet, paint, DESK, MOD } from '../ui/kit.jsx'
import { Say, SayRich, Helpers, Asker, LineCode, Course, Fichiers, principal } from '../ui/words.jsx'
import { run } from '../run/index.js'
import { openTerm, typeTerm, gradeTerm } from '../run/term.js'
import { hasMini, chapterKey } from '../content/mini.js'

const mix = (a, seed) => { const o = a.map((v, i) => [v, i]); let h = seed * 9301 + 49297; for (let i = o.length - 1; i > 0; i--) { h = (h * 9301 + 49297) % 233280; const j = Math.floor(h / 233280 * (i + 1));[o[i], o[j]] = [o[j], o[i]] } return o }
const notSame = (a, seed) => { let r = mix(a, seed), k = 1; while (r.every(([, i], n) => i === n) && k < 9) r = mix(a, seed + k++); return r }

// Un code HTML complet se montre. Un bout de CSS tout seul n'aurait rien à montrer.
const shows = (code) => (/^\s*</.test(code) && code.replace(/<style>[\s\S]*<\/style>/, '').trim() ? code : null)

const HOW = {
  choice: 'Touche la bonne réponse, puis Vérifier.',
  type: 'Lis le code dans ta tête, écris exactement ce qu’il donne, puis Vérifier.',
  bug: 'Lis le code ligne par ligne et touche celle à corriger.',
  fill: 'Touche les réponses en bas pour remplir les trous, de haut en bas. Touche un trou pour le vider.',
  order: 'Touche les lignes du bas dans le bon ordre. Touche une ligne placée pour l’enlever.',
  match: 'Touche un élément à gauche, puis ce qui lui correspond à droite.',
  term: 'Écris une commande, puis Entrée. Quand tout est fait, touche Vérifier.',
  code: 'Écris ton code dans la zone noire, puis touche Lancer. Tu peux essayer autant de fois que tu veux.',
}

const Choice = ({ s, val, setVal, shown, ok, out }) => <>
  {s.code && <LineCode code={s.code} lang={s.lang} />}
  <div className="opts" role="group" aria-label="Réponses">{s.opts.map((o, i) => <button type="button" key={i} aria-pressed={val === i} disabled={shown || out.includes(i)} className={shown && val === i ? (ok ? 'good' : 'wrong') : out.includes(i) ? 'out' : ''} onClick={() => setVal(i)}>{o}</button>)}</div></>

function Fill({ s, val, setVal, shown }) {
  const v = val || [], parts = s.code.split('___'), full = v.filter((x) => x != null).length === s.a.length
  const put = (i) => { if (full || shown) return; const n = [...v]; let k = 0; while (n[k] != null) k++; n[k] = i; setVal(n) }
  return <>
    <pre className="code"><code>{parts.map((p, i) => <span key={i}><span dangerouslySetInnerHTML={{ __html: paint(p, s.lang) }} />{i < s.a.length && <button type="button" disabled={shown} className={`hole ${v[i] != null ? 'set' : ''} ${shown ? (s.bank[v[i]] === s.a[i] ? 'good' : 'wrong') : ''}`} aria-label={v[i] != null ? `Retirer ${s.bank[v[i]]}` : 'Trou à remplir'} onClick={() => { const n = [...v]; n[i] = null; setVal(n) }}>{v[i] != null ? s.bank[v[i]] : '\u2002\u2002\u2002'}</button>}</span>)}</code></pre>
    <div className="bank">{s.bank.map((b, i) => <Cap key={i} className="small" disabled={shown || v.includes(i)} onClick={() => put(i)}>{b}</Cap>)}</div></>
}
// Un ordre différent de celui du cours, mais juste : pourquoi il marche, et pourquoi le cours fait autrement.
function Other({ s, alt }) {
  const box = useRef(null)
  useEffect(() => { box.current?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }, [])
  return <section className="other" ref={box}>
    <p className="key"><i />À une autre place que dans le cours, mais juste.</p>
    <h2>Pourquoi c’est juste aussi</h2>{alt.ok.map((x) => <p key={x}><Say text={x} /></p>)}
    <h2>Pourquoi ce n’est pas l’ordre du cours</h2>{alt.mais.map((x) => <p key={x}><Say text={x} /></p>)}
    <h2>L’ordre du cours</h2><LineCode code={s.lines.join('\n')} lang={s.lang} /></section>
}
function Order({ s, val, setVal, shown, seed, alt }) {
  const v = val || [], bag = useMemo(() => notSame(s.lines, seed), [s])
  return <>
    <ol className="stack" aria-label="Ton ordre">{s.lines.map((_, i) => <li key={i}>{v[i] != null ? <button type="button" disabled={shown} className={shown ? (s.lines[v[i]] === s.lines[i] ? 'good' : alt ? 'moved' : 'wrong') : ''} onClick={() => setVal(v.filter((x) => x !== v[i]))}><code dangerouslySetInnerHTML={{ __html: paint(s.lines[v[i]], s.lang) }} /></button> : <span />}</li>)}</ol>
    {alt ? <Other s={s} alt={alt} /> : <div className="bag">{bag.map(([l, i]) => <button type="button" key={i} disabled={shown || v.includes(i)} onClick={() => setVal([...v, i])}><code>{l}</code></button>)}</div>}</>
}
const same = (a, b) => { const n = (x) => x.replace(/[“”«»]/g, '"').replace(/[‘’`]/g, "'").replace(/["']/g, '').replace(/\s+/g, '').toLowerCase(); return n(a) === n(b) }
const Type = ({ s, val, setVal, shown, ok, enter }) => <><LineCode code={s.code} lang={s.lang} />
  <form onSubmit={(e) => { e.preventDefault(); enter() }}><input aria-label="Ton résultat" className={`typed ${shown ? (ok ? 'good' : 'wrong') : ''}`} value={val ?? ''} readOnly={shown} autoFocus={DESK} onChange={(e) => setVal(e.target.value)} placeholder="Ton résultat" autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck="false" enterKeyHint="done" /></form></>
const Bug = ({ s, val, setVal, shown, ok, out }) => <div className="bugs" role="group" aria-label="Lignes de code">{s.code.split('\n').map((l, i) => <button type="button" key={i} disabled={shown || out.includes(i + 1)} aria-pressed={val === i + 1} className={shown && val === i + 1 ? (ok ? 'good' : 'wrong') : out.includes(i + 1) ? 'out' : ''} onClick={() => setVal(i + 1)}><i>{i + 1}</i><code dangerouslySetInnerHTML={{ __html: paint(l, s.lang) || ' ' }} /></button>)}</div>

function Match({ s, val, setVal, seed, miss }) {
  const v = val || [], [l, setL] = useState(null), [no, setNo] = useState(null)
  const right = useMemo(() => notSame(s.pairs.map((p) => p[1]), seed), [s])
  return <div className="match">
    <div>{s.pairs.map(([a], i) => <button type="button" key={i} disabled={v.includes(i)} aria-pressed={l === i} onClick={() => setL(i)}><code>{a}</code></button>)}</div>
    <div>{right.map(([b, i]) => <button type="button" key={i} disabled={v.includes(i) || l == null} className={no === i ? 'wrong' : ''} onClick={() => { if (l === i) { sound('tap'); setVal([...v, i]); setL(null) } else { setNo(i); setTimeout(() => setNo(null), 450); miss() } }}>{b}</button>)}</div></div>
}
const Goals = ({ s, res }) => <section className="goals"><h2>Ce qu’il faut obtenir</h2><ul className="tests">{s.tests.map((t, i) => <li key={i} className={res ? (res.tests[i] ? 'yes' : 'no') : ''}>{res?.tests[i] ? <Check size={16} /> : <i />}<span><Say text={t.say} /></span></li>)}</ul></section>

function Write({ s, val, setVal, res, busy, onHint, hint, sol }) {
  const code = val ?? s.start
  return <>
    {s.fichiers && <Fichiers l={s.fichiers} />}{s.fichiers && <p className="nomf">{principal(s)}</p>}
    <Editor focus value={code} onChange={setVal} lang={s.lang} rows={6} errLine={res?.error?.line} />
    <div className="tools"><button type="button" className="quiet" onClick={onHint}><Lightbulb size={18} />{hint ? 'Voir la solution' : 'Un indice'}</button></div>
    {hint && <p className="hint"><Say text={s.hint} /></p>}{sol && <LineCode code={s.sol} lang={s.lang} />}
    {s.lang === 'react' && <ReactPreview code={code} tv={s.tv} fichiers={s.fichiers} nomf={s.nomf} />}{s.lang === 'html' ? <Preview html={code} cadre={s.cadre} fichiers={s.fichiers} /> : (s.lang !== 'react' || busy || res?.error || res?.lines.length > 0) && <Output res={res} busy={busy} />}
  </>
}

function Shell({ s, val, setVal, res, onHint, hint, sol }) {
  useEffect(() => { if (!val) openTerm(s.start).then(setVal) }, [])
  return <><TermBox v={val} onChange={setVal} />
    <div className="tools"><button type="button" className="quiet" onClick={onHint}><Lightbulb size={18} />{hint ? 'Voir la solution' : 'Un indice'}</button><button type="button" className="quiet" onClick={() => openTerm(s.start).then(setVal)}>Recommencer</button></div>
    {hint && <p className="hint"><Say text={s.hint} /></p>}{sol && <LineCode code={s.sol.join('\n')} lang="sh" />}</>
}

const Answer = ({ s }) => s.t === 'type' ? <p className="answer"><code>{s.ans}</code></p> : s.t === 'choice' ? <p className="answer">{s.opts[s.a]}</p>
  : s.t === 'bug' ? <><p>La ligne à corriger est la ligne {s.line} :</p><LineCode code={s.code.split('\n')[s.line - 1].trim()} lang={s.lang} /></>
    : <LineCode code={s.t === 'fill' ? s.a.reduce((c, x) => c.replace('___', () => x), s.code) : s.lines.join('\n')} lang={s.lang} />

// Si une mise à jour a changé l'exercice, la réponse gardée ne va plus avec : on ne reprend que la place.
const sign = (s) => JSON.stringify([s.t, s.q, s.title, s.opts, s.bank, s.lines, s.code, s.start, s.pairs]).length
function readPause(id) {
  const p = get().pauses?.[id], base = p?.refs?.map((r, i) => { const s = findStep(r); return s && { ...s, n: i, warm: i < p.warm } })
  return base?.length && base.every(Boolean) && p.at < base.length ? { ...p, base, same: sign(base[p.at]) === p.sign } : null
}
export default function Lesson({ id, close, again }) {
  const st = useStore(), review = id === 'review', drill = id.startsWith('drill:') ? id.slice(6) : null
  const [was] = useState(() => readPause(id)), keep = was?.same ? was : null
  const [{ lesson, course, base }] = useState(() => {
    const num = (l) => l.map((s, n) => ({ ...s, n }))
    if (was) { const f = review ? { lesson: { title: 'Révision' }, course: null } : findLesson(drill || id); return { ...f, base: was.base } }
    if (drill) { const f = findLesson(drill); return { ...f, base: num(series(drill, get())) } }
    if (!review) { const f = findLesson(id); return { ...f, base: num(lessonPlan(id, get())) } }
    return { lesson: { title: 'Révision' }, course: null, base: num(get().weak.map(findStep).filter(Boolean).slice(0, 10)) }
  })
  const queue = base, [at, setAt] = useState(was?.at || 0), [val, setVal] = useState(keep?.val ?? null), [fb, setFb] = useState(null)
  const [res, setRes] = useState(null), [busy, setBusy] = useState(false), [hint, setHint] = useState(keep?.hint || 0), [miss, setMiss] = useState(was?.miss || 0), [leave, setLeave] = useState(false), [end, setEnd] = useState(null)
  const [free, setFree] = useState(review || !!drill || !!was?.free), body = useRef(null), alive = useRef(true), tried = useRef(keep?.fails ? keep.at : -1), [fails, setFails] = useState(keep?.fails || 0), [out, setOut] = useState(keep?.out || []), [peek, setPeek] = useState(false)
  useEffect(() => { refill(); alive.current = true; return () => { alive.current = false } }, [])
  useEffect(() => { body.current?.scrollTo(0, 0) }, [at, end])
  const s = queue[at]
  // La place est gardée toute seule : bouton pause, appli fermée ou téléphone éteint.
  const snap = useRef(null), mark = useRef(get().pauses[id]?.when || 0), save = useRef(() => {
    // La place a changé sur un autre appareil : on n'écrit pas par-dessus.
    if (snap.current && (get().pauses[id]?.when || 0) === mark.current) mark.current = keepPause(id, { ...snap.current, when: Date.now() })
  })
  const passed = fb?.ok && at + 1 < queue.length
  snap.current = end || !(at || val != null || miss) ? null : { refs: queue.map((x) => x.ref), warm: queue.filter((x) => x.warm).length, miss, free, ...(passed ? { at: at + 1, val: null, sign: sign(queue[at + 1]) } : { at, val, fails, hint, out: fb && !fb.ok && (s.t === 'choice' || s.t === 'bug') ? [...out, val] : out, sign: sign(s) }) }
  if (snap.current && fb && !fb.ok && (s.t === 'choice' || s.t === 'bug')) snap.current.val = null
  useEffect(() => { const t = setTimeout(() => save.current(), 500); return () => clearTimeout(t) }, [at, val, fb, hint, miss, free])
  useEffect(() => {
    const now = () => save.current(), hide = () => document.hidden && now()
    addEventListener('pagehide', now); document.addEventListener('visibilitychange', hide)
    return () => { now(); removeEventListener('pagehide', now); document.removeEventListener('visibilitychange', hide) }
  }, [])
  const finish = (e) => { snap.current = null; dropPause(id); place(null); setEnd(e) }
  const restart = () => { snap.current = null; save.current = () => {}; dropPause(id); again(id, true) }
  // Le cours à revoir : la dernière explication avant cet exercice.
  const recall = s && s.t !== 'info' ? s.course : null
  if (import.meta.env.MODE === 'test') window.__step = s
  const shown = !!fb, empty = st.cells === 0 && !free
  const list = Array.isArray(val) ? val.filter((x) => x != null) : []
  const ready = { info: () => true, choice: () => val != null, type: () => !!val?.trim(), bug: () => val != null, fill: () => list.length === s.a.length, order: () => list.length === s.lines.length, match: () => list.length === s.pairs.length, term: () => val?.hist?.length > 0, code: () => (val ?? s.start).trim() !== '' }[s.t]()
  const remember = (keep) => set((x) => ({ weak: keep ? [...new Set([...x.weak, s.ref])] : x.weak.filter((r) => r !== s.ref) }))
  const good = (why, alt) => { sound('ok'); set((x) => { const l = s.ref.split('#')[0]; return { seen: { ...x.seen, [s.ref]: (x.seen[s.ref] || 0) + 1 }, recent: { ...x.recent, [l]: [...(x.recent[l] || []).filter((r) => r !== s.ref), s.ref].slice(-60) } } }); if ((s.t === 'code' || s.t === 'term') && hint > 1) remember(true); else if ((review || drill) && !fails) remember(false); setFb({ ok: true, why, alt }) }
  // Une erreur ne fait jamais avancer : on corrige ici. Seul le premier raté coûte une barre de batterie.
  const bad = (why) => { sound('no'); if (!fails) { setMiss((m) => m + 1); if (s.t !== 'code' && s.t !== 'term') remember(true); if (!free) loseCell() } tried.current = at; setFails(fails + 1); setFb({ ok: false, why }) }
  // 1er raté : une piste. Ensuite : l'explication complète.
  const clue = (first) => bad(fails ? s.why : first)
  function retry() {
    setFb(null)
    if (s.t === 'choice' || s.t === 'bug') { setOut([...out, val]); setVal(null) }
    if (s.t === 'fill') setVal(s.a.map((a, i) => (s.bank[val[i]] === a ? val[i] : null)))
    if (s.t === 'order') { const k = val.findIndex((x, i) => s.lines[x] !== s.lines[i]); setVal(val.slice(0, k)) }
  }
  // Au clavier : Entrée valide, 1 à 9 choisit, Retour arrière enlève, Échap quitte.
  const keys = useRef(null)
  useEffect(() => { const k = (e) => keys.current?.(e); addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [])
  keys.current = (e) => {
    if (e.repeat || e.isComposing || end || document.querySelector('.sheet')) return
    const t = e.target, typing = t.matches?.('input,textarea'), mod = e.metaKey || e.ctrlKey, all = (q) => body.current?.querySelectorAll(q) || []
    if (e.key === 'Escape') return setLeave(true)
    if (e.key === 'Enter') {
      if (!ready || busy || t.closest?.('.foot') || (typing && !mod && !fb?.ok && !(fb && s.t === 'type'))) return
      if (!typing && t.closest?.('button,a') && !t.closest('.opts,.bugs,.bank,.bag,.stack,.match,.holes')) return
      e.preventDefault(); return go()
    }
    if (typing || mod || e.altKey) return
    const n = +(/^(?:Digit|Numpad)([1-9])$/.exec(e.code)?.[1] || 0)
    if (n) all('.opts button,.bugs button,.bank button,.bag button')[n - 1]?.click()
    if (e.key === 'Backspace') [...all('.hole.set:not(:disabled),.stack button:not(:disabled)')].at(-1)?.click()
  }
  async function go() {
    if (s.t === 'info') return next()
    if (fb) return fb.ok ? next() : retry()
    if (s.t === 'choice') return val === s.a ? good(s.why) : clue('Ce n’est pas cette réponse. Relis la question et le code, puis choisis-en une autre.')
    if (s.t === 'type') return same(val, s.ans) ? good(s.why) : clue('Pas tout à fait. Suis le code étape par étape, et touche une ligne si un mot te bloque.')
    if (s.t === 'bug') return val === s.line ? good(s.why) : clue(`La ligne ${val} est correcte. Compare les autres avec l’exemple du cours.`)
    if (s.t === 'fill') { const k = val.filter((x, i) => s.bank[x] === s.a[i]).length; return k === s.a.length ? good(s.why) : clue(k ? `${k} trou sur ${s.a.length} est juste. Change celui en rouge.` : 'Aucun trou n’est juste pour l’instant. Touche un mot utile pour voir à quoi il sert.') }
    // Un autre ordre peut être juste : on le lance pour de vrai avant de dire non.
    if (s.t === 'order' && s.src && val.some((x, i) => s.lines[x] !== s.lines[i])) {
      setBusy(true)
      const text = val.map((x) => s.lines[x])
      let ok = false
      try { if (s.src.t === 'term') { let v = await openTerm(s.src.start); for (const c of text) v = await typeTerm(v, c.trim()); ok = gradeTerm(s.src.tests, v).ok } else ok = (await run(s.lang, text.join('\n'), { tests: s.src.tests, tv: s.src.tv })).ok } catch { /* ordre faux */ }
      if (!alive.current) return
      setBusy(false)
      if (ok) { const alt = otherOrder(s.lines, text, s.lang); return alt.no ? bad(alt.no) : good('Ton ordre est juste aussi. Lis pourquoi juste au-dessus.', alt) }
    }
    if (s.t === 'order') { const k = val.findIndex((x, i) => s.lines[x] !== s.lines[i]); return k < 0 ? good(s.why) : clue(k ? `${k > 1 ? `Les ${k} premières lignes sont bonnes` : 'La première ligne est bonne'}. Cherche ce qui vient juste après.` : 'La première ligne n’est pas la bonne. Que faut-il avant tout le reste ?') }
    if (s.t === 'match') return good('Toutes les paires sont trouvées.')
    setBusy(true); const code = val ?? s.start
    const r = await (s.t === 'term' ? gradeTerm(s.tests, val) : run(s.lang, code, { tests: s.tests, tv: s.tv, fichiers: s.fichiers, nomf: s.nomf }))
    if (!alive.current) return
    setBusy(false); setRes(r)
    if (r.ok) good(s.t === 'term' ? 'Le serveur est dans l’état demandé.' : 'Ton code fait exactement ce qui était demandé.')
    else { const k = r.tests.indexOf(false); bad(r.error ? r.error.help || r.error.msg : `Il reste : ${s.tests[k].say}.`) }
  }
  function next() {
    setVal(null); setFb(null); setRes(null); setHint(0); setFails(0); setOut([])
    if (at + 1 < queue.length) return setAt(at + 1)
    if (review || drill) { win((x) => (drill ? { series: { ...x.series, [drill]: (x.series[drill] || 0) + 1 } } : {}), 10); sound('win'); return finish({ sparks: 10, miss }) }
    const first = !get().done[id], sparks = first ? (free ? 5 : Math.max(10, 25 - miss * 3)) : 5
    win((x) => ({ done: { ...x.done, [id]: Math.max(x.done[id] || 0, miss === 0 ? 3 : miss < 3 ? 2 : 1) } }), sparks)
    const diploma = !get().diplomas[course.id] && lessonsOf(course).every((l) => get().done[l.id])
    if (diploma) set((x) => ({ diplomas: { ...x.diplomas, [course.id]: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) } }))
    sound('win'); finish({ sparks, miss, diploma })
  }
  if (end?.diploma) return <div className="lesson end"><div className="lbody"><Luci mood="win" size={120} /><h1>Cursus {course.name} terminé</h1><Diploma c={course} name={st.name} date={st.diplomas[course.id]} /><p>Ton diplôme est rangé dans ton profil.</p></div><div className="foot">{hasMini(chapterKey(course, course.chapters.length - 1)) && <Cap className="wide" onClick={() => again('mini:' + chapterKey(course, course.chapters.length - 1), true)}>Le grand projet à coder</Cap>}<Cap tone="course" className="wide" onClick={close}>Revenir au parcours</Cap></div></div>
  if (end) return <div className="lesson end"><div className="lbody"><Luci mood="win" size={150} /><h1>{review ? 'Révision finie' : drill ? 'Série terminée' : 'Leçon réussie'}</h1><p>{review ? '' : `${lesson.title}. `}{end.miss === 0 ? 'Aucune erreur.' : `${end.miss} erreur${end.miss > 1 ? 's' : ''}, toutes corrigées.`}</p><p className="gain"><Zap size={22} />{end.sparks} étincelles</p></div><div className="foot">{!review && hasMini(drill || id) && <Cap tone="course" className="wide" onClick={() => again('mini:' + (drill || id), true)}>Mon mini-projet à coder</Cap>}{!review && lesson.key !== 'projet' && <Cap className="wide" onClick={() => again(drill || id)}>{fresh(drill || id, st.seen) >= 10 ? '10 nouveaux exercices' : 'Encore 10 exercices'}</Cap>}<Cap tone={!review && hasMini(drill || id) ? 'bone' : 'course'} className="wide" onClick={close}>Revenir au parcours</Cap></div></div>
  // Trou, ordre, ligne fausse : la page terminée s'affiche dès que c'est juste.
  const plein = s.t === 'fill' ? s.a.reduce((c, x) => c.replace('___', () => x), s.code) : s.t === 'order' ? s.lines.join('\n') : '', ecran = /export default/.test(plein) && (/from 'react'/.test(plein) || !/\buse[A-Z]/.test(plein)) ? plein : null
  const page = plein && shows(plein)
  const label = busy ? 'Vérification…' : s.t === 'info' ? 'Continuer' : fb ? (fb.ok ? 'Continuer' : s.t === 'code' ? 'Corriger mon code' : 'Corriger') : s.t === 'code' && !['yaml', 'docker', 'json'].includes(s.lang) ? 'Lancer et vérifier' : 'Vérifier'
  return <Asker><div className="lesson">
    <header className="ltop"><button type="button" className="icon" aria-label="Mettre en pause" onClick={() => setLeave(true)}><Pause fill="currentColor" /></button>
      <div className="prog" role="progressbar" aria-label="Avancement" aria-valuemin={0} aria-valuemax={queue.length} aria-valuenow={at}>{queue.map((_, i) => <i key={i} className={i < at ? 'on' : i === at ? 'cur' : ''} />)}</div><Battery n={st.cells} /></header>
    <div className={`lbody ${s.t === 'code' || s.t === 'term' ? 'split' : ''}`} ref={body} key={at}>
      {s.t === 'info' ? <>{s.neuf && <p className="tag">{s.neuf}</p>}<h1>{s.title}</h1><Course s={s} vue={s.view && (s.lang === 'react' ? (s.avant ? <div className="avap"><h2>Avant</h2><ReactPreview code={s.avant} tv={s.tv} fichiers={s.fichiers} nomf={s.nomf} /><h2>Après</h2><ReactPreview code={s.code} tv={s.tv} fichiers={s.fichiers} nomf={s.nomf} /></div> : <ReactPreview code={s.code} tv={s.tv} fichiers={s.fichiers} nomf={s.nomf} />) : s.avant ? <div className="avap"><h2>Avant</h2><Preview html={s.avant} cadre={s.cadre} fichiers={s.fichiers} /><h2>Après</h2><Preview html={s.code} cadre={s.cadre} fichiers={s.fichiers} /></div> : <Preview html={s.code} cadre={s.cadre} fichiers={s.fichiers} />)} /><Helpers key={at} s={s} /></>
        : <><div className="side">{s.warm && <p className="tag">Rappel de la leçon d’avant</p>}{s.missed && <p className="tag">Tu l’avais raté, on le refait</p>}<h1 className={`q ${s.q.length > 95 ? 'long' : ''}`}><Say text={s.q} /></h1><p className="how">{DESK ? HOW[s.t].replace(/Touche/g, 'Clique sur').replace(/touche/g, 'clique sur') : HOW[s.t]}</p>
          {s.plan && <section className="plan"><h2>Les étapes</h2><ol>{s.plan.map((x) => <li key={x}><span><Say text={x} /></span></li>)}</ol></section>}<Helpers key={at} s={s} course={recall} />{(s.t === 'code' || s.t === 'term') && <Goals s={s} res={res} />}</div><div className="work">
          {s.t === 'choice' && <Choice {...{ s, val, setVal, shown, out }} ok={fb?.ok} />}{s.t === 'fill' && <Fill {...{ s, val, setVal, shown }} />}
          {s.t === 'order' && <Order {...{ s, val, setVal, shown }} seed={s.n + 3} alt={fb?.alt} />}{s.t === 'type' && <Type {...{ s, val, setVal, shown }} ok={fb?.ok} enter={() => ready && !fb && go()} />}{s.t === 'bug' && <Bug {...{ s, val, setVal, shown, out }} ok={fb?.ok} />}
          {s.t === 'match' && <Match {...{ s, val, setVal }} seed={s.n + 5} miss={() => { sound('no'); setMiss((m) => m + 1) }} />}
          {s.t === 'term' && <Shell {...{ s, val, res }} setVal={(v) => { setVal(v); setRes(null); if (fb && !fb.ok) setFb(null) }} hint={hint > 0} sol={hint > 1} onHint={() => setHint((h) => Math.min(2, h + 1))} />}
          {s.t === 'code' && <Write {...{ s, val, res, busy }} setVal={(v) => { setVal(v); if (fb && !fb.ok) setFb(null) }} hint={hint > 0} sol={hint > 1} onHint={() => setHint((h) => Math.min(2, h + 1))} />}
          {fb?.ok && s.lang === 'react' && ecran && <div className="avap"><h2>Voilà ce que ça donne</h2><ReactPreview code={ecran} tv={s.tv} fichiers={s.fichiers} nomf={s.nomf} /></div>}
          {fb?.ok && s.lang === 'html' && page && <div className="avap"><h2>Voilà ce que ça donne</h2><Preview html={page} cadre={s.cadre} fichiers={s.fichiers} /></div>}</div></>}
    </div>
    <div className={`foot ${fb ? (fb.ok ? 'fok' : 'fno') : ''}`}>
      {fb && <div className="fb" role="status"><Luci mood={fb.ok ? 'win' : 'sad'} size={64} /><div><strong>{fb.ok ? (fails ? 'Corrigé' : 'Bien vu') : fails > 1 ? 'Pas encore' : 'Presque'}</strong><p><Say text={fb.why} /></p></div></div>}
      {fb && !fb.ok && fails > 1 && !['code', 'term'].includes(s.t) && <button type="button" className="quiet" onClick={() => setPeek(true)}><Lightbulb size={18} />Voir la réponse</button>}
      <Cap tone={fb && !fb.ok ? 'bone' : 'course'} className="wide" disabled={!ready || busy} onClick={go}>{s.t === 'code' && !fb && !busy && <Play size={18} fill="currentColor" />}{label}{DESK && !busy && <kbd>{['code', 'term'].includes(s.t) && !fb?.ok ? `${MOD} ` : ''}Entrée</kbd>}</Cap>
    </div>
    {empty && !fb && tried.current !== at && <Sheet title="Batterie vide" onClose={close}><div className="center"><Luci mood="sad" /><p>Une barre revient toutes les 20 minutes. Tu peux aussi recharger tout de suite, ou finir la leçon sans batterie : elle ne rapportera que 5 étincelles.</p>
      <Cap tone="course" className="wide" disabled={st.sparks < 20} onClick={() => set((x) => ({ sparks: x.sparks - 20, cells: MAX, cellAt: 0 }))}>Recharger pour 20 étincelles</Cap><Cap className="wide" onClick={() => setFree(true)}>Continuer sans batterie</Cap></div></Sheet>}
    {peek && <Sheet title="La réponse" onClose={() => setPeek(false)}><Answer s={s} /><div className="rich"><SayRich text={s.why} /></div><Cap tone="course" className="wide" onClick={() => { setPeek(false); retry() }}>À moi de le refaire</Cap></Sheet>}
    {leave && <Sheet title="Leçon en pause" onClose={() => setLeave(false)}><p>Ta place est gardée : étape {at + 1} sur {queue.length}, avec ta réponse en cours. Reviens quand tu veux, même après avoir fermé l’appli.</p><Cap tone="course" className="wide" onClick={() => setLeave(false)}><Play size={18} fill="currentColor" />Continuer</Cap><Cap className="wide" onClick={close}>Quitter et reprendre plus tard</Cap>{at > 0 && <button type="button" className="quiet wide" onClick={restart}><RotateCcw size={18} />Recommencer au début</button>}</Sheet>}
  </div></Asker>
}
