// Petit terminal : vrais noms de commandes, disque virtuel gardé dans l'appli.
import { run } from './index.js'
import { git } from './git.js'
import { makeNet } from './net.js'
const net = makeNet()
import { HOME } from './home.js'
export { HOME }
export const startFs = () => ({
  [HOME]: null,
  [HOME + '/bonjour.js']: 'const nom = "Lumio"\nconsole.log(`Bonjour ${nom} !`)\n',
  [HOME + '/films.py']: 'films = ["Dune", "Akira", "Heat"]\nfor film in films:\n    print("-", film)\n',
  [HOME + '/types.ts']: 'const annee: number = 2026\nconsole.log(annee + 1)\n',
  [HOME + '/notes.txt']: 'ls    liste les fichiers\ncat   affiche un fichier\n',
})
export const norm = (cwd, p = '') => {
  const parts = (p.startsWith('~') ? HOME + p.slice(1) : p.startsWith('/') ? p : cwd + '/' + p).split('/')
  const out = []
  for (const s of parts) { if (!s || s === '.') continue; if (s === '..') out.pop(); else out.push(s) }
  return '/' + out.join('/')
}
const isDir = (fs, p) => p === '/' || fs[p] === null || Object.keys(fs).some((k) => k.startsWith(p === '/' ? '/' : p + '/'))
// Les fichiers posés à côté, pour les import.
const voisins = (fs, d) => Object.fromEntries(Object.entries(fs).filter(([k, v]) => typeof v === 'string' && k.startsWith(d + '/') && !k.slice(d.length + 1).startsWith('.')).map(([k, v]) => [k.slice(d.length + 1), v]))
const DOCKER = '/.docker'
const perms = (fs, p) => (fs['/.x'] || '').split('\n').includes(p)
const kids = (fs, p) => [...new Set(Object.keys(fs).filter((k) => k.startsWith(p === '/' ? '/' : p + '/')).map((k) => k.slice(p === '/' ? 1 : p.length + 1).split('/')[0]))].sort()
const HELP = `ls            voir les fichiers du dossier
cd dossier    entrer dans un dossier (cd .. pour remonter)
pwd           savoir où tu es
cat fichier   afficher un fichier
mkdir nom     créer un dossier
touch nom     créer un fichier vide
echo "x" > f  écrire dans un fichier (>> pour ajouter)
cp a b        copier      mv a b   déplacer ou renommer
rm fichier    supprimer (rm -r pour un dossier)
node f.js     lancer du JavaScript
python f.py   lancer du Python
tsc f.ts      vérifier et traduire du TypeScript
npm install x ajouter un paquet, puis import dans ton code
grep mot f    chercher un mot     head / tail / wc -l
a | b         donner le résultat de a à b
git …         status, add, commit, log, switch, merge, push
docker …      compose up -d, ps, logs, compose down
curl url      interroger une API (serveurs d’exercice)
df -h         voir la place des disques
clear         vider l'écran`
// Les réglages du terminal (export NOM=…), gardés avec le disque.
const lireVars = (fs) => JSON.parse(fs['/.vars'] || '{"HOME":"/home/lumio","PATH":"/usr/local/bin:/usr/bin:/bin"}')
const remplir = (x, v) => x.replace(/'[^']*'|\$\{?(\w+)\}?/g, (m, k) => (k === undefined ? m : v[k] ?? ''))
// L'étoile hors des guillemets devient la liste des fichiers qui conviennent.
const etoiles = (l, fs, cwd) => l.replace(/"[^"]*"|'[^']*'|\S*\*\S*/g, (m) => {
  if (/^["']/.test(m)) return m
  const c = m.lastIndexOf('/'), d = c < 0 ? '' : m.slice(0, c + 1), re = new RegExp('^' + m.slice(c + 1).split('*').map((x) => x.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('.*') + '$'), hit = kids(fs, norm(cwd, d || '.')).filter((k) => k[0] !== '.' && re.test(k))
  return hit.length ? hit.map((k) => (/\s/.test(k) ? `"${d}${k}"` : d + k)).join(' ') : m
})
// Un script : des commandes, des si (if … then … else … fi) et des boucles (for … in … do … done).
export async function script(texte, st, args = []) {
  const l = texte.split('\n').flatMap((x) => (/^\s*#/.test(x) ? [] : x.replace(/;\s*(then|do|done|fi|else)\b/g, '\n$1').replace(/^(\s*)(then|do|else)[ \t]+(?=\S)/gm, '$1$2\n').split('\n'))).map((x) => x.trim()).filter(Boolean)
  const v = { ...lireVars(st.fs), ...Object.fromEntries(args.map((a, i) => [i, a])), '#': String(args.length - 1) }, out = []
  let s = { fs: st.fs, cwd: st.cwd }, fin = false, tours = 0
  const dire = async (c) => (await exec(c, s)).out.filter((x) => x.kind !== 'err').map((x) => x.text).join('\n')
  const sens = async (x) => { let r = ''; for (const m of x.matchAll(/\$\((.*?)\)|([\s\S])/g)) r += m[1] === undefined ? m[2] : '\u0001' + (await dire(remplir(m[1], v))) + '\u0002'; return r.split(/(\u0001[\s\S]*?\u0002)/).map((y) => (y[0] === '\u0001' ? y.slice(1, -1) : remplir(y, v))).join('') }
  const nu = (x) => x.replace(/^["']|["']$/g, '')
  const vrai = async (c) => {
    const m = (await sens(c)).match(/^\[\s+(!\s+)?(.*?)\s+\]$/)
    if (!m) { const r = await exec(await sens(c), s); s = { fs: r.fs, cwd: r.cwd }; return !r.out.some((x) => x.kind === 'err') && (!/^grep/.test(c) || r.out.some((x) => x.text)) }
    const w = words(m[2]), p = (x) => norm(s.cwd, x || ''); let r
    if (w[0] === '-f') r = typeof s.fs[p(w[1])] === 'string'; else if (w[0] === '-d') r = !!w[1] && isDir(s.fs, p(w[1])); else if (w[0] === '-z') r = !w[1]; else if (w[0] === '-n') r = !!w[1]
    else r = { '=': w[0] === w[2], '!=': w[0] !== w[2], '-gt': +w[0] > +w[2], '-lt': +w[0] < +w[2], '-eq': +w[0] === +w[2], '-ge': +w[0] >= +w[2], '-le': +w[0] <= +w[2] }[w[1]]
    return !!r !== !!m[1]
  }
  const rate = (t) => { out.push({ kind: 'err', text: t }); fin = true }
  const bout = (i, ...mots) => { let n = 0; for (let k = i; k < l.length; k++) { if (n === 0 && mots.includes(l[k].split(/\s/)[0])) return k; if (/^(if|for)\b/.test(l[k])) n++; if (/^(fi|done)\b/.test(l[k])) n-- } return -1 }
  const jouer = async (a, b) => {
    for (let i = a; i < b && !fin; i++) {
      const x = l[i]
      if (/^if\b/.test(x)) {
        const f = bout(i + 1, 'fi'); if (f < 0) return rate('Le if n’est pas fermé : il manque fi')
        let k = i, fait = false
        while (k < f && !fin) {
          const t = l[k], suite = bout(k + 1 + (l[k + 1] === 'then' ? 1 : 0), 'elif', 'else', 'fi')
          if (/^else\b/.test(t)) { if (!fait) await jouer(k + 1, f); break }
          if (l[k + 1] !== 'then') return rate('Après la question du if, il manque then')
          if (!fait && (await vrai(t.replace(/^(if|elif)\s+/, '')))) { fait = true; await jouer(k + 2, suite) }
          k = suite
        }
        i = f; continue
      }
      const m = x.match(/^for\s+(\w+)\s+in\s*(.*)$/)
      if (m) {
        const f = bout(i + 1, 'done'); if (l[i + 1] !== 'do' || f < 0) return rate(f < 0 ? 'La boucle n’est pas fermée : il manque done' : 'Après la ligne du for, il manque do')
        for (const y of words(etoiles(await sens(m[2]), s.fs, s.cwd))) { if (fin || ++tours > 500) break; v[m[1]] = y; await jouer(i + 2, f) }
        i = f; continue
      }
      if (/^exit\b/.test(x)) { fin = true; return }
      const as = x.match(/^(\w+)=(.*)$/); if (as) { v[as[1]] = nu(await sens(as[2])); continue }
      const r = await exec(await sens(x), s); out.push(...r.out); s = { fs: r.fs, cwd: r.cwd }
    }
  }
  await jouer(0, l.length)
  return { out, ...s }
}
const words = (s) => [...s.matchAll(/"([^"]*)"|'([^']*)'|(\S+)/g)].map((m) => m[1] ?? m[2] ?? m[3])

export async function exec(line, st) {
  // st = { fs, cwd } → { out:[{kind,text}], fs, cwd, clear }
  let { fs, cwd } = st
  const o = (text) => ({ out: text === '' ? [] : [{ kind: 'out', text }], fs, cwd })
  const e = (text) => ({ out: [{ kind: 'err', text }], fs, cwd })
  let cmdLine = line.trim(), redir
  if (!cmdLine) return o('')
  if (/&&/.test(cmdLine)) {
    const out = []
    for (const part of cmdLine.split('&&')) { const r = await exec(part, { fs, cwd }); out.push(...r.out); fs = r.fs; cwd = r.cwd; if (r.out.some((l) => l.kind === 'err')) break }
    return { out, fs, cwd }
  }
  // Tuyaux : la sortie de l'un devient l'entrée du suivant.
  const parts = cmdLine.match(/(?:"[^"]*"|'[^']*'|[^|"'])+/g) || []
  if (parts.length > 1) {
    let r = { out: [], fs, cwd }, input
    for (const part of parts) { r = await exec(part, { fs: r.fs, cwd: r.cwd, input, tuyau: true }); if (r.out.some((l) => l.kind === 'err')) return r; input = r.out.map((l) => l.text).join('\n') }
    return r
  }
  const m = cmdLine.match(/^(.*?)\s*(>>?)\s*(\S+)$/)
  if (m && !/["'][^"']*>[^"']*["']\s*$/.test(cmdLine)) { cmdLine = m[1]; redir = { add: m[2] === '>>', file: norm(cwd, m[3]) } }
  if (!/^(git|find|crontab)\b/.test(cmdLine) && /\*/.test(cmdLine)) cmdLine = etoiles(cmdLine, fs, cwd)
  if (/\$\w/.test(cmdLine)) cmdLine = remplir(cmdLine, lireVars(fs))
  let [cmd, ...args] = words(cmdLine)
  if (cmd === 'sudo') [cmd, ...args] = args
  const stdin = st.input
  const lined = (names) => { if (!names.length) return stdin === undefined ? { bad: 'indique un fichier' } : { l: stdin.split('\n') }; const l = []; for (const a of names) { const p = norm(cwd, a); if (need(p)) return { bad: `« ${a} » ${need(p)}` }; l.push(...fs[p].replace(/\n$/, '').split('\n')) } return { l } }
  const flags = args.filter((a) => a.startsWith('-')), rest = args.filter((a) => !a.startsWith('-'))
  const write = (p, v) => { fs = { ...fs, [p]: v } }
  const need = (p) => (typeof fs[p] === 'string' ? null : isDir(fs, p) ? 'est un dossier' : 'fichier introuvable')
  const parentOk = (p) => isDir(fs, p.slice(0, p.lastIndexOf('/')) || '/')
  let res
  switch (cmd) {
    case 'help': case 'aide': res = o(HELP); break
    case 'clear': return { out: [], fs, cwd, clear: true }
    case 'pwd': res = o(cwd); break
    case 'whoami': res = o('lumio'); break
    case 'date': res = o(new Date().toLocaleString('fr-FR')); break
    case 'ls': {
      const p = norm(cwd, rest[0] || '.')
      if (typeof fs[p] === 'string') { res = o(rest[0]); break }
      if (!isDir(fs, p)) return e(`ls : « ${rest[0]} » introuvable`)
      res = o(kids(fs, p).filter((k) => k[0] !== '.' || flags.some((f) => f.includes('a'))).map((k) => (isDir(fs, norm(p, k)) ? k + '/' : k)).join(redir || flags.length || st.tuyau ? '\n' : '   ')); break
    }
    case 'cd': {
      const p = norm(cwd, rest[0] || '~')
      if (!isDir(fs, p)) return e(`cd : dossier « ${rest[0]} » introuvable`)
      cwd = p; return o('')
    }
    case 'cat': {
      if (!rest.length && stdin !== undefined) return o(stdin)
      if (!rest.length) return e('cat : indique un fichier, par exemple  cat notes.txt')
      const outs = []
      for (const a of rest) { const p = norm(cwd, a), bad = need(p); if (bad) return e(`cat : « ${a} » ${bad}`); outs.push(fs[p].replace(/\n$/, '')) }
      res = o(outs.join('\n')); break
    }
    case 'mkdir': {
      if (!rest.length) return e('mkdir : donne un nom de dossier')
      for (const a of rest) { const p = norm(cwd, a); if (p in fs || isDir(fs, p)) return e(`mkdir : « ${a} » existe déjà`); if (!parentOk(p) && !flags.includes('-p')) return e(`mkdir : le dossier parent de « ${a} » n'existe pas (ajoute -p)`); write(p, null) }
      return o('')
    }
    case 'touch': for (const a of rest) { const p = norm(cwd, a); if (!parentOk(p)) return e(`touch : dossier introuvable`); if (!(p in fs)) write(p, '') } return o('')
    case 'echo': res = o(args.join(' ')); if (!res.out.length) res.out = [{ kind: 'out', text: '' }]; break
    case 'rm': {
      if (!rest.length) return e('rm : indique un fichier')
      for (const a of rest) {
        const p = norm(cwd, a)
        if (typeof fs[p] === 'string') { fs = { ...fs }; delete fs[p] }
        else if (isDir(fs, p)) {
          if (!flags.some((f) => f.includes('r'))) return e(`rm : « ${a} » est un dossier (rm -r pour le supprimer)`)
          if (p === '/' || cwd === p || cwd.startsWith(p + '/')) return e('rm : tu es dans ce dossier')
          fs = Object.fromEntries(Object.entries(fs).filter(([k]) => k !== p && !k.startsWith(p + '/')))
        } else return e(`rm : « ${a} » introuvable`)
      }
      return o('')
    }
    case 'cp': case 'mv': {
      if (rest.length < 2) return e(`${cmd} : il faut une source et une destination`)
      if (rest.length > 2) { const vers = rest.at(-1); if (!isDir(fs, norm(cwd, vers))) return e(`${cmd} : « ${vers} » n’est pas un dossier`); let r = { fs, cwd }; for (const x of rest.slice(0, -1)) { r = await exec(`${cmd} ${flags.join(" ")} "${x}" "${vers}"`, r); if (r.out.length) return r } return { ...r, out: [] } }
      const a = norm(cwd, rest[0]); let b = norm(cwd, rest[1]); const dir = isDir(fs, a) && (cmd === 'mv' || flags.some((x) => /r/i.test(x))), bad = dir ? null : need(a)
      if (bad === 'est un dossier') return e(`cp : « ${rest[0]} » est un dossier (cp -r pour le copier)`)
      if (bad) return e(`${cmd} : « ${rest[0]} » ${bad}`)
      if (isDir(fs, b)) b = norm(b, rest[0].split('/').pop())
      if (!parentOk(b)) return e(`${cmd} : dossier introuvable`)
      if (a === b) return o('')
      if (dir) {
        if (a === '/' || b.startsWith(a + '/')) return e(`${cmd} : un dossier ne peut pas aller dans lui-même`)
        if (typeof fs[b] === 'string') return e(`${cmd} : « ${rest[1]} » est un fichier`)
        if (cmd === 'mv' && (cwd === a || cwd.startsWith(a + '/'))) return e('mv : tu es dans ce dossier')
        const parts = Object.entries(fs).filter(([k]) => k.startsWith(a + '/')).map(([k, v]) => [b + k.slice(a.length), v])
        if (cmd === 'mv') fs = Object.fromEntries(Object.entries(fs).filter(([k]) => k !== a && !k.startsWith(a + '/')))
        fs = { ...fs, [b]: null, ...Object.fromEntries(parts) }
        return o('')
      }
      write(b, fs[a]); if (cmd === 'mv') { fs = { ...fs }; delete fs[a] }
      return o('')
    }
    case 'export': { const m = args.join(' ').match(/^(\w+)=(.*)$/); if (!m) return e('export : écris  export NOM=valeur  sans espace autour du ='); write('/.vars', JSON.stringify({ ...lireVars(fs), [m[1]]: m[2].replace(/^["']|["']$/g, '') })); return o('') }
    case 'find': {
      const d = args[0]?.startsWith('-') || !args[0] ? '.' : args[0], racine = norm(cwd, d); if (!isDir(fs, racine)) return e(`find : dossier « ${d} » introuvable`)
      const n = args[args.indexOf('-name') + 1], t = args.includes('-type') && args[args.indexOf('-type') + 1], re = args.includes('-name') ? new RegExp('^' + n.split('*').map((x) => x.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('.*') + '$') : /./
      const l = Object.keys(fs).filter((k) => k.startsWith(racine === '/' ? '/' : racine + '/') && !/^\/\.|\/\.git$/.test(k) && re.test(k.split('/').pop()) && (!t || (t === 'd') === (fs[k] === null))).sort().map((k) => d.replace(/\/$/, '') + k.slice(racine.length))
      res = o(l.join('\n')); break
    }
    case 'ps': { const p = JSON.parse(fs['/.procs'] || '[[98,"zsh"]]'); res = o(['PID   COMMANDE', ...p.map(([n, c]) => `${String(n).padEnd(5)} ${c}`)].join('\n')); break }
    case 'kill': {
      const n = +rest.at(-1), p = JSON.parse(fs['/.procs'] || '[[98,"zsh"]]'); if (!n) return e('kill : donne le numéro du programme (PID)')
      if (!p.some(([x]) => x === n)) return e(`kill : aucun programme ${n}`); write('/.procs', JSON.stringify(p.filter(([x]) => x !== n))); return o('')
    }
    case 'crontab': {
      if (flags.includes('-l')) { res = fs['/.cron'] ? o(fs['/.cron'].trim()) : e('Aucune tâche prévue'); if (res.out[0].kind === 'err') return res; break }
      const p = norm(cwd, rest[0] || ''); if (!rest[0]) return e('Ici : écris tes tâches dans un fichier, puis  crontab fichier.  Et  crontab -l  pour les voir'); if (need(p)) return e(`crontab : « ${rest[0]} » ${need(p)}`)
      const bad = fs[p].split('\n').find((x) => x.trim() && x[0] !== '#' && !/^(\S+\s+){5}\S/.test(x)); if (bad) return e(`crontab : il faut cinq repères avant la commande : ${bad}`)
      write('/.cron', fs[p]); return o('')
    }
    case 'tar': {
      const f = flags[0] || '', [a, ...quoi] = rest, p = norm(cwd, a || ''); if (!/f$/.test(f) || !a) return e('tar : par exemple  tar -czf copie.tar.gz dossier')
      if (f.includes('c')) { const pris = {}; for (const q of quoi) { const d = norm(cwd, q); if (!(d in fs) && !isDir(fs, d)) return e(`tar : « ${q} » introuvable`); for (const [k, v] of Object.entries(fs)) if (k === d || k.startsWith(d + '/')) pris[q.replace(/\/$/, '') + k.slice(d.length)] = v } if (!quoi.length) return e('tar : indique quoi ranger'); write(p, 'TAR' + JSON.stringify(pris)); return o('') }
      if (!(fs[p] || '').startsWith('TAR')) return e(`tar : « ${a} » n’est pas une archive`)
      const l = JSON.parse(fs[p].slice(3)); if (f.includes('t')) { res = o(Object.entries(l).map(([k, v]) => (v === null ? k + '/' : k)).join('\n')); break }
      for (const [k, v] of Object.entries(l)) write(norm(cwd, k), v); return o('')
    }
    case 'source': case '.': {
      const p = norm(cwd, rest[0] || ''); if (!/\/bin\/activate$/.test(p) || !isDir(fs, p.slice(0, -13))) return e(`source : « ${rest[0] || ''} » introuvable`)
      write('/.venv', p.slice(0, -13)); return o(`Placard ${p.slice(0, -13).split('/').pop()} ouvert`)
    }
    case 'pip': case 'pip3': {
      const v = fs['/.venv'], f = v + '/outils', l = (fs[f] || '').split('\n').filter(Boolean), VERSIONS = { requests: '2.32.5', fastapi: '0.115.0', pytest: '8.4.2', httpx: '0.28.0' }
      if (!v || !isDir(fs, v)) return e('pip : aucun placard ouvert. Crée-le avec  python -m venv .venv  puis ouvre-le avec  source .venv/bin/activate')
      if (rest[0] === 'freeze' || rest[0] === 'list') { res = o(l.join('\n')); break }
      if (rest[0] !== 'install') return e('pip : essaie  pip install nom  ou  pip freeze')
      let noms = rest.slice(1); if (flags.includes('-r')) { const p = norm(cwd, noms[0] || ''); if (need(p)) return e(`pip : « ${noms[0]} » ${need(p)}`); noms = fs[p].split('\n').filter(Boolean) }
      if (!noms.length) return e('pip install : donne le nom d’un outil, par exemple  requests')
      for (const n of noms) { const nu = n.split('==')[0]; if (!l.some((x) => x.startsWith(nu + '=='))) l.push(n.includes('==') ? n : `${n}==${VERSIONS[n] || '1.0.0'}`) }
      write(f, l.sort().join('\n') + '\n'); return o(`${noms.map((n) => n.split('==')[0]).join(', ')} installé${noms.length > 1 ? 's' : ''} dans ${v.split('/').pop()}`)
    }
    case 'pytest': {
      const l = kids(fs, cwd).filter((k) => /^test_.*\.py$/.test(k)); if (!l.length) return e('pytest : aucun fichier test_….py ici')
      const out = []; for (const k of l) { const r = await run('py', fs[norm(cwd, k)], { fichiers: voisins(fs, cwd) }); out.push(...r.lines); if (r.error) out.push({ kind: 'err', text: `${k} : ${r.error.msg}` }) }
      res = { out, fs, cwd }; break
    }
    case 'node': case 'python': case 'python3': case 'tsc': {
      if (/^python/.test(cmd) && flags.includes('-m') && rest[0] === 'venv') { if (!rest[1]) return e('python -m venv : donne un nom, par habitude  .venv'); write(norm(cwd, rest[1]), null); return o('') }
      const lang = cmd === 'node' ? 'js' : cmd === 'tsc' ? 'ts' : 'py'
      if (cmd === 'node' && flags.includes('-v')) return e('Pas de vrai Node ici : JavaScript tourne dans le moteur du navigateur.')
      if (!rest[0]) return e(`${cmd} : indique un fichier, par exemple  ${cmd} ${{ js: 'bonjour.js', ts: 'types.ts', py: 'films.py' }[lang]}`)
      const p = norm(cwd, rest[0]), bad = need(p); if (bad) return e(`${cmd} : « ${rest[0]} » ${bad}`)
      if (lang === 'ts') {
        const { checkTS } = await import('./ts.js'); const r = await checkTS(fs[p])
        if (r.errors.length) return { out: r.errors.map((x) => ({ kind: 'err', text: `${rest[0]}:${x.line} TS${x.code} : ${x.msg}` })), fs, cwd }
        const js = p.replace(/\.ts$/, '') + '.js'; write(js, r.js); return o(`Aucune erreur. ${js.split('/').pop()} créé, lance-le avec node.`)
      }
      const r = await run(lang, fs[p], { fichiers: voisins(fs, p.slice(0, p.lastIndexOf('/'))) })
      const out = [...r.lines]; if (r.error) out.push({ kind: 'err', text: `${r.error.line ? `ligne ${r.error.line} : ` : ''}${r.error.msg}` }); if (r.error?.help) out.push({ kind: 'err', text: r.error.help })
      res = { out, fs, cwd }; break
    }
    case 'grep': {
      const [w, ...names] = rest; if (!w) return e('grep : grep mot fichier')
      const L = lined(names); if (L.bad) return e('grep : ' + L.bad)
      const i = flags.some((f) => f.includes('i')), v = flags.some((f) => f.includes('v')), hit = L.l.filter((x) => (i ? x.toLowerCase().includes(w.toLowerCase()) : x.includes(w)) !== v)
      res = o(flags.some((f) => f.includes('c')) ? String(hit.length) : hit.join('\n')); break
    }
    case 'head': case 'tail': {
      let n = 10, names = rest; const f = flags.find((x) => /^-n?\d+$/.test(x))
      if (f) n = +f.replace(/\D/g, ''); else if (flags.includes('-n')) { n = +rest[0]; names = rest.slice(1) }
      const L = lined(names); if (L.bad) return e(`${cmd} : ${L.bad}`)
      res = o((cmd === 'head' ? L.l.slice(0, n) : L.l.slice(-n)).join('\n')); break
    }
    case 'wc': { const L = lined(rest); if (L.bad) return e('wc : ' + L.bad); const l = L.l.filter((x, i) => x || i < L.l.length - 1); res = o(String(l.length)); break }
    case 'sort': { const L = lined(rest); if (L.bad) return e('sort : ' + L.bad); res = o([...L.l].sort().join('\n')); break }
    case 'chmod': {
      const p = norm(cwd, rest[1] || ''); if (!rest[1]) return e('chmod : chmod +x fichier'); if (need(p)) return e(`chmod : « ${rest[1]} » ${need(p)}`)
      if (rest[0] === '+x' || /^7\d\d$/.test(rest[0])) write('/.x', (fs['/.x'] || '') + '\n' + p); return o('')
    }
    case 'df': res = o('Disque     Taille  Utilisé  Libre  Montage\n/dev/sda1    465G    120G   345G  /\n/dev/sdb1    5.5T    5.1T   400G  /films'); break
    case 'git': { const r = git(args, { fs, cwd }); fs = r.fs; if (r.err) return e(r.err); res = o(r.text); break }
    case 'ssh': return o(rest[0] ? `Connexion à ${rest[0]} : réussie, puis fermée (simulation).` : 'ssh nom@adresse')
    case 'exit': return o('Connexion fermée.')
    case 'curl': {
      const pick = (...n) => { const r = []; args.forEach((x, i) => { if (n.includes(x)) r.push(args[i + 1]) }); return r }
      const url = args.find((x) => /^https?:/.test(x)); if (!url) return e('curl : donne une adresse qui commence par http')
      const data = pick('-d', '--data')[0], headers = Object.fromEntries(pick('-H').map((x) => [x.slice(0, x.indexOf(':')), x.slice(x.indexOf(':') + 1).trim()]))
      try {
        const r = await net.fetch(url, { method: pick('-X')[0] || (data ? 'POST' : 'GET'), headers, body: data }), t = await r.text()
        let shown = t; try { shown = JSON.stringify(JSON.parse(t), null, 2) } catch { /* pas du JSON */ }
        res = o((args.includes('-i') ? `HTTP ${r.status}\n` : '') + (shown || (args.includes('-i') ? '' : `HTTP ${r.status}`))); break
      } catch { return e('curl : serveur injoignable. Ici, seuls les serveurs d’exercice répondent.') }
    }
    case 'docker': {
      const d = JSON.parse(fs[DOCKER] || '{}'), keep = () => write(DOCKER, JSON.stringify(d))
      const file = ['compose.yaml', 'docker-compose.yml', 'compose.yml'].map((f) => norm(cwd, f)).find((f) => typeof fs[f] === 'string')
      const [a, b, ...c] = rest, table = () => o(['NOM          IMAGE                    ÉTAT', ...Object.entries(d).map(([k, v]) => `${k.padEnd(12)} ${v.image.padEnd(24)} ${v.up ? 'en marche' : 'arrêté'}`)].join('\n'))
      if (a === 'ps') { if (!flags.includes('-a')) for (const k in d) if (!d[k].up) delete d[k]; res = table(); break }
      if (a === 'logs') { if (!d[b]) return e(`docker logs : conteneur « ${b || ''} » introuvable`); res = o(d[b].up ? `${b} | démarré\n${b} | prêt` : `${b} | arrêté`); break }
      if (['stop', 'start', 'restart'].includes(a)) { if (!d[b]) return e(`docker ${a} : conteneur « ${b || ''} » introuvable`); d[b].up = a !== 'stop'; keep(); res = o(b); break }
      if (a === 'compose') {
        if (!file) return e('Aucun fichier compose.yaml dans ce dossier')
        const y = await import('js-yaml'); let doc; try { doc = (y.load || y.default.load)(fs[file]) } catch (x) { return e(`compose.yaml ligne ${x.mark?.line + 1} : décalage ou écriture incorrecte`) }
        const names = Object.keys(doc?.services || {}); if (!names.length) return e('compose.yaml : aucun service')
        const only = c.length ? c : names; if (only.some((n) => !names.includes(n))) return e(`Service inconnu : ${only.find((n) => !names.includes(n))}`)
        if (b === 'up') { for (const n of only) d[n] = { image: doc.services[n].image || 'construite ici', up: true }; keep(); res = o(only.map((n) => `Conteneur ${n}  démarré`).join('\n')); break }
        if (b === 'down') { for (const n of names) delete d[n]; keep(); res = o(names.map((n) => `Conteneur ${n}  supprimé`).join('\n')); break }
        if (b === 'restart' || b === 'stop') { for (const n of only) if (d[n]) d[n].up = b === 'restart'; keep(); res = o(only.join('\n')); break }
        if (b === 'pull') { res = o(only.map((n) => `${n}  à jour`).join('\n')); break }
        if (b === 'ps') { res = table(); break }
        if (b === 'logs') { res = o(only.map((n) => `${n} | ${d[n]?.up ? 'prêt' : 'arrêté'}`).join('\n')); break }
      }
      return e('docker : essaie  ps,  logs nom,  restart nom,  compose up -d,  compose down')
    }
    case 'npm': {
      const [sub, ...names] = rest, pk = cwd + '/package.json'
      if (sub === 'init') { write(pk, JSON.stringify({ name: cwd.split('/').pop(), dependencies: {} }, null, 2)); return o('package.json créé') }
      if (!['install', 'i', 'add'].includes(sub)) return e('npm : utilise  npm install nom-du-paquet')
      if (!names.length) return e('npm install : donne le nom d’un paquet, par exemple  dayjs')
      if (names.some((n) => !/^(@[\w.-]+\/)?[\w.-]+(@[\w.-]+)?$/.test(n))) return e('npm : nom de paquet non valide')
      let j; try { j = JSON.parse(fs[pk]) } catch { j = { name: cwd.split('/').pop() } }
      j.dependencies = { ...j.dependencies, ...Object.fromEntries(names.map((n) => [n.replace(/(.)@[^@/]*$/, '$1'), 'latest'])) }
      write(pk, JSON.stringify(j, null, 2)); return o(`${names.join(', ')} noté dans package.json.\nIl sera téléchargé au lancement :  import x from '${names[0]}'`)
    }
    default: {
      if (cmd === 'bash' || cmd === 'sh' || cmd.startsWith('./')) {
        const name = cmd.startsWith('./') ? cmd : rest[0], p = norm(cwd, name || ''); if (!name || need(p)) return e(`« ${name || ''} » introuvable`)
        if (cmd.startsWith('./') && !perms(fs, p)) return e(`${cmd} : permission refusée. Rends-le exécutable :  chmod +x ${cmd.slice(2)}`)
        const r = await script(fs[p], { fs, cwd }, [name, ...args.filter((x) => x !== name)]); return { out: r.out, fs: r.fs, cwd }
      }
      return e(`${cmd} : commande inconnue. Tape  help  pour la liste.`)
    }
  }
  if (redir) {
    if (!parentOk(redir.file)) return e('dossier introuvable'); if (isDir(fs, redir.file)) return e('la cible est un dossier')
    const txt = res.out.map((l) => l.text).join('\n') + '\n'
    write(redir.file, redir.add && typeof fs[redir.file] === 'string' ? fs[redir.file] + txt : txt)
    return o('')
  }
  return { out: res.out, fs, cwd }
}
