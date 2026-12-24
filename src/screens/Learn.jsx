import { useState, useRef, useLayoutEffect } from 'react'
import { ChevronDown, Check, Lock, Award, RotateCcw, Play, Pause, Code2, BookOpen } from 'lucide-react'
import Fiche from './Fiche.jsx'
import { useStore, set } from '../store.js'
import { courses, upcoming, byId, lessonsOf, findLesson } from '../content/index.js'
import { hasMini, chapterKey } from '../content/mini.js'
import { fresh } from '../content/drills.js'
import { isOpen as opened } from '../content/migrer.js'
import { Cap, Luci, Stats, Sheet } from '../ui/kit.jsx'

const left = (id, seen) => { const n = fresh(id, seen); return n >= 10 ? `Il reste ${n} exercices que tu n’as jamais vus. Ils passent en premier.` : n > 0 ? `Il te reste ${n} exercice${n > 1 ? 's' : ''} jamais vu${n > 1 ? 's' : ''}. Ensuite, on reprend les plus anciens.` : 'Tu as tout vu sur cette leçon, bravo ! On reprend les plus anciens.' }
const GHOST = [['A', 'Z', 'E'], ['Q', 'S', 'D'], ['W', 'X', 'C']]
export default function Learn({ open }) {
  const s = useStore(), c = byId(s.course), all = lessonsOf(c)
  const [pick, setPick] = useState(false), [seen, setSeen] = useState(null), [ask, setAsk] = useState(null)
  const [paper, setPaper] = useState(null), back = useRef(0)
  useLayoutEffect(() => { if (paper === null && back.current) { top.current.closest('main').scrollTo(0, back.current); back.current = 0 } }, [paper])
  const now = c.chapters.findIndex((x) => x.lessons.some((l) => !s.done[l.id])), here = seen ?? (now < 0 ? c.chapters.length - 1 : now)
  const big = chapterKey(c, here), ch = c.chapters[here], ls = ch.lessons, top = useRef(null)
  const isOpen = (l) => opened(all, l, s), next = ls.find((l) => !s.done[l.id] && isOpen(l))
  const n = ls.filter((l) => s.done[l.id]).length
  const last = Object.entries(s.pauses).sort((a, b) => b[1].when - a[1].when)[0], held = last && findLesson(last[0].replace('drill:', ''))
  const resume = () => { if (held && held.course.id !== c.id) set({ course: held.course.id }); open(last[0]) }
  const lab = last && (last[0] === 'review' ? 'Révision' : held ? (last[0].startsWith('drill:') ? `Entraînement, ${held.lesson.title}` : held.lesson.title) : null)
  const more = (id) => { const p = s.pauses[id]; return p && `étape ${p.at + 1} sur ${p.refs.length}` }
  if (paper !== null) return <Fiche course={c.id} at={paper} go={setPaper} close={() => setPaper(null)} />
  return <>
    <header className="bar">
      <button type="button" className="langbtn" onClick={() => setPick(true)}><b className="chip">{c.short}</b><ChevronDown size={20} /><span className="sr">Changer de langage</span></button>
      <Stats />
    </header>
    <div className="intro" ref={top}>
      <h1>{ch.title}</h1>
      <p>{`Chapitre ${here + 1} sur ${c.chapters.length}, ${ch.level.toLowerCase()}. ${n} leçon${n > 1 ? 's' : ''} sur ${ls.length}.`}</p>
      <Cap tone="dark" className="redo" onClick={() => { back.current = top.current.closest('main').scrollTop; setPaper(here) }}><BookOpen size={18} />Fiche de révision</Cap>
      {lab && <Cap tone="course" className="redo resume" onClick={resume}><Play size={18} fill="currentColor" /><span>Reprendre<small>{lab}, {more(last[0])}</small></span></Cap>}
      {s.weak.length > 0 && <Cap tone="dark" className="redo" onClick={() => open('review')}><RotateCcw size={18} />Revoir mes erreurs ({Math.min(10, s.weak.length)})</Cap>}
    </div>
    <div className="board">
      {ls.map((l, i) => {
        const done = !!s.done[l.id], cur = !done && isOpen(l), lock = !done && !cur, k = i % 3
        return <div className={`krow r${k}`} key={l.id}>
          <i className="ghost" aria-hidden="true">{GHOST[k][0]}</i>
          <div className="spot">
            {l === next && <span className="perch"><Luci size={72} /></span>}
            <Cap tone={done ? 'lit' : cur ? 'bone' : 'dark'} className={`big ${l === next ? 'now' : ''}`} disabled={lock} onClick={() => (done ? setAsk(l) : open(l.id))}
              aria-label={`${l.title}, ${done ? 'terminée' : cur ? 'à faire' : 'verrouillée'}`}>
              <span className="legend">{l.key}</span>
              <span className="sub">{s.pauses[l.id] ? <Pause size={14} fill="currentColor" /> : done ? <Check size={16} /> : lock ? <Lock size={14} /> : null}{l.title}</span>
            </Cap>
          </div>
          <i className="ghost" aria-hidden="true">{GHOST[k][1]}</i><i className="ghost" aria-hidden="true">{GHOST[k][2]}</i>{[...['RTYUIO', 'FGHJKL', 'VBN,;:'][k]].map((x) => <i key={x} className="ghost" aria-hidden="true">{x}</i>)}
        </div>
      })}
      <div className="krow r3"><i className="ghost" aria-hidden="true">Ctrl</i>{hasMini(big) ? <Cap tone={n < ls.length ? 'dark' : s.minis[big]?.won ? 'lit' : 'bone'} className="bar-key" disabled={n < ls.length} onClick={() => open('mini:' + big)} aria-label={`Projet du chapitre${n < ls.length ? ', à ouvrir en finissant les leçons' : ''}`}>{n < ls.length ? <Lock size={16} /> : <Code2 size={20} />}Projet du chapitre</Cap> : <i className="space" aria-hidden="true" />}<i className="ghost" aria-hidden="true">Fn</i></div>
    </div>
    <section className="rest">
      <h2>De débutant à expert</h2>
      <ol>{c.chapters.map((x, i) => {
        const d = x.lessons.filter((l) => s.done[l.id]).length, lock = !isOpen(x.lessons[0]) && !d
        return <li key={x.title}><button type="button" disabled={lock} aria-current={i === here} onClick={() => { setSeen(i); top.current?.closest('main').scrollTo(0, 0) }}>
          <span><strong>{x.title}</strong><small>{x.level}</small></span>{lock ? <Lock size={18} /> : d === x.lessons.length ? <Check size={20} /> : <em>{d}/{x.lessons.length}</em>}</button></li>
      })}<li className="dip"><Award size={20} />{s.diplomas[c.id] ? `Diplôme ${c.name} obtenu` : `Diplôme ${c.name}`}</li></ol>
    </section>
    {ask && <Sheet title={ask.title} onClose={() => setAsk(null)}><p>{ask.key === 'projet' ? 'Tu peux refaire le projet autant de fois que tu veux.' : `${s.series[ask.id] ? `Tu as déjà fait ${s.series[ask.id]} série${s.series[ask.id] > 1 ? 's' : ''} d’entraînement sur cette leçon. ` : ''}${left(ask.id, s.seen)}`}</p>
      <Cap tone="course" className="wide" onClick={() => open(ask.key === 'projet' ? ask.id : 'drill:' + ask.id)}>{ask.key === 'projet' ? (s.pauses[ask.id] ? `Reprendre, ${more(ask.id)}` : 'Refaire le projet') : s.pauses['drill:' + ask.id] ? `Reprendre l’entraînement, ${more('drill:' + ask.id)}` : 'S’entraîner, 10 exercices'}</Cap>{ask.key !== 'projet' && <Cap className="wide" onClick={() => open(ask.id)}>{s.pauses[ask.id] ? `Reprendre la leçon, ${more(ask.id)}` : 'Refaire la leçon'}</Cap>}{hasMini(ask.id) && <Cap className="wide" onClick={() => open('mini:' + ask.id)}>{s.minis[ask.id]?.code ? 'Reprendre mon mini-projet' : 'Un mini-projet à coder'}</Cap>}</Sheet>}
    {pick && <Sheet title="Que veux-tu apprendre ?" onClose={() => setPick(false)}>
      {[['Les langages', courses.filter((x) => !x.cap)], ['Cap sur Lumio, à suivre dans l’ordre', courses.filter((x) => x.cap)]].map(([t, l]) => <section key={t} className="group"><h3>{t}</h3><ul className="picks">{l.map((x) => {
        const d = lessonsOf(x).filter((l) => s.done[l.id]).length
        return <li key={x.id} style={{ '--c': x.color }}><button type="button" aria-current={x.id === c.id} onClick={() => { set({ course: x.id }); setSeen(null); setPick(false) }}><b className="chip">{x.short}</b><span><strong>{x.name}</strong><small>{x.use}</small></span><em>{d}/{lessonsOf(x).length}</em></button></li>
      })}</ul></section>)}
      <h3>Prévus ensuite</h3>
      <ul className="soon">{upcoming.map(([a, b]) => <li key={a}><strong>{a}</strong><span>{b}</span></li>)}</ul>
    </Sheet>}
  </>
}
