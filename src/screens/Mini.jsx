import { useState, useEffect, useLayoutEffect, useRef } from 'react'
import { ArrowLeft, Check, Lightbulb, Play, Shuffle, Zap } from 'lucide-react'
import { useStore, set, get, win, sound } from '../store.js'
import { byId, findLesson } from '../content/index.js'
import { mini, hasMini, chapterKey } from '../content/mini.js'
import { checkPage, typo } from '../run/page.js'
import { Cap, Luci, Editor, Preview, Sheet, DESK, MOD } from '../ui/kit.jsx'
import { Say, Asker, LineCode } from '../ui/words.jsx'

// Une commande à coder sur une page vide. L'aide ne vient que si on la demande : les étapes, puis la solution.
export default function Mini(p) {
  const old = (m) => !m || m.ok || m.code === undefined, [ready, setReady] = useState(() => !old(get().minis[p.id]))
  // Projet fini la dernière fois : on en ouvre un nouveau.
  useLayoutEffect(() => {
    const m = get().minis[p.id]
    if (old(m)) set((x) => ({ minis: { ...x.minis, [p.id]: { n: (m?.n ?? -1) + 1, won: m?.won || 0, code: '', help: 0 } } }))
    setReady(true)
  }, [])
  return ready ? <Order {...p} /> : null
}
function Order({ id, close, go }) {
  const s = useStore(), big = id.includes('/')
  const m = s.minis[id], job = useState(() => ({}))[0]
  if (job.n !== m.n) Object.assign(job, mini(id, m.n), { n: m.n })
  const found = big ? null : findLesson(id), place = big ? byId(id.split('/')[0]).chapters.find((_, i, l) => chapterKey({ id: id.split('/')[0], chapters: l }, i) === id).title : found.lesson.title
  const [res, setRes] = useState(null), [slip, setSlip] = useState(null), [busy, setBusy] = useState(false), [skip, setSkip] = useState(false), [gain, setGain] = useState(0), body = useRef(null), alive = useRef(true)
  useEffect(() => { alive.current = true; return () => { alive.current = false } }, [])
  const save = (p) => set((x) => ({ minis: { ...x.minis, [id]: { ...x.minis[id], ...p } } }))
  const write = (code) => { save({ code }); setRes(null); setSlip(null) }
  const fresh = () => { save({ n: m.n + 1, code: '', help: 0, ok: false }); setRes(null); setSlip(null); setSkip(false); setGain(0); body.current?.scrollTo(0, 0) }
  async function check() {
    if (busy || m.ok || !m.code.trim()) return
    setBusy(true)
    const bad = typo(m.code)
    let r
    try { r = await checkPage(m.code, job.goals) } catch { r = { tests: job.goals.map(() => false), ok: false } }
    if (!alive.current) return
    setBusy(false); setRes(r); setSlip(bad)
    if (!r.ok || bad) return sound('no')
    const got = m.help > 1 ? 5 : big ? 30 : 15
    win((x) => ({ minis: { ...x.minis, [id]: { ...x.minis[id], ok: true, won: (x.minis[id].won || 0) + 1 } } }), got)
    sound('win'); setGain(got)
  }
  const chap = found && found.course.chapters.findIndex((c) => c.lessons.includes(found.lesson)), next = found && chapterKey(found.course, chap)
  const chapter = found && hasMini(next) && found.course.chapters[chap].lessons.every((l) => s.done[l.id])
  const left = res?.tests.filter((x) => !x).length
  return <Asker><div className="lesson mini">
    <header className="ltop"><button type="button" className="icon" aria-label="Retour au parcours" onClick={close}><ArrowLeft /></button><strong>{big ? 'Projet du chapitre' : 'Mini-projet'} n° {m.n + 1}</strong></header>
    <div className="lbody split" ref={body}>
      <div className="side"><p className="tag">{place}</p><h1>{job.title}</h1><p><Say text={job.ask} /></p>
        <section className="goals"><h2>Ce que la page doit avoir</h2><ul className="tests">{job.goals.map((g, i) => <li key={m.n + '-' + i} className={res ? (res.tests[i] ? 'yes' : 'no') : ''}>{res?.tests[i] ? <Check size={16} /> : <i />}<span><Say text={g.say} /></span></li>)}</ul></section>
        {!m.ok && <div className="row">{m.help < 2 && <button type="button" className="quiet" onClick={() => save({ help: m.help + 1 })}><Lightbulb size={18} />{m.help ? 'Voir la solution' : 'Je bloque, montre-moi les étapes'}</button>}
          <button type="button" className="quiet" onClick={() => (m.code.trim() ? setSkip(true) : fresh())}><Shuffle size={18} />Un autre projet</button></div>}
        {m.help > 0 && <section className="plan"><h2>Les étapes</h2><ol>{job.steps.map((x) => <li key={x}><span><Say text={x} /></span></li>)}</ol></section>}
        {m.help > 1 && <section className="goals"><h2>Une solution possible</h2><LineCode code={job.sol} lang="html" /></section>}
      </div>
      <div className="work"><Editor focus key={m.n} value={m.code} onChange={write} lang="html" rows={10} errLine={slip?.line} onRun={check} />
        {slip && <p className="typo" role="status"><strong>Ligne {slip.line}.</strong> <Say text={slip.msg} /></p>}
        <Preview html={m.code} tall /></div>
    </div>
    <div className={`foot ${m.ok ? 'fok' : res ? 'fno' : ''}`}>
      {m.ok ? <><div className="fb" role="status"><Luci mood="win" size={64} /><div><strong>Le client est ravi</strong><p>{m.help > 1 ? 'Ta page est juste. Essaie le prochain sans la solution.' : 'Tu as écrit cette page toi-même.'} {gain > 0 && <><Zap size={16} /> {gain} étincelles</>}</p></div></div>
        {chapter && <Cap tone="course" className="wide" onClick={() => go('mini:' + next)}>Le projet du chapitre</Cap>}
        <Cap tone={chapter ? 'bone' : 'course'} className="wide" onClick={fresh}>Encore un, différent</Cap><Cap className="wide" onClick={close}>Revenir au parcours</Cap></>
        : <>{res && <div className="fb" role="status"><Luci mood="sad" size={64} /><div><strong>Presque</strong><p>{slip ? `Commence par la ligne ${slip.line} : ${slip.msg}` : `Il reste ${left} point${left > 1 ? 's' : ''} à corriger, marqué${left > 1 ? 's' : ''} en rouge.`}</p></div></div>}
          <Cap tone="course" className="wide" disabled={busy || !m.code.trim()} onClick={check}><Play size={18} fill="currentColor" />{busy ? 'Vérification…' : 'Vérifier ma page'}{DESK && !busy && <kbd>{MOD} Entrée</kbd>}</Cap></>}
    </div>
    {skip && <Sheet title="Changer de projet ?" onClose={() => setSkip(false)}><p>Le code que tu as écrit ici sera effacé.</p><Cap tone="course" className="wide" onClick={() => setSkip(false)}>Garder mon code</Cap><Cap className="wide" onClick={fresh}>Prendre un autre projet</Cap></Sheet>}
  </div></Asker>
}
