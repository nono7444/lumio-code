// Petit git : les vraies commandes et leur logique, gardées dans un fichier caché du disque virtuel.
const ROOT = '/.git'
const hash = (s) => { let h = 5381; for (const c of s) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0; return (h.toString(16) + '0000000').slice(0, 7) }
export const findRepo = (fs, cwd) => { let d = cwd; for (;;) { if (typeof fs[d + ROOT] === 'string') return d; if (!d) return null; d = d.slice(0, d.lastIndexOf('/')) } }
export const readRepo = (fs, cwd) => { const r = findRepo(fs, cwd); return r == null ? null : JSON.parse(fs[r + ROOT]) }
const ignored = (fs, root, p) => (fs[root + '/.gitignore'] || '').split('\n').map((l) => l.trim()).filter((l) => l && l[0] !== '#').some((l) => { const n = l.replace(/^\/|\/$/g, ''); return n.startsWith('*') ? p.endsWith(n.slice(1)) : p === n || p.startsWith(n + '/') || p.endsWith('/' + n) || p.includes('/' + n + '/') })
export function git(args, { fs, cwd }) {
  const [sub, ...a] = args
  const out = (t, x = fs) => ({ text: t, fs: x }), err = (t) => ({ err: t, fs })
  if (sub === '--version') return out('git version 2.x (version d’apprentissage)')
  if (sub === 'config') return out('')
  if (sub === 'init') { if (typeof fs[cwd + ROOT] === 'string') return out('Dépôt git déjà présent'); return out('Dépôt git créé (branche main)', { ...fs, [cwd + ROOT]: JSON.stringify({ branch: 'main', branches: {}, commits: {}, index: {}, remote: null, pushed: {} }) }) }
  if (sub === 'clone') {
    if (!a[0]) return err('git clone : donne une adresse')
    const name = (a[1] || a[0].split('/').pop()).replace(/\.git$/, ''), d = cwd + '/' + name
    if (fs[d] !== undefined) return err(`Le dossier « ${name} » existe déjà`)
    const files = { 'README.md': `# ${name}\n` }, id = hash('clone' + a[0])
    return out(`Clonage dans '${name}'… terminé`, { ...fs, [d]: null, [d + '/README.md']: files['README.md'], [d + ROOT]: JSON.stringify({ branch: 'main', branches: { main: id }, commits: { [id]: { msg: 'Premier commit', parent: null, files } }, index: files, remote: a[0], pushed: { main: id } }) })
  }
  const root = findRepo(fs, cwd)
  if (root == null) return err('Pas de dépôt git ici. Lance d’abord  git init')
  const g = JSON.parse(fs[root + ROOT]), save = (t, x = fs) => out(t, { ...x, [root + ROOT]: JSON.stringify(g) })
  const work = Object.fromEntries(Object.entries(fs).filter(([k, v]) => typeof v === 'string' && k.startsWith(root + '/') && !k.endsWith(ROOT)).map(([k, v]) => [k.slice(root.length + 1), v]))
  const head = g.branches[g.branch], tree = head ? g.commits[head].files : {}
  const diff = (x, y) => [...new Set([...Object.keys(x), ...Object.keys(y)])].filter((k) => x[k] !== y[k]).sort()
  const staged = diff(tree, g.index), changed = diff(g.index, work).filter((k) => k in g.index), fresh = Object.keys(work).filter((k) => !(k in g.index) && !ignored(fs, root, k)).sort()
  const swap = (files) => { const x = Object.fromEntries(Object.entries(fs).filter(([k]) => !(k.startsWith(root + '/') && k.slice(root.length + 1) in g.index))); for (const [k, v] of Object.entries(files)) x[root + '/' + k] = v; g.index = { ...files }; return x }
  const rel = (p) => { const full = p.startsWith('/') ? p : cwd + '/' + p.replace(/^\.\//, ''); return full.replace(/\/$/, '').slice(root.length + 1) }
  // Prépare une situation d'exercice : quelqu'un d'autre a envoyé une photo sur GitHub.   git equipe fichier contenu légende
  if (sub === 'equipe') { const d = g.loin?.main || g.pushed.main || g.branches.main, files = { ...g.commits[d].files, [a[0]]: a[1] + '\n' }, id = hash(JSON.stringify([d, a])); g.commits[id] = { msg: a[2], parent: d, files }; g.loin = { ...g.loin, main: id }; g.remote ||= 'https://github.com/lumio/app.git'; g.pushed.main ||= g.branches.main; return save('') }
  const passe = (c) => { const s = []; while (c) { s.push(c); c = g.commits[c].parent } return s }
  // Réunit une autre photo. Si les deux ont changé un fichier, Git écrit les deux versions dedans et attend.
  const reunir = (autre, nom) => {
    const mien = passe(head), sien = passe(autre); if (mien.includes(autre)) return out('Déjà à jour')
    if (sien.includes(head)) { const f = g.commits[autre].files, x = swap(f), n = diff(tree, f); g.branches[g.branch] = autre; return save(`Mis à jour : ${n.join(', ')}`, x) }
    const base = g.commits[sien.find((c) => mien.includes(c))]?.files || {}, o = g.commits[autre].files, f = { ...tree }, choc = []
    for (const k of new Set([...Object.keys(o), ...Object.keys(base)])) if (o[k] !== base[k] && o[k] !== tree[k]) { if (tree[k] !== base[k]) { choc.push(k); f[k] = `<<<<<<< HEAD\n${tree[k] || ''}=======\n${o[k] || ''}>>>>>>> ${nom}\n` } else if (k in o) f[k] = o[k]; else delete f[k] }
    const x = swap(f)
    if (choc.length) { for (const k of choc) g.index[k] = tree[k]; g.choc = { autre, nom, l: choc }; return save(`Conflit dans ${choc.join(', ')}\nOuvre le fichier, garde la bonne version, puis git add et git commit.`, x) }
    g.fusions = [...(g.fusions || []), autre]; const id = hash(head + autre); g.commits[id] = { msg: `Fusion de ${nom}`, parent: head, files: f }; g.branches[g.branch] = id; return save(`Fusion de ${nom} dans ${g.branch}`, x)
  }
  switch (sub) {
    case 'fetch': return g.remote ? out('') : err('Aucun dépôt distant')
    case 'stash': {
      g.poche ||= []
      if (a[0] === 'pop') { const p = g.poche.pop(); if (!p) return err('Rien n’est mis de côté'); const x = { ...fs }; for (const [k, v] of Object.entries(p)) x[root + '/' + k] = v; return save('Tes changements sont revenus', x) }
      if (a[0] === 'list') return out(g.poche.map((_, i) => `stash@{${i}}`).join('\n'))
      const n = [...new Set([...changed, ...staged])]; if (!n.length) return out('Rien à mettre de côté')
      g.poche.push(Object.fromEntries(n.filter((k) => k in work).map((k) => [k, work[k]]))); return save('Changements mis de côté', swap(tree))
    }
    case 'revert': {
      a.splice(0, a.length, ...a.filter((x) => x !== '--no-edit'))
      const c = a[0] === 'HEAD' ? head : Object.keys(g.commits).find((x) => a[0] && x.startsWith(a[0])); if (!c) return err('git revert : donne le numéro d’une photo, ou HEAD pour la dernière')
      if (staged.length || changed.length) return err('Fais un commit avant')
      const av = g.commits[g.commits[c].parent]?.files || {}, f = { ...tree }; for (const k of diff(av, g.commits[c].files)) { if (k in av) f[k] = av[k]; else delete f[k] }
      const x = swap(f), id = hash('revert' + c + head); g.commits[id] = { msg: `Revert "${g.commits[c].msg}"`, parent: head, files: f }; g.branches[g.branch] = id; return save(`[${g.branch} ${id}] Revert "${g.commits[c].msg}"`, x)
    }
    case 'status': {
      const l = [`Sur la branche ${g.branch}`]
      if (g.choc) l.push('Fusion en cours, à régler :', ...g.choc.l.map((k) => '  les deux ont changé : ' + k))
      if (staged.length) l.push('Prêts pour le commit :', ...staged.map((k) => `  ${k in tree ? (k in g.index ? 'modifié' : 'supprimé') : 'nouveau'} : ${k}`))
      if (changed.length) l.push('Modifiés, pas encore ajoutés :', ...changed.map((k) => `  ${k in work ? 'modifié' : 'supprimé'} : ${k}`))
      if (fresh.length) l.push('Non suivis :', ...fresh.map((k) => '  ' + k))
      if (l.length === 1) l.push(head ? 'Rien à valider, tout est propre' : 'Aucun commit pour l’instant')
      return out(l.join('\n'))
    }
    case 'add': {
      if (!a.length) return err('git add : indique un fichier, ou . pour tout')
      for (const p of a) {
        const r = p === '-A' ? '' : p === '.' ? cwd.slice(root.length + 1) : rel(p), hit = (k) => !r || k === r || k.startsWith(r + '/')
        const ks = [...Object.keys(work).filter((k) => k in g.index || !ignored(fs, root, k)), ...Object.keys(g.index)].filter(hit)
        if (!ks.length && r && !Object.keys(work).some(hit)) return err(`git add : « ${p} » introuvable`)
        if (!ks.length && r) return err(`« ${p} » est ignoré par .gitignore`)
        for (const k of ks) { if (k in work) g.index[k] = work[k]; else delete g.index[k] }
      }
      return save('')
    }
    case 'commit': {
      if (a.includes('-am') || a.includes('-a')) for (const k of changed) { if (k in work) g.index[k] = work[k]; else delete g.index[k] }
      const i = a.findIndex((x) => x === '-m' || x === '-am'), msg = i < 0 ? '' : a[i + 1]
      if (!msg) return err('Ajoute un message :  git commit -m "Ton message"')
      const d = diff(tree, g.index); if (g.choc && g.choc.l.some((k) => /^(<<<<<<<|=======|>>>>>>>)/m.test(g.index[k] || ''))) return err('Il reste des marques <<<<<<< dans le fichier. Garde une seule version.')
      if (g.choc && g.choc.l.some((k) => (work[k] || '') !== (g.index[k] || ''))) return err('Le conflit n’est pas réglé : corrige le fichier, puis git add')
      if (!d.length && !g.choc) return err('Rien à valider. Utilise d’abord  git add')
      const id = hash(JSON.stringify([head, msg, g.index, Object.keys(g.commits).length]))
      g.commits[id] = { msg, parent: head || null, files: { ...g.index }, ...(g.choc && { avec: g.choc.autre }) }; if (g.choc) { g.fusions = [...(g.fusions || []), g.choc.autre]; delete g.choc } g.branches[g.branch] = id
      return save(`[${g.branch} ${id}] ${msg}\n ${d.length} fichier${d.length > 1 ? 's' : ''} changé${d.length > 1 ? 's' : ''}`)
    }
    case 'log': { const l = []; let c = head; if (!c) return err('Aucun commit'); const seen = new Set(); while (c && !seen.has(c)) { seen.add(c); const where = Object.entries(g.branches).filter(([, v]) => v === c).map(([k]) => k); l.push(`${c}${where.length ? ` (${where.join(', ')})` : ''} ${g.commits[c].msg}`); c = g.commits[c].parent } return out(l.join('\n')) }
    case 'diff': return out(changed.map((k) => { const x = (g.index[k] || '').split('\n'), y = (work[k] || '').split('\n'); return [k, ...x.filter((l) => !y.includes(l)).map((l) => '- ' + l), ...y.filter((l) => !x.includes(l)).map((l) => '+ ' + l)].join('\n') }).join('\n'))
    case 'restore': {
      const st = a.includes('--staged'), ps = a.filter((x) => x[0] !== '-'); if (!ps.length) return err('git restore : indique un fichier')
      const x = { ...fs }
      for (const p of ps) { const k = rel(p); if (st) { if (k in tree) g.index[k] = tree[k]; else delete g.index[k] } else { if (!(k in g.index)) return err(`git restore : « ${p} » n’est pas suivi`); x[root + '/' + k] = g.index[k] } }
      return save('', x)
    }
    case 'branch': {
      const d = a.findIndex((x) => x === '-d' || x === '-D')
      if (d >= 0) { const n = a[d + 1]; if (!(n in g.branches)) return err(`Branche « ${n} » introuvable`); if (n === g.branch) return err('Tu es sur cette branche'); delete g.branches[n]; return save(`Branche ${n} supprimée`) }
      if (!a.length) return out(Object.keys(g.branches).map((b) => (b === g.branch ? '* ' : '  ') + b).join('\n'))
      if (!head) return err('Fais d’abord un commit'); if (a[0] in g.branches) return err('Cette branche existe déjà'); g.branches[a[0]] = head; return save('')
    }
    case 'switch': case 'checkout': {
      const make = a[0] === '-c' || a[0] === '-b', n = make ? a[1] : a[0]
      if (!n) return err(`git ${sub} : donne une branche`)
      if (make) { if (n in g.branches) return err('Cette branche existe déjà'); if (!head) return err('Fais d’abord un commit'); g.branches[n] = head; g.branch = n; return save(`Nouvelle branche ${n}`) }
      if (!(n in g.branches)) return err(`Branche « ${n} » introuvable. Pour la créer :  git switch -c ${n}`)
      if (staged.length || changed.length) return err('Des changements ne sont pas enregistrés. Fais un commit avant de changer de branche.')
      const files = g.commits[g.branches[n]].files, x = swap(files); g.branch = n; return save(`Tu es sur ${n}`, x)
    }
    case 'merge': {
      const n = a[0]; if (!(n in g.branches)) return err(`Branche « ${n} » introuvable`)
      if (staged.length || changed.length) return err('Fais un commit avant de fusionner')
      const other = g.branches[n], past = (c) => { const s = []; while (c) { s.push(c); c = g.commits[c].parent } return s }
      const mine = past(head), theirs = past(other)
      if (mine.includes(other)) return out('Déjà à jour')
      if (theirs.includes(head)) { const x = swap(g.commits[other].files); g.branches[g.branch] = other; return save(`Fusion directe de ${n} dans ${g.branch}`, x) }
      const base = g.commits[theirs.find((c) => mine.includes(c))]?.files || {}, o = g.commits[other].files, f = { ...tree }
      const clash = [...new Set([...Object.keys(o), ...Object.keys(tree)])].filter((k) => o[k] !== base[k] && tree[k] !== base[k] && o[k] !== tree[k])
      if (clash.length) return err(`Conflit dans ${clash.join(', ')} : les deux branches ont changé ce fichier. Fusion annulée.`)
      for (const k of new Set([...Object.keys(o), ...Object.keys(base)])) if (o[k] !== base[k]) { if (k in o) f[k] = o[k]; else delete f[k] }
      const x = swap(f), id = hash(head + other); g.commits[id] = { msg: `Fusion de ${n}`, parent: head, files: f }; g.branches[g.branch] = id
      return save(`Fusion de ${n} dans ${g.branch}`, x)
    }
    case 'remote': if (a[0] === 'add') { if (!a[2]) return err('git remote add origin adresse'); g.remote = a[2]; return save('') } return out(g.remote ? `origin  ${g.remote}` : '')
    case 'push': if (!g.remote) return err('Aucun dépôt distant. Ajoute-le :  git remote add origin adresse'); if (!head) return err('Aucun commit à envoyer'); if (g.loin?.[g.branch] && !passe(head).includes(g.loin[g.branch]) && !g.fusions?.includes(g.loin[g.branch])) return err('Refusé : GitHub a des photos que tu n’as pas. Fais d’abord  git pull'); if (g.pushed[g.branch] === head) return out('Tout est déjà envoyé'); g.pushed[g.branch] = head; return save(`Envoyé vers ${g.remote}\n  ${g.branch} -> ${g.branch}   (simulation)`)
    case 'pull': if (!g.remote) return err('Aucun dépôt distant'); if (staged.length || changed.length) return err('Tes changements ne sont pas enregistrés. Fais un commit, ou mets-les de côté avec git stash.'); return g.loin?.[g.branch] && !g.fusions?.includes(g.loin[g.branch]) ? reunir(g.loin[g.branch], 'origin/' + g.branch) : out('Déjà à jour')
    default: return err(`git ${sub || ''} : commande inconnue ici. Essaie status, add, commit, log, branch, switch, merge, push.`)
  }
}
