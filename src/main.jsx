import { useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { Keyboard, SquareTerminal, LayoutTemplate, Award, Monitor } from 'lucide-react'
import '@fontsource-variable/gabarito/wght.css'
import '@fontsource/jetbrains-mono/latin-400.css'
import '@fontsource/jetbrains-mono/latin-ext-400.css'
import './styles.css'
import { useStore, refill, hydrate, get, set } from './store.js'
import { migrate, VERSION } from './content/migrer.js'
import { byId, courses, lessonsOf } from './content/index.js'
import { Luci } from './ui/kit.jsx'
import { startDesk, useDesk, install } from './desk.js'
import Learn from './screens/Learn.jsx'
import Lesson from './screens/Lesson.jsx'
import Mini from './screens/Mini.jsx'
import Studio from './screens/Studio.jsx'
import Projects, { Project } from './screens/Projects.jsx'
import Profile from './screens/Profile.jsx'

const TABS = [['learn', 'Apprendre', Keyboard], ['studio', 'Atelier', SquareTerminal], ['projects', 'Projets', LayoutTemplate], ['profile', 'Profil', Award]]
function App() {
  const s = useStore(), desk = useDesk(), [tab, setTab] = useState('learn'), [open, setOpen] = useState(null)
  useEffect(() => { refill(); const t = setInterval(refill, 30e3); return () => clearInterval(t) }, [])
  const color = byId(s.course).color
  return <div className="app" style={{ '--c': color }}>
    {open === 'project' ? <Project close={() => setOpen(null)} /> : open?.startsWith('mini:') ? <Mini key={open} id={open.slice(5)} close={() => setOpen(null)} go={setOpen} /> : open ? <Lesson key={open} id={open} close={() => setOpen(null)} again={(l, same) => { setOpen(null); setTimeout(() => setOpen(same ? l : 'drill:' + l)) }} /> : <>
      <main key={tab} className={tab}>{tab === 'learn' ? <Learn open={setOpen} /> : tab === 'studio' ? <Studio /> : tab === 'projects' ? <Projects open={() => setOpen('project')} /> : <Profile />}</main>
      <nav aria-label="Sections"><strong className="brand"><Luci size={40} />Lumio Code</strong>{TABS.map(([k, n, I]) => <button type="button" key={k} aria-current={tab === k ? 'page' : undefined} onClick={() => setTab(k)}><I size={23} />{n}</button>)}{(desk === 'available' || desk === 'installed') && <button type="button" className="inst" onClick={install}><Monitor size={23} />{desk === 'installed' ? 'Ouvrir l’appli' : 'Installer l’appli'}</button>}</nav></>}
  </div>
}
const boot = () => createRoot(document.getElementById('root')).render(<App />)
hydrate().catch(() => {}).then(() => { if (get().v !== VERSION) set(migrate) }).then(boot)
if (import.meta.env.MODE !== 'ios') startDesk()
