import { useState, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { Keyboard, SquareTerminal, LayoutTemplate, Award, Monitor } from 'lucide-react'
import '@fontsource-variable/gabarito/wght.css'
import '@fontsource/jetbrains-mono/latin-400.css'
import '@fontsource/jetbrains-mono/latin-ext-400.css'
import './styles.css'
import { useStore, refill, hydrate, get, set, place } from './store.js'
import { startSync, onArrive, linked } from './sync.js'
import { hasMini } from './content/mini.js'
import { migrate, VERSION } from './content/migrer.js'
import { byId, courses, lessonsOf, findLesson } from './content/index.js'
import { Luci } from './ui/kit.jsx'
import { startDesk, useDesk, install } from './desk.js'
import Learn from './screens/Learn.jsx'
import Lesson from './screens/Lesson.jsx'
import Mini from './screens/Mini.jsx'
import Studio from './screens/Studio.jsx'
import Projects, { Project } from './screens/Projects.jsx'
import Profile from './screens/Profile.jsx'

const TABS = [['learn', 'Apprendre', Keyboard], ['studio', 'Atelier', SquareTerminal], ['projects', 'Projets', LayoutTemplate], ['profile', 'Profil', Award]]
// L'écran gardé dans la progression, s'il existe toujours dans cette version.
const spot = (s) => {
  const id = s.here?.id
  if (!id) return null
  const ok = id === 'project' || (id === 'review' ? s.pauses.review || s.weak.length : id.startsWith('mini:') ? hasMini(id.slice(5)) : findLesson(id.replace('drill:', '')))
  return ok ? id : null
}
const tabOf = (s) => (TABS.some(([k]) => k === s.here?.tab) ? s.here.tab : 'learn')
function App() {
  const s = useStore(), desk = useDesk(), [tab, putTab] = useState(() => (linked() ? tabOf(s) : 'learn')), [open, putOpen] = useState(() => (linked() ? spot(s) : null)), [turn, setTurn] = useState(0), [note, setNote] = useState('')
  const now = useRef(null); now.current = open
  const setOpen = (id) => { putOpen(id); place(id, tab) }, setTab = (k) => { putTab(k); place(null, k) }
  // Un autre appareil est allé plus loin : on se remet au même endroit que lui.
  useEffect(() => {
    onArrive(({ before, next, first, device }) => {
      if (first) return
      const moved = next.here && next.here.when !== before.here?.when, id = moved ? spot(next) : now.current
      const kept = (x) => (id?.startsWith('mini:') ? JSON.stringify(x.minis[id.slice(5)]) : x.pauses[id]?.when)
      if (id === now.current && (!id || kept(before) === kept(next))) { if (moved && !id) putTab(tabOf(next)); return }
      if (moved) { putOpen(id); putTab(tabOf(next)) }
      setTurn((n) => n + 1)
      if (id) setNote(`Tu reprends où tu en étais sur ton ${device || 'autre appareil'}.`)
    })
    return () => onArrive(() => {})
  }, [])
  useEffect(() => { if (note) { const t = setTimeout(() => setNote(''), 4500); return () => clearTimeout(t) } }, [note])
  useEffect(() => { refill(); const t = setInterval(refill, 30e3); return () => clearInterval(t) }, [])
  const color = byId(s.course).color
  return <div className="app" style={{ '--c': color }}>
    {open === 'project' ? <Project key={turn} close={() => setOpen(null)} /> : open?.startsWith('mini:') ? <Mini key={open + turn} id={open.slice(5)} close={() => setOpen(null)} go={setOpen} /> : open ? <Lesson key={open + turn} id={open} close={() => setOpen(null)} again={(l, same) => { setOpen(null); setTimeout(() => setOpen(same ? l : 'drill:' + l)) }} /> : <>
      <main key={tab} className={tab}>{tab === 'learn' ? <Learn open={setOpen} /> : tab === 'studio' ? <Studio /> : tab === 'projects' ? <Projects open={() => setOpen('project')} /> : <Profile />}</main>
      <nav aria-label="Sections"><strong className="brand"><Luci size={40} />Lumio Code</strong>{TABS.map(([k, n, I]) => <button type="button" key={k} aria-current={tab === k ? 'page' : undefined} onClick={() => setTab(k)}><I size={23} />{n}</button>)}{(desk === 'available' || desk === 'installed') && <button type="button" className="inst" onClick={install}><Monitor size={23} />{desk === 'installed' ? 'Ouvrir l’appli' : 'Installer l’appli'}</button>}</nav></>}
    {note && <p className="note" role="status">{note}</p>}
  </div>
}
const boot = () => createRoot(document.getElementById('root')).render(<App />)
hydrate().catch(() => {}).then(() => { if (get().v !== VERSION) set(migrate) }).then(() => startSync().catch(() => {})).then(boot)
if (import.meta.env.MODE !== 'ios') startDesk()
