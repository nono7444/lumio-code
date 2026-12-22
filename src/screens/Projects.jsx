import { useState } from 'react'
import { ArrowLeft, Check, Lock, Maximize2 } from 'lucide-react'
import { useStore, set, win, sound } from '../store.js'
import project from '../content/project.js'
import { courses } from '../content/index.js'
import { Cap, Editor, Preview, Rich, Code, Luci, Sheet } from '../ui/kit.jsx'
import { checkHTML } from '../run/html.js'

const solved = project.steps.reduce((f, s) => ({ ...f, [s.file]: s.into ? f[s.file].replace(s.into[0], s.into[1]) : f[s.file] + s.add }), project.start)
const Steps = ({ step, res }) => <ul className="tests">{step.tests.map((t, i) => <li key={i} className={res ? (res.tests[i] ? 'yes' : 'no') : ''}>{res?.tests[i] ? <Check size={16} /> : <i />}{t.say}</li>)}</ul>
export function Project({ close }) {
  const s = useStore(), p = s.project, files = p.files || project.start, step = project.steps[Math.min(p.step, project.steps.length - 1)]
  const [file, setFile] = useState(step.file), [res, setRes] = useState(null), [full, setFull] = useState(false), [ex, setEx] = useState(false)
  const over = p.step >= project.steps.length
  const save = (files) => { set((x) => ({ project: { ...x.project, files } })); setRes(null) }
  const snippet = step.into ? step.into[1].split('\n')[0] : step.add
  const write = () => { const cur = files[step.file]; save({ ...files, [step.file]: step.into ? (cur.includes(step.into[0]) ? cur.replace(step.into[0], step.into[1]) : cur + '\n' + snippet) : cur + (cur && !cur.endsWith('\n') ? '\n' : '') + step.add }); setFile(step.file) }
  const check = () => {
    const r = checkHTML(files, step.tests); setRes(r)
    if (!r.ok) return sound('no')
    const last = p.step + 1 === project.steps.length
    sound(last ? 'win' : 'ok')
    const patch = (x) => ({ project: { ...x.project, step: x.project.step + 1, finished: last || x.project.finished } })
    if (last && !p.finished) win(patch, 60); else set(patch)
    if (!last) { setFile(project.steps[p.step + 1].file); setEx(false); setRes(null); document.querySelector('.proj')?.scrollTo(0, 0) }
  }
  return <div className="lesson" style={{ '--c': '#ff8a5c' }}>
    <header className="ltop"><button type="button" className="icon" aria-label="Retour aux projets" onClick={close}><ArrowLeft /></button><div className="prog" role="progressbar" aria-label="Étapes" aria-valuemin={0} aria-valuemax={6} aria-valuenow={p.step}>{project.steps.map((_, i) => <i key={i} className={i < p.step ? 'on' : i === p.step ? 'cur' : ''} />)}</div><button type="button" className="icon" aria-label="Voir en grand" onClick={() => setFull(true)}><Maximize2 size={20} /></button></header>
    <div className={`lbody proj ${over ? '' : 'split'}`}>
      <div className="side">      {over ? <div className="center"><Luci mood="win" size={110} /><h1>Fiche film terminée</h1><p>Continue à la modifier : change le film, les couleurs, le texte du bouton. Tout reste enregistré.</p></div> : <><h1>{step.title}</h1><div className="rich"><Rich text={step.text} /></div>
        <button type="button" className="quiet" aria-expanded={ex} onClick={() => setEx(!ex)}>{ex ? 'Masquer l’exemple' : 'Voir un exemple'}</button>
        {ex && <><Code code={snippet} lang={step.file} /><button type="button" className="quiet" onClick={write}>L’écrire à ma place</button></>}</>}
      {!over && <Steps step={step} res={res} />}</div><div className="work">
      <div className="seg" role="group" aria-label="Fichier">{[['html', 'index.html'], ['css', 'style.css'], ['js', 'script.js']].map(([k, n]) => <button type="button" key={k} aria-pressed={file === k} onClick={() => setFile(k)}>{n}</button>)}</div>
      <Editor key={file} value={files[file]} onChange={(v) => save({ ...files, [file]: v })} lang={file} rows={7} onRun={check} label={`Fichier ${file}`} />
      <Preview {...files} tall /></div>
    </div>
    <div className="foot">{over ? <Cap tone="course" className="wide" onClick={close}>Revenir aux projets</Cap> : <Cap tone="course" className="wide" onClick={check}>Vérifier l’étape {p.step + 1}</Cap>}</div>
    {full && <div className="fullv"><Preview {...files} tall /><Cap className="closev" onClick={() => setFull(false)}>Fermer l’aperçu</Cap></div>}
  </div>
}
export default function Projects({ open }) {
  const { project: p, done } = useStore(), [again, setAgain] = useState(false)
  return <div className="page"><h1>Projets</h1>
    <article className="feat"><div className="shot"><iframe title="Résultat du projet Fiche film" tabIndex={-1} sandbox="" srcDoc={`<!DOCTYPE html><meta name="viewport" content="width=device-width"><style>${solved.css} html{overflow:hidden} button{pointer-events:none}</style>${solved.html}`} /></div>
      <div className="txt"><h2>{project.title}</h2><p>{project.pitch}</p><p className="dim">{project.langs.join(', ')}. {project.steps.length} étapes.</p>
      <Cap tone="course" className="wide" onClick={open}>{p.finished ? 'Rouvrir le projet' : p.step ? `Reprendre à l’étape ${p.step + 1}` : 'Commencer le projet'}</Cap>
      {(p.step > 0 || p.files) && <button type="button" className="quiet wide" onClick={() => setAgain(true)}>Repartir de zéro</button>}</div></article>
    <h2>Les projets finaux</h2>
    <p className="dim">Chaque cursus se termine par un projet. Il s’ouvre depuis le parcours, une fois les autres chapitres finis.</p>
    <ul className="soon">{courses.map((c) => <li key={c.id}><strong>{done[c.chapters.at(-1).lessons[0].id] ? <Check size={16} /> : <Lock size={15} />}{c.chapters.at(-1).title}</strong><span>{c.name}</span></li>)}</ul>
    {again && <Sheet title="Repartir de zéro ?" onClose={() => setAgain(false)}><p>Le code de ta Fiche film sera effacé.</p><Cap className="wide" onClick={() => { set((x) => ({ project: { step: 0, files: null, finished: x.project.finished } })); setAgain(false) }}>Effacer et recommencer</Cap></Sheet>}
  </div>
}
