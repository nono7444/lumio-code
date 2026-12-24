import { useState, useEffect, useLayoutEffect, useRef } from 'react'
import { ArrowLeft, Check, Lightbulb, Play, RotateCcw, Shuffle, Zap } from 'lucide-react'
import { useStore, set, get, win, sound, place as noter } from '../store.js'
import { byId, findLesson } from '../content/index.js'
import { mini, hasMini, chapterKey } from '../content/mini.js'
import { checkPage, typo } from '../run/page.js'
import { prepare, grade, openTerm } from '../run/mini.js'
import { typeTerm } from '../run/term.js'
import { Cap, Luci, Editor, Preview, Output, ReactPreview, TermBox, Sheet, DESK, MOD } from '../ui/kit.jsx'
import { Say, Asker, LineCode, Fichiers, principal } from '../ui/words.jsx'

// Les mots de chaque sorte de projet : le titre de la liste, le bouton, puis ce qu'on a réussi.
const CODE = ['Ce que ton code doit faire', 'Lancer et vérifier', 'Ton code est juste.', 'Tu as écrit ce code toi-même.']
const PAGE = ['Ce que la page doit avoir', 'Vérifier ma page', 'Ta page est juste.', 'Tu as écrit cette page toi-même.']
const FICHIER = ['Ce que le fichier doit avoir', 'Vérifier mon fichier', 'Ton fichier est juste.', 'Tu as écrit ce fichier toi-même.']
const ECRAN = ['Ce que l’écran doit faire', 'Vérifier mon écran', 'Ton écran est juste.', 'Tu as écrit cet écran toi-même.']
const MOTS = { html: PAGE, page: PAGE, react: ECRAN, yaml: FICHIER, json: FICHIER, docker: FICHIER, term: ['Ce qui doit être fait', 'Vérifier mon travail', 'Tout est en place.', 'Tu as tapé ces commandes toi-même.'] }
const COULEUR = { page: 'html', node: 'js', api: 'js', term: 'sh' }
const rejoue = async (start, hist) => { let v = await openTerm(start); for (const c of hist) v = await typeTerm(v, c); return v }

// Une commande à coder sur une page vide. L'aide ne vient que si on la demande : les étapes, puis la solution.
export default function Mini(p) {
  const old = (m) => !m || m.ok || m.code === undefined, [ready, setReady] = useState(() => !old(get().minis[p.id]))
  // Projet fini la dernière fois : on en ouvre un nouveau.
  useLayoutEffect(() => {
    const m = get().minis[p.id]
    if (old(m)) set((x) => ({ minis: { ...x.minis, [p.id]: { n: (m?.n ?? -1) + 1, won: m?.won || 0, code: null, help: 0 } } }))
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
  const lang = job.lang, mots = MOTS[lang] || CODE, teinte = COULEUR[lang] || lang, term = lang === 'term', web = lang === 'html' || lang === 'page'
  const code = term ? '' : m.code ?? job.depart ?? '', [want, setWant] = useState(null), [v, setV] = useState(null), [rate, setRate] = useState(false)
  const vide = term ? !v?.hist.length : !code.trim() || code.trim() === (job.depart || '').trim()
  // Ce qui est attendu vient de la solution, lancée pour de vrai.
  const attendu = async () => { const x = lang === 'html' ? job : await prepare(job); if (alive.current) setWant(x); return x }
  useEffect(() => {
    let on = true
    setWant(null); setV(null); setRate(false)
    ;(lang === 'html' ? Promise.resolve(job) : prepare(job)).then((x) => on && setWant(x)).catch(() => {})
    if (term) rejoue(job.start, m.hist || []).then((x) => on && setV(x)).catch(() => {})
    return () => { on = false }
  }, [m.n])
  const save = (p) => set((x) => ({ minis: { ...x.minis, [id]: { ...x.minis[id], ...p } } }))
  const write = (code) => { save({ code }); setRes(null); setSlip(null); setRate(false) }
  const tape = (x) => { setV(x); setRes(null); save({ hist: x.hist }) }
  const zero = async () => { save({ hist: [] }); setRes(null); setV(await openTerm(job.start)) }
  const fresh = () => { save({ n: m.n + 1, code: null, hist: [], help: 0, ok: false }); noter('mini:' + id); setRes(null); setSlip(null); setSkip(false); setGain(0); body.current?.scrollTo(0, 0) }
  async function check() {
    if (busy || m.ok || vide) return
    setBusy(true); setRate(false)
    const bad = lang === 'html' ? typo(code) : null
    let r = null
    try { r = lang === 'html' ? await checkPage(code, job.goals) : await grade(job, term ? v : code, want || (await attendu())) } catch { if (lang === 'html') r = { tests: job.goals.map(() => false), ok: false } }
    if (!alive.current) return
    setBusy(false); setRes(r); setSlip(bad)
    if (!r) return setRate(true)
    if (!r.ok || bad) return sound('no')
    const got = m.help > 1 ? 5 : big ? 30 : 15
    win((x) => ({ minis: { ...x.minis, [id]: { ...x.minis[id], ok: true, won: (x.minis[id].won || 0) + 1 } } }), got)
    noter(null); sound('win'); setGain(got)
  }
  const chap = found && found.course.chapters.findIndex((c) => c.lessons.includes(found.lesson)), next = found && chapterKey(found.course, chap)
  const chapter = found && hasMini(next) && found.course.chapters[chap].lessons.every((l) => s.done[l.id])
  const buts = (want || job).goals, left = res?.tests.filter((x) => !x).length, err = res?.error, ecart = res?.ecart
  const but = (g, i) => <li key={m.n + '-' + i} className={res ? (res.tests[i] ? 'yes' : 'no') : ''}>{res?.tests[i] ? <Check size={16} /> : <i />}<span><Say text={g.say} /></span></li>
  const bas = slip ? `Commence par la ligne ${slip.line} : ${slip.msg}` : err ? (err.line ? `Ton code s’arrête à la ligne ${err.line}. Commence par là.` : 'Ton code s’arrête avant la fin. Lis le message rouge.') : ecart ? (ecart.veut === undefined ? `Il y a une ligne en trop : « ${ecart.a} ».` : ecart.a === undefined ? `Il manque la ligne ${ecart.n} : « ${ecart.veut} ».` : `Ligne ${ecart.n} affichée : on attend « ${ecart.veut} », et tu as « ${ecart.a} ».`) : `Il reste ${left} point${left > 1 ? 's' : ''} à corriger, marqué${left > 1 ? 's' : ''} en rouge.`
  return <Asker><div className="lesson mini">
    <header className="ltop"><button type="button" className="icon" aria-label="Retour au parcours" onClick={close}><ArrowLeft /></button><strong>{big ? 'Projet du chapitre' : 'Mini-projet'} n° {m.n + 1}</strong></header>
    <div className="lbody split" ref={body}>
      <div className="side"><p className="tag">{place}</p><h1>{job.title}</h1><p><Say text={job.ask} /></p>
        {job.asks && <ol className="asks">{job.asks.map((x, i) => <li key={i}><Say text={x} /></li>)}</ol>}
        {job.table?.map((t) => <div className="tab" key={t.nom}><table><caption>Le tableau {t.nom}, au départ</caption><thead><tr>{Object.keys(t.l[0]).map((k) => <th key={k} scope="col">{k}</th>)}</tr></thead><tbody>{t.l.map((l, i) => <tr key={i}>{Object.values(l).map((x, j) => <td key={j}>{x === null ? 'NULL' : String(x)}</td>)}</tr>)}</tbody></table></div>)}
        {job.fichiers && <Fichiers l={job.fichiers} />}
        {want?.out?.length > 0 && <section className="goals"><h2>Ce qui doit s’afficher</h2><div className="console">{want.out.map((x, i) => <pre key={i}>{x || ' '}</pre>)}</div>{job.melange && <p className="dim">L’ordre des lignes peut changer.</p>}</section>}
        <section className="goals"><h2>{mots[0]}</h2><ul className="tests">{buts.map(but)}</ul></section>
        {!m.ok && <div className="row">{m.help < 2 && <button type="button" className="quiet" onClick={() => save({ help: m.help + 1 })}><Lightbulb size={18} />{m.help ? 'Voir la solution' : 'Je bloque, montre-moi les étapes'}</button>}
          <button type="button" className="quiet" onClick={() => (vide ? fresh() : setSkip(true))}><Shuffle size={18} />Un autre projet</button></div>}
        {m.help > 0 && <section className="plan"><h2>Les étapes</h2><ol>{job.steps.map((x) => <li key={x}><span><Say text={x} /></span></li>)}</ol></section>}
        {m.help > 1 && <section className="goals"><h2>Une solution possible</h2><LineCode code={term ? job.sol.join('\n') : job.sol} lang={teinte} /></section>}
      </div>
      <div className="work">{job.fichiers && <p className="nomf">{principal({ lang: teinte, nomf: job.nomf })}</p>}{term ? <><TermBox v={v} onChange={tape} />{!m.ok && v?.hist.length > 0 && <div className="row"><button type="button" className="quiet" onClick={zero}><RotateCcw size={18} />Recommencer le terminal</button></div>}</>
        : <Editor focus key={m.n} value={code} onChange={write} lang={teinte} rows={10} errLine={slip?.line || err?.line} onRun={check} />}
        {slip && <p className="typo" role="status"><strong>Ligne {slip.line}.</strong> <Say text={slip.msg} /></p>}
        {web && <Preview html={code} tall />}{lang === 'react' && (vide ? <p className="dim">Ton écran s’affichera ici.</p> : <ReactPreview code={code} tv={job.tv} fichiers={job.fichiers} nomf={job.nomf} tall />)}
        {!web && !term && lang !== 'react' && (mots === FICHIER ? err && <Output res={res} /> : <Output res={res} busy={busy} />)}</div>
    </div>
    <div className={`foot ${m.ok ? 'fok' : res ? 'fno' : ''}`}>
      {m.ok ? <><div className="fb" role="status"><Luci mood="win" size={64} /><div><strong>Le client est ravi</strong><p>{m.help > 1 ? mots[2] + ' Essaie le prochain sans la solution.' : mots[3]} {gain > 0 && <><Zap size={16} /> {gain} étincelles</>}</p></div></div>
        {chapter && <Cap tone="course" className="wide" onClick={() => go('mini:' + next)}>Le projet du chapitre</Cap>}
        <Cap tone={chapter ? 'bone' : 'course'} className="wide" onClick={fresh}>Encore un, différent</Cap><Cap className="wide" onClick={close}>Revenir au parcours</Cap></>
        : <>{rate && <p className="typo" role="status">La vérification ne s’est pas chargée. Regarde ta connexion, puis réessaie.</p>}{res && <div className="fb" role="status"><Luci mood="sad" size={64} /><div><strong>Presque</strong><p><Say text={bas} /></p></div></div>}
          <Cap tone="course" className="wide" disabled={busy || vide} onClick={check}><Play size={18} fill="currentColor" />{busy ? 'Vérification…' : mots[1]}{DESK && !busy && <kbd>{MOD} Entrée</kbd>}</Cap></>}
    </div>
    {skip && <Sheet title="Changer de projet ?" onClose={() => setSkip(false)}><p>Ce que tu as écrit ici sera effacé.</p><Cap tone="course" className="wide" onClick={() => setSkip(false)}>Garder mon travail</Cap><Cap className="wide" onClick={fresh}>Prendre un autre projet</Cap></Sheet>}
  </div></Asker>
}
