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
    for (const part of parts) { r = await exec(part, { fs: r.fs, cwd: r.cwd, input }); if (r.out.some((l) => l.kind === 'err')) return r; input = r.out.map((l) => l.text).join('\n') }
    return r
  }
  const m = cmdLine.match(/^(.*?)\s*(>>?)\s*(\S+)$/)
  if (m && !/["'][^"']*>[^"']*["']\s*$/.test(cmdLine)) { cmdLine = m[1]; redir = { add: m[2] === '>>', file: norm(cwd, m[3]) } }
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
      res = o(kids(fs, p).filter((k) => k[0] !== '.' || flags.some((f) => f.includes('a'))).map((k) => (isDir(fs, norm(p, k)) ? k + '/' : k)).join(redir || flags.length ? '\n' : '   ')); break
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
      const a = norm(cwd, rest[0]); let b = norm(cwd, rest[1]); const bad = need(a)
      if (bad) return e(`${cmd} : « ${rest[0]} » ${bad}`)
      if (isDir(fs, b)) b = norm(b, rest[0].split('/').pop())
      if (!parentOk(b)) return e(`${cmd} : dossier introuvable`)
      if (a === b) return o('')
      write(b, fs[a]); if (cmd === 'mv') { fs = { ...fs }; delete fs[a] }
      return o('')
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
        const out = [], vars = {}; let s2 = { fs, cwd }
        for (const raw of fs[p].split('\n')) {
          const l = raw.trim(); if (!l || l[0] === '#') continue
          const as = l.match(/^(\w+)=(.*)$/), fill = (x) => x.replace(/\$\{?(\w+)\}?/g, (_, k) => vars[k] ?? '')
          if (as) { const c = as[2].match(/^\$\((.*)\)$/); vars[as[1]] = c ? (await exec(fill(c[1]), s2)).out.map((x) => x.text).join('\n') : fill(as[2]).replace(/^["']|["']$/g, ''); continue }
          const r = await exec(fill(l), s2); out.push(...r.out); s2 = { fs: r.fs, cwd: r.cwd }
        }
        return { out, fs: s2.fs, cwd }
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
