import { useMemo, useState, useContext, useLayoutEffect, useRef } from 'react'
import { ArrowLeft, BookOpen, Eye } from 'lucide-react'
import { useStore } from '../store.js'
import { fiche } from '../content/fiche.js'
import { Cap, Preview, ReactPreview, paint, DESK } from '../ui/kit.jsx'
import { Ask, Asker, LineCode, Say } from '../ui/words.jsx'

function Words({ list }) {
  const ask = useContext(Ask)
  return <ul className="fwords">{list.map((w) => <li key={w.dom + w.k}><button type="button" onClick={() => ask([w])}><code>{w.k}</code><span>{w.d}</span></button></li>)}</ul>
}
// L'aperçu React met du temps à se préparer : on ne le lance que si on le demande.
function Live({ s }) {
  const [on, setOn] = useState(false)
  return on ? <ReactPreview code={s.code} tv={s.tv} fichiers={s.fichiers} nomf={s.nomf} /> : <button type="button" className="quiet" onClick={() => setOn(true)}><Eye size={18} />Voir à l’écran</button>
}
const Idea = ({ s }) => <article className="idea">
  <h3>{s.title}</h3>
  <p><Say text={s.simple} /></p>
  {s.parts && <ul className="parts">{s.parts.map(([a, b], i) => <li key={i}><code>{a}</code>{b}</li>)}</ul>}
  {s.code && <div className="pair"><LineCode code={s.code} lang={s.lang} />
    {s.view ? (s.lang === 'react' ? <Live s={s} /> : <Preview html={s.code} />) : s.out && <div className="console">{s.out.split('\n').map((l, i) => <pre key={i}>{l}</pre>)}</div>}</div>}
</article>

export default function Fiche({ course, at, close, go }) {
  const s = useStore(), f = useMemo(() => fiche(course, at), [course, at]), top = useRef(null)
  useLayoutEffect(() => { top.current?.closest('main').scrollTo(0, 0) }, [course, at])
  return <Asker><div className="page fiche" ref={top}>
    <header><button type="button" className="quiet" onClick={close}><ArrowLeft size={20} />Retour au parcours</button>
      <p className="tag">Fiche de révision</p><h1>{f.chapter.title}</h1>
      <p className="dim">{f.lessons.length ? 'L’essentiel du chapitre, à relire quand tu veux.' : 'Tout ce que tu vas réutiliser dans ce projet.'} {DESK ? 'Clique sur' : 'Touche'} un mot ou une ligne de code pour en savoir plus.</p></header>
    {f.lessons.map((l) => <section key={l.id}>
      <h2>{l.title}{!s.done[l.id] && <small>Leçon pas encore faite</small>}</h2>
      {l.ideas.map((x) => <Idea key={x.title} s={x} />)}
      {l.words.length > 0 && <><h3>Les mots à retenir</h3><Words list={l.words} /></>}
    </section>)}
    {f.tools.map((g) => <section key={g.key}>
      <h2>{g.title}</h2><Words list={g.words} />
      {g.at != null && <button type="button" className="quiet" onClick={() => go(g.at)}><BookOpen size={18} />Voir la fiche de ce chapitre</button>}
    </section>)}
    {f.traps.length > 0 && <section><h2>Les pièges</h2>
      <ul className="traps">{f.traps.map((t, i) => <li key={i}><p>À ne pas écrire</p><code dangerouslySetInnerHTML={{ __html: paint(t.code, t.lang) }} /><span><Say text={t.why} /></span></li>)}</ul></section>}
    <Cap tone="course" className="wide" onClick={close}>Revenir au parcours</Cap>
  </div></Asker>
}
