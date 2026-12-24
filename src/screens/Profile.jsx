import { useState, useRef } from 'react'
import { migrate } from '../content/migrer.js'
import { useStore, set, reset, streakNow, exportCode, importCode } from '../store.js'
import { courses, lessonsOf, findLesson } from '../content/index.js'
import { findStep } from '../content/drills.js'
import { Cap, Luci, Sheet } from '../ui/kit.jsx'
import { Lexique, BookText } from '../ui/words.jsx'

export function Diploma({ c, name, date }) {
  return <svg className="diploma" viewBox="0 0 640 450" role="img" aria-label={`Diplôme ${c.name}, ${name}`}>
    <rect width="640" height="450" rx="14" fill="#f3efe4" />
    <path d="M0 14A14 14 0 0 1 14 0H190V450H14A14 14 0 0 1 0 436Z" fill={c.color} />
    <g transform="translate(35 60)"><rect y="9" width="120" height="112" rx="16" fill="#1b1c1f" opacity=".45" /><rect width="120" height="110" rx="16" fill="#1b1c1f" /><rect x="10" y="7" width="100" height="86" rx="11" fill="#33353b" /><text x="60" y="62" textAnchor="middle" fontFamily="Gabarito Variable, sans-serif" fontWeight="800" fontSize={c.short.length > 4 ? 28 : 34} fill={c.color}>{c.short}</text></g>
    <g fontFamily="Gabarito Variable, sans-serif" fill="#1b1c1f">
      <text x="95" y="400" textAnchor="middle" fontSize="26" fontWeight="700">Lumio Code</text>
      <text x="230" y="92" fontSize="29">Diplôme de fin de cursus</text>
      <text x="230" y="146" fontSize={c.name.length > 11 ? 48 : 54} fontWeight="800">{c.name}</text>
      <text x="230" y="222" fontSize="26">décerné à</text>
      <text x="230" y="268" fontSize="42" fontWeight="700">{(name || 'Ton prénom').slice(0, 18)}</text>
      <path d="M230 290H600" stroke="#1b1c1f" strokeWidth="2" />
      <text x="230" y="328" fontSize="25">{c.chapters.length - 1} chapitres et projet final</text>
      <text x="230" y="400" fontSize="25">{date || 'Date de réussite'}</text>
    </g>
  </svg>
}
const known = (k) => !!(findLesson(k) || findStep(k))
function Transfer({ onClose }) {
  const [code] = useState(exportCode), [txt, setTxt] = useState(''), [msg, setMsg] = useState(''), [cp, setCp] = useState(false), box = useRef(null)
  const copy = async () => { try { await navigator.clipboard.writeText(code) } catch { box.current.select(); if (!document.execCommand('copy')) return } setCp(true) }
  const add = () => { const n = importCode(txt, known, migrate); setMsg(n == null ? 'Ce code n’est pas complet. Recopie-le en entier sur l’autre appareil.' : n ? `Progression ajoutée : ${n} leçon${n > 1 ? 's' : ''} de plus ici.` : 'Progression ajoutée. Tu avais déjà toutes ces leçons ici.') }
  return <Sheet title="Changer d’appareil" onClose={onClose}>
    <p>Ton iPhone et ton Mac gardent chacun leur progression. Copie ce code ici, puis colle-le sur l’autre appareil, au même endroit.</p>
    <textarea className="tcode" ref={box} readOnly rows={3} aria-label="Code de ma progression" value={code} onFocus={(e) => e.target.select()} /><Cap tone="course" className="wide" onClick={copy}>{cp ? 'Code copié' : 'Copier mon code'}</Cap>
    <h3>Coller le code de l’autre appareil</h3>
    <textarea className="tcode" rows={3} aria-label="Code de l’autre appareil" value={txt} onChange={(e) => { setTxt(e.target.value); setMsg('') }} autoCapitalize="off" autoCorrect="off" spellCheck="false" /><Cap className="wide" disabled={!txt.trim()} onClick={add}>Ajouter cette progression</Cap>
    {msg && <p role="status">{msg}</p>}<p className="dim">Rien n’est effacé : le meilleur des deux est gardé.</p></Sheet>
}
export default function Profile() {
  const s = useStore(), [dip, setDip] = useState(null), [wipe, setWipe] = useState(false), [src, setSrc] = useState(false), [lex, setLex] = useState(false), [move, setMove] = useState(false)
  const done = Object.keys(s.done).length
  return <div className="page">
    <div className="me"><Luci size={92} /><div><label htmlFor="name">Prénom sur tes diplômes</label><input id="name" maxLength={18} value={s.name} onChange={(e) => set({ name: e.target.value })} /></div></div>
    <dl className="nums"><div><dt>Jours de suite</dt><dd>{streakNow(s)}</dd></div><div><dt>Étincelles</dt><dd>{s.sparks}</dd></div><div><dt>Leçons</dt><dd>{done}</dd></div></dl>
    <Cap tone="dark" className="wide" onClick={() => setLex(true)}><BookText size={19} />Ouvrir le lexique</Cap>
    <h2>Diplômes</h2>
    <ul className="dips">{courses.map((c) => {
      const n = lessonsOf(c).filter((l) => s.done[l.id]).length, pct = Math.round(n / lessonsOf(c).length * 100)
      return <li key={c.id} style={{ '--c': c.color }}><button type="button" onClick={() => setDip(c)}><b className="chip">{c.short}</b><span><strong>{c.name}</strong><i className="meter"><i style={{ width: pct + '%' }} /></i></span><em>{pct} %</em></button></li>
    })}</ul>
    <h2>Réglages</h2>
    <div className="sets"><label>Sons<input type="checkbox" role="switch" checked={s.sound} onChange={(e) => set({ sound: e.target.checked })} /></label><button type="button" onClick={() => setMove(true)}>Changer d’appareil</button><button type="button" onClick={() => setSrc(true)}>Sources et licences</button><button type="button" onClick={() => setWipe(true)}>Effacer ma progression</button></div>
    {dip && <Sheet title={`Diplôme ${dip.name}`} onClose={() => setDip(null)}><Diploma c={dip} name={s.name} date={s.diplomas[dip.id]} /><p className="dim">{s.diplomas[dip.id] ? 'Obtenu.' : 'Aperçu. Il sera à toi une fois tous les chapitres du cursus réussis.'} C’est une attestation personnelle, sans valeur officielle.</p></Sheet>}
    {move && <Transfer onClose={() => setMove(false)} />}
    {lex && <Lexique onClose={() => setLex(false)} />}
    {src && <Sheet title="Sources et licences" onClose={() => setSrc(false)}><ul className="soon"><li><strong>MicroPython</strong><span>Python dans l’appli, licence MIT</span></li><li><strong>TypeScript</strong><span>Compilateur de Microsoft, licence Apache 2.0</span></li><li><strong>React et Vite</strong><span>Interface et compilation, licence MIT</span></li><li><strong>React Native Web</strong><span>Aperçu des applis mobiles et TV, licence MIT</span></li><li><strong>sql.js</strong><span>SQLite dans l’appli, licence MIT</span></li><li><strong>js-yaml</strong><span>Lecture du YAML, licence MIT</span></li><li><strong>Lucide</strong><span>Icônes, licence ISC</span></li><li><strong>Gabarito et JetBrains Mono</strong><span>Polices, licence OFL</span></li></ul><p className="dim">Les leçons, les exercices et Luci ont été créés pour Lumio Code.</p></Sheet>}
    {wipe && <Sheet title="Effacer ta progression ?" onClose={() => setWipe(false)}><p>Leçons, étincelles, projet et fichiers du terminal seront supprimés de cet appareil.</p><Cap className="wide" onClick={() => { reset(); setWipe(false) }}>Tout effacer</Cap></Sheet>}
  </div>
}
