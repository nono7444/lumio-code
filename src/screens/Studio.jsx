import { useState, useRef, useEffect } from 'react'
import { Play, Package } from 'lucide-react'
import { useStore, set, get } from '../store.js'
import { Cap, Editor, Output, Preview, ReactPreview } from '../ui/kit.jsx'
import { run } from '../run/index.js'
import { exec, HOME } from '../run/shell.js'
import { courses } from '../content/index.js'

const DEMO = {
  html: '<style>\n  .carte {\n    background: #24423c;\n    color: white;\n    padding: 24px;\n    border-radius: 20px;\n  }\n</style>\n<div class="carte">\n  <h1>Ce soir</h1>\n  <p>Akira, 2 h 04</p>\n</div>',
  js: 'const films = ["Dune", "Akira", "Heat"]\n\nfor (const film of films) {\n  console.log(`À voir : ${film}`)\n}',
  ts: 'type Film = { titre: string; duree: number }\n\nconst f: Film = { titre: "Dune", duree: 155 }\nconsole.log(`${f.titre}, ${f.duree} min`)',
  sql: 'SELECT u.nom, d.titre, d.etat\nFROM demandes d\nJOIN utilisateurs u ON u.id = d.utilisateur_id;',
  react: "import { useState } from 'react'\nimport { View, Text, Pressable } from 'react-native'\n\nexport default function App() {\n  const [vu, setVu] = useState(false)\n  return (\n    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 16 }}>\n      <Text style={{ fontSize: 34, fontWeight: '800' }}>Sintel</Text>\n      <Pressable onPress={() => setVu(!vu)} style={{ backgroundColor: '#24423c', padding: 18, borderRadius: 14 }}>\n        <Text style={{ color: 'white' }}>{vu ? 'Vu' : 'À voir'}</Text>\n      </Pressable>\n    </View>\n  )\n}",
  py: 'disques = {"films": 1200, "series": 830}\n\nfor nom, taille in disques.items():\n    print(f"{nom} : {taille} Go")',
}
const TABS = [['html', 'HTML', 'html'], ['js', 'JS', 'js'], ['ts', 'TS', 'ts'], ['py', 'PY', 'py'], ['sql', 'SQL', 'data'], ['react', 'React', 'react']]
function CodeTab() {
  const s = useStore(), [lang, setLang] = useState(s.studio.lang || 'js'), [res, setRes] = useState(null), [busy, setBusy] = useState(false), [pkg, setPkg] = useState(null)
  const code = s.studio[lang] ?? DEMO[lang], save = (v) => set((x) => ({ studio: { ...x.studio, [lang]: v } })), job = useRef(0)
  const go = async () => { const j = ++job.current; setBusy(true); const r = await run(lang, code); if (j === job.current) { setBusy(false); setRes(r) } }
  const swap = (l) => { job.current++; setBusy(false); setRes(null); setPkg(null); setLang(l); set((x) => ({ studio: { ...x.studio, lang: l } })) }
  const add = (e) => { e.preventDefault(); const n = pkg.trim(); if (!/^(@[\w.-]+\/)?[\w.-]+$/.test(n)) return; const v = n.split('/').pop().replace(/[^a-zA-Z0-9]+(.)?/g, (_, c) => (c ? c.toUpperCase() : '')).replace(/^\d+/, '') || 'paquet'; save(`import ${v} from '${n}'\n${code}`); setPkg(null) }
  return <div className="duo" style={{ '--c': courses.find((c) => c.id === TABS.find((t) => t[0] === lang)[2]).color }}>
    <div className="seg" role="group" aria-label="Langage">{TABS.map(([k, n]) => <button type="button" key={k} aria-pressed={lang === k} onClick={() => swap(k)}>{n}</button>)}</div>
    <Editor key={lang} value={code} onChange={save} lang={lang} rows={9} onRun={go} errLine={res?.error?.line} />
    <div className="res">{lang === 'react' ? <ReactPreview code={code} tall /> : lang === 'html' ? <Preview html={code} tall /> : <>
      {lang === 'sql' && <p className="dim">Tables d’essai : films, utilisateurs, demandes.</p>}
      <div className="runrow"><Cap tone="course" className="grow" disabled={busy} onClick={go}><Play size={18} fill="currentColor" />Lancer</Cap>{(lang === 'js' || lang === 'ts') && <Cap tone="dark" onClick={() => setPkg(pkg == null ? '' : null)}><Package size={18} />npm</Cap>}</div>
      {pkg != null && <form className="pkg" onSubmit={add}><label htmlFor="pkg">Nom du paquet npm</label><div><input id="pkg" value={pkg} onChange={(e) => setPkg(e.target.value)} placeholder="dayjs" autoCapitalize="off" autoCorrect="off" spellCheck="false" /><Cap type="submit">Ajouter</Cap></div></form>}
      <Output res={res} busy={busy} /></>}</div>
  </div>
}
let log = [{ kind: 'dim', text: 'Terminal Lumio. Tape  help  pour voir les commandes.' }]
function Term() {
  const s = useStore(), [lines, setLines] = useState(log), [cmd, setCmd] = useState(''), [busy, setBusy] = useState(false), hist = useRef([]), h = useRef(0), end = useRef(null), inp = useRef(null)
  useEffect(() => { log = lines.slice(-300); const b = end.current?.parentElement; if (b) b.scrollTop = b.scrollHeight }, [lines, busy])
  const ps = (c) => c.replace(HOME, '~') + ' $'
  const go = async (c) => {
    if (busy) return
    if (c.trim()) hist.current.push(c); h.current = hist.current.length; setCmd(''); setBusy(true)
    const st = get(), r = await exec(c, { fs: st.fs, cwd: st.cwd }).catch((e) => ({ out: [{ kind: 'err', text: String(e.message || e) }], fs: st.fs, cwd: st.cwd }))
    set({ fs: r.fs, cwd: r.cwd }); setBusy(false)
    setLines((l) => (r.clear ? [] : [...l, { kind: 'cmd', text: `${ps(st.cwd)} ${c}` }, ...r.out]))
  }
  const key = (e) => { const d = { ArrowUp: -1, ArrowDown: 1 }[e.key]; if (d) { e.preventDefault(); h.current = Math.max(0, Math.min(hist.current.length, h.current + d)); setCmd(hist.current[h.current] || '') } }
  return <div className="term">
    <div className="tlog" role="log" aria-label="Terminal" onClick={() => !getSelection().toString() && inp.current.focus()}>{lines.map((l, i) => <pre key={i} className={l.kind}>{l.text || ' '}</pre>)}{busy && <pre className="dim">…</pre>}
      <form ref={end} onSubmit={(e) => { e.preventDefault(); go(cmd) }}><label htmlFor="cmd">{ps(s.cwd)}</label><input ref={inp} id="cmd" value={cmd} onKeyDown={key} onChange={(e) => setCmd(e.target.value.replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/—/g, '--'))} autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck="false" enterKeyHint="go" /></form></div>
    <div className="tchips">{['help', 'ls', 'cat bonjour.js', 'node bonjour.js', 'python films.py', 'tsc types.ts', 'clear'].map((c) => <button type="button" key={c} onClick={() => go(c)}>{c}</button>)}</div>
  </div>
}
export default function Studio() {
  const [tab, setTab] = useState('code')
  return <div className="page large"><h1>Atelier</h1><div className="tabs" role="group" aria-label="Vue"><button type="button" aria-pressed={tab === 'code'} onClick={() => setTab('code')}>Code</button><button type="button" aria-pressed={tab === 'term'} onClick={() => setTab('term')}>Terminal</button></div>{tab === 'code' ? <CodeTab /> : <Term />}</div>
}
