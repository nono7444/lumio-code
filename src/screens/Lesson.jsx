import { useMemo, useState, useRef, useEffect } from 'react'
import { X, Play, Lightbulb, Check, Zap } from 'lucide-react'
import { useStore, set, get, loseCell, win, refill, sound, MAX } from '../store.js'
import { lessonsOf, findLesson } from '../content/index.js'
import { Diploma } from './Profile.jsx'
import { Cap, Luci, Battery, Code, Rich, Editor, Output, Preview, ReactPreview, TermBox, Sheet, paint } from '../ui/kit.jsx'
import { run } from '../run/index.js'
import { openTerm, gradeTerm } from '../run/term.js'

const mix = (a, seed) => { const o = a.map((v, i) => [v, i]); let h = seed * 9301 + 49297; for (let i = o.length - 1; i > 0; i--) { h = (h * 9301 + 49297) % 233280; const j = Math.floor(h / 233280 * (i + 1));[o[i], o[j]] = [o[j], o[i]] } return o }
const notSame = (a, seed) => { let r = mix(a, seed), k = 1; while (r.every(([, i], n) => i === n) && k < 9) r = mix(a, seed + k++); return r }

const Choice = ({ s, val, setVal, shown }) => <>
  {s.code && <Code code={s.code} lang={s.lang} />}
  <div className="opts" role="group" aria-label="Réponses">{s.opts.map((o, i) => <button type="button" key={i} aria-pressed={val === i} disabled={shown} className={shown && i === s.a ? 'good' : shown && val === i ? 'wrong' : ''} onClick={() => setVal(i)}>{o}</button>)}</div></>

function Fill({ s, val, setVal, shown }) {
  const v = val || [], parts = s.code.split('___'), full = v.filter((x) => x != null).length === s.a.length
  const put = (i) => { if (full || shown) return; const n = [...v]; let k = 0; while (n[k] != null) k++; n[k] = i; setVal(n) }
  return <>
    <pre className="code"><code>{parts.map((p, i) => <span key={i}><span dangerouslySetInnerHTML={{ __html: paint(p, s.lang) }} />{i < s.a.length && <button type="button" disabled={shown} className={`hole ${v[i] != null ? 'set' : ''} ${shown ? (s.bank[v[i]] === s.a[i] ? 'good' : 'wrong') : ''}`} aria-label={v[i] != null ? `Retirer ${s.bank[v[i]]}` : 'Trou à remplir'} onClick={() => { const n = [...v]; n[i] = null; setVal(n) }}>{v[i] != null ? s.bank[v[i]] : '\u2002\u2002\u2002'}</button>}</span>)}</code></pre>
    <div className="bank">{s.bank.map((b, i) => <Cap key={i} className="small" disabled={shown || v.includes(i)} onClick={() => put(i)}>{b}</Cap>)}</div></>
}
function Order({ s, val, setVal, shown, seed }) {
  const v = val || [], bag = useMemo(() => notSame(s.lines, seed), [s])
  return <>
    <ol className="stack" aria-label="Ton ordre">{s.lines.map((_, i) => <li key={i}>{v[i] != null ? <button type="button" disabled={shown} className={shown ? (s.lines[v[i]] === s.lines[i] ? 'good' : 'wrong') : ''} onClick={() => setVal(v.filter((x) => x !== v[i]))}><code dangerouslySetInnerHTML={{ __html: paint(s.lines[v[i]], s.lang) }} /></button> : <span />}</li>)}</ol>
    <div className="bag">{bag.map(([l, i]) => <button type="button" key={i} disabled={shown || v.includes(i)} onClick={() => setVal([...v, i])}><code>{l}</code></button>)}</div></>
}
const Bug = ({ s, val, setVal, shown }) => <div className="bugs" role="group" aria-label="Lignes de code">{s.code.split('\n').map((l, i) => <button type="button" key={i} disabled={shown} aria-pressed={val === i + 1} className={shown && i + 1 === s.line ? 'good' : shown && val === i + 1 ? 'wrong' : ''} onClick={() => setVal(i + 1)}><i>{i + 1}</i><code dangerouslySetInnerHTML={{ __html: paint(l, s.lang) || ' ' }} /></button>)}</div>

function Match({ s, val, setVal, seed, miss }) {
  const v = val || [], [l, setL] = useState(null), [no, setNo] = useState(null)
  const right = useMemo(() => notSame(s.pairs.map((p) => p[1]), seed), [s])
  return <div className="match">
    <div>{s.pairs.map(([a], i) => <button type="button" key={i} disabled={v.includes(i)} aria-pressed={l === i} onClick={() => setL(i)}><code>{a}</code></button>)}</div>
    <div>{right.map(([b, i]) => <button type="button" key={i} disabled={v.includes(i) || l == null} className={no === i ? 'wrong' : ''} onClick={() => { if (l === i) { sound('tap'); setVal([...v, i]); setL(null) } else { setNo(i); setTimeout(() => setNo(null), 450); miss() } }}>{b}</button>)}</div></div>
}
function Write({ s, val, setVal, res, busy, onHint, hint, sol }) {
  const code = val ?? s.start
  return <>
    <Editor value={code} onChange={setVal} lang={s.lang} rows={6} errLine={res?.error?.line} />
    <div className="tools"><button type="button" className="quiet" onClick={onHint}><Lightbulb size={18} />{hint ? 'Voir la solution' : 'Un indice'}</button></div>
    {hint && <p className="hint">{s.hint}</p>}{sol && <Code code={s.sol} lang={s.lang} />}
    {s.lang === 'react' && <ReactPreview code={code} tv={s.tv} />}{s.lang === 'html' ? <Preview html={code} /> : (s.lang !== 'react' || busy || res?.error || res?.lines.length > 0) && <Output res={res} busy={busy} />}
    <ul className="tests">{s.tests.map((t, i) => <li key={i} className={res ? (res.tests[i] ? 'yes' : 'no') : ''}>{res?.tests[i] ? <Check size={16} /> : <i />}{t.say}</li>)}</ul></>
}

function Shell({ s, val, setVal, res, onHint, hint, sol }) {
  useEffect(() => { if (!val) openTerm(s.start).then(setVal) }, [])
  return <><TermBox v={val} onChange={setVal} />
    <div className="tools"><button type="button" className="quiet" onClick={onHint}><Lightbulb size={18} />{hint ? 'Voir la solution' : 'Un indice'}</button><button type="button" className="quiet" onClick={() => openTerm(s.start).then(setVal)}>Recommencer</button></div>
    {hint && <p className="hint">{s.hint}</p>}{sol && <Code code={s.sol.join('\n')} lang="sh" />}
    <ul className="tests">{s.tests.map((t, i) => <li key={i} className={res ? (res.tests[i] ? 'yes' : 'no') : ''}>{res?.tests[i] ? <Check size={16} /> : <i />}{t.say}</li>)}</ul></>
}

export default function Lesson({ id, close }) {
  const st = useStore(), review = id === 'review'
  const [{ lesson, course, base }] = useState(() => {
    if (!review) { const f = findLesson(id); return { ...f, base: f.lesson.steps.map((s, i) => ({ lang: f.course.lang, ...s, n: i, ref: `${id}#${i}` })) } }
    const steps = get().weak.flatMap((ref) => { const [l, i] = ref.split('#'), f = findLesson(l), s = f?.lesson.steps[i]; return s ? [{ lang: f.course.lang, ...s, n: +i, ref }] : [] }).slice(0, 10)
    return { lesson: { title: 'Révision' }, course: null, base: steps }
  })
  const [queue, setQueue] = useState(base), [at, setAt] = useState(0), [val, setVal] = useState(null), [fb, setFb] = useState(null)
  const [res, setRes] = useState(null), [busy, setBusy] = useState(false), [hint, setHint] = useState(0), [miss, setMiss] = useState(0), [leave, setLeave] = useState(false), [end, setEnd] = useState(null)
  const [free, setFree] = useState(id === "review"), body = useRef(null), alive = useRef(true), tried = useRef(-1), latest = useRef(null)
  useEffect(() => { refill(); alive.current = true; return () => { alive.current = false } }, [])
  useEffect(() => { body.current?.scrollTo(0, 0) }, [at, end])
  const s = queue[at]; latest.current = val
  const shown = !!fb, empty = st.cells === 0 && !free
  const list = Array.isArray(val) ? val.filter((x) => x != null) : []
  const ready = { info: () => true, choice: () => val != null, bug: () => val != null, fill: () => list.length === s.a.length, order: () => list.length === s.lines.length, match: () => list.length === s.pairs.length, term: () => val?.hist?.length > 0, code: () => (val ?? s.start).trim() !== '' }[s.t]()
  const remember = (keep) => set((x) => ({ weak: keep ? [...new Set([...x.weak, s.ref])] : x.weak.filter((r) => r !== s.ref) }))
  const good = (why) => { sound('ok'); if ((s.t === 'code' || s.t === 'term') && hint > 1) remember(true); else if (review && !queue.slice(0, at).includes(s)) remember(false); setFb({ ok: true, why }) }
  const bad = (why, retry) => { sound('no'); setMiss((m) => m + 1); if (!retry) remember(true); if (!free && !(retry && tried.current === at)) loseCell(); tried.current = at; setFb({ ok: false, why, retry }) }
  async function go() {
    if (s.t === 'info') return next()
    if (fb) { if (fb.retry) return setFb(null); return next(!fb.ok) }
    if (s.t === 'choice') return val === s.a ? good(s.why) : bad(s.why)
    if (s.t === 'bug') return val === s.line ? good(s.why) : bad(s.why)
    if (s.t === 'fill') return val.every((x, i) => s.bank[x] === s.a[i]) ? good(s.why) : bad(s.why)
    if (s.t === 'order') return val.every((x, i) => s.lines[x] === s.lines[i]) ? good(s.why) : bad(s.why)
    if (s.t === 'match') return good('Toutes les paires sont trouvées.')
    setBusy(true); const code = val ?? s.start
    const r = await (s.t === 'term' ? gradeTerm(s.tests, val) : run(s.lang, code, { tests: s.tests, tv: s.tv }))
    if (!alive.current) return
    setBusy(false); setRes(r)
    if (r.ok) good(s.t === 'term' ? 'Le serveur est dans l’état demandé.' : 'Ton code fait exactement ce qui était demandé.')
    else { const k = r.tests.indexOf(false); bad(r.error ? r.error.help || r.error.msg : `Il reste : ${s.tests[k].say}.`, true) }
  }
  function next(again) {
    const q = again ? [...queue, s] : queue
    if (again) setQueue(q)
    setVal(null); setFb(null); setRes(null); setHint(0)
    if (at + 1 < q.length) return setAt(at + 1)
    if (review) { win(() => ({}), 10); sound('win'); return setEnd({ sparks: 10, miss }) }
    const first = !get().done[id], sparks = first ? (free ? 5 : Math.max(10, 25 - miss * 3)) : 5
    win((x) => ({ done: { ...x.done, [id]: Math.max(x.done[id] || 0, miss === 0 ? 3 : miss < 3 ? 2 : 1) } }), sparks)
    const diploma = !get().diplomas[course.id] && lessonsOf(course).every((l) => get().done[l.id])
    if (diploma) set((x) => ({ diplomas: { ...x.diplomas, [course.id]: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) } }))
    sound('win'); setEnd({ sparks, miss, diploma })
  }
  if (end?.diploma) return <div className="lesson end"><div className="lbody"><Luci mood="win" size={120} /><h1>Cursus {course.name} terminé</h1><Diploma c={course} name={st.name} date={st.diplomas[course.id]} /><p>Ton diplôme est rangé dans ton profil.</p></div><div className="foot"><Cap tone="course" className="wide" onClick={close}>Revenir au parcours</Cap></div></div>
  if (end) return <div className="lesson end"><div className="lbody"><Luci mood="win" size={150} /><h1>{review ? 'Révision finie' : 'Leçon réussie'}</h1><p>{review ? '' : `${lesson.title}. `}{end.miss === 0 ? 'Aucune erreur.' : `${end.miss} erreur${end.miss > 1 ? 's' : ''}, toutes corrigées.`}</p><p className="gain"><Zap size={22} />{end.sparks} étincelles</p></div><div className="foot"><Cap tone="course" className="wide" onClick={close}>Revenir au parcours</Cap></div></div>
  const label = busy ? 'Vérification…' : s.t === 'info' ? 'Continuer' : fb ? (fb.retry ? (s.t === 'term' ? 'Reprendre' : 'Corriger mon code') : 'Continuer') : s.t === 'code' && s.lang !== 'yaml' && s.lang !== 'docker' ? 'Lancer et vérifier' : 'Vérifier'
  return <div className="lesson">
    <header className="ltop"><button type="button" className="icon" aria-label="Quitter la leçon" onClick={() => (at ? setLeave(true) : close())}><X /></button>
      <div className="prog" role="progressbar" aria-label="Avancement" aria-valuemin={0} aria-valuemax={queue.length} aria-valuenow={at}>{queue.map((_, i) => <i key={i} className={i < at ? 'on' : i === at ? 'cur' : ''} />)}</div><Battery n={st.cells} /></header>
    <div className="lbody" ref={body} key={at}>
      {s.t === 'info' ? <><h1>{s.title}</h1><div className="rich"><Rich text={s.text} /></div><Code code={s.code} lang={s.lang} />{s.view ? (s.lang === 'react' ? <ReactPreview code={s.code} tv={s.tv} /> : <Preview html={s.code} />) : s.out && <div className="console">{s.out.split('\n').map((l, i) => <pre key={i}>{l}</pre>)}</div>}</>
        : <><h1 className={`q ${s.q.length > 95 ? 'long' : ''}`}>{s.q.replace(/« /g, '«\u00a0').replace(/ ([»?:;!])/g, '\u00a0$1')}</h1>
          {s.t === 'choice' && <Choice {...{ s, val, setVal, shown }} />}{s.t === 'fill' && <Fill {...{ s, val, setVal, shown }} />}
          {s.t === 'order' && <Order {...{ s, val, setVal, shown }} seed={s.n + 3} />}{s.t === 'bug' && <Bug {...{ s, val, setVal, shown }} />}
          {s.t === 'match' && <Match {...{ s, val, setVal }} seed={s.n + 5} miss={() => { sound('no'); setMiss((m) => m + 1) }} />}
          {s.t === 'term' && <Shell {...{ s, val, res }} setVal={(v) => { setVal(v); setRes(null); if (fb && !fb.ok) setFb(null) }} hint={hint > 0} sol={hint > 1} onHint={() => setHint((h) => Math.min(2, h + 1))} />}
          {s.t === 'code' && <Write {...{ s, val, res, busy }} setVal={(v) => { setVal(v); if (fb && !fb.ok) setFb(null) }} hint={hint > 0} sol={hint > 1} onHint={() => setHint((h) => Math.min(2, h + 1))} />}</>}
    </div>
    <div className={`foot ${fb ? (fb.ok ? 'fok' : 'fno') : ''}`}>
      {fb && <div className="fb" role="status"><Luci mood={fb.ok ? 'win' : 'sad'} size={64} /><div><strong>{fb.ok ? 'Bien vu' : fb.retry ? 'Presque' : 'Pas encore'}</strong><p>{fb.why}{!fb.ok && !fb.retry ? ' Cet exercice reviendra à la fin.' : ''}</p></div></div>}
      <Cap tone={fb && !fb.ok ? 'bone' : 'course'} className="wide" disabled={!ready || busy} onClick={go}>{s.t === 'code' && !fb && !busy && <Play size={18} fill="currentColor" />}{label}</Cap>
    </div>
    {empty && !fb && tried.current !== at && <Sheet title="Batterie vide" onClose={close}><div className="center"><Luci mood="sad" /><p>Une barre revient toutes les 20 minutes. Tu peux aussi recharger tout de suite, ou finir la leçon sans batterie : elle ne rapportera que 5 étincelles.</p>
      <Cap tone="course" className="wide" disabled={st.sparks < 20} onClick={() => set((x) => ({ sparks: x.sparks - 20, cells: MAX, cellAt: 0 }))}>Recharger pour 20 étincelles</Cap><Cap className="wide" onClick={() => setFree(true)}>Continuer sans batterie</Cap></div></Sheet>}
    {leave && <Sheet title="Quitter la leçon ?" onClose={() => setLeave(false)}><p>Tu reprendras cette leçon au début.</p><Cap className="wide" onClick={() => setLeave(false)}>Rester</Cap><button type="button" className="quiet wide" onClick={close}>Quitter</button></Sheet>}
  </div>
}
