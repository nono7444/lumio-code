// Exercice « remettre dans l'ordre » : quand la réponse marche avec un autre ordre que celui du cours,
// dit pourquoi elle est juste aussi, et pourquoi le cours range les lignes autrement.
// Le code est vu comme des boîtes : une ligne qui ouvre, ce qu'elle contient, la ligne qui ferme.
// Changer l'ordre dans une même boîte peut être juste. Sortir une ligne de sa boîte ne l'est jamais.

const pad = (l) => l.length - l.trimStart().length
const SUITE = /^([}\])]|<\/|(else|elif|except|finally)\b)/
const tick = (x) => '`' + x + '`'

function boxes(lines, parent = null) {
  const out = []
  let i = 0
  while (i < lines.length) {
    const own = pad(lines[i]), u = { parent, parts: [] }
    do {
      const deco = lines[i].trim()[0] === '@'
      const part = { line: lines[i++], body: [] }
      const from = i
      while (i < lines.length && pad(lines[i]) > own) i++
      part.body = boxes(lines.slice(from, i), u)
      u.parts.push(part)
      if (!deco && !(i < lines.length && pad(lines[i]) === own && SUITE.test(lines[i].trim()))) break
    } while (i < lines.length && pad(lines[i]) === own)
    out.push(u)
  }
  return out
}
const flat = (us) => us.flatMap((u) => u.parts.flatMap((p) => [p.line, ...flat(p.body)]))
const textOf = (u) => flat([u]).join('\n')

// Les couples échangés à l'intérieur d'une même boîte, ou null si une ligne a changé de boîte.
function swaps(units, seq) {
  if (!units.length) return seq.length ? null : []
  const search = (left, rest, placed, inner) => {
    if (!left.length) return rest.length ? null : [...inner, ...placed.flatMap((b, i) => placed.slice(i + 1).filter((a) => units.indexOf(a) < units.indexOf(b)).map((a) => ({ a, b, gap: units.indexOf(b) - units.indexOf(a) })))]
    for (const u of left) {
      let at = 0, sub = []
      for (const p of u.parts) {
        const n = flat(p.body).length, got = rest[at] === p.line ? swaps(p.body, rest.slice(at + 1, at + 1 + n)) : null
        if (!got) { sub = null; break }
        sub.push(...got); at += 1 + n
      }
      const r = sub && search(left.filter((x) => x !== u), rest.slice(at), [...placed, u], [...inner, ...sub])
      if (r) return r
    }
    return null
  }
  return search(units, seq, [], [])
}

const head = (u) => u.parts[0].line.trim()
const defined = (u) => {
  const h = head(u).replace(/^export (default )?/, '')
  const m = /^(?:const|let|var) \{([^}]*)\}/.exec(h) || /^(?:const|let|var|(?:async )?function|class|type|interface|import|def|async def)\s+([\w$]+)/.exec(h) || /^([a-z_]\w*)\s*=[^=]/.exec(h)
  return m ? m[1].split(',').map((x) => x.split(':').pop().trim()).filter(Boolean) : []
}
const uses = (u, name) => new RegExp(`(^|[^\\w$.])${name.replace(/\$/g, '\\$')}(?![\\w$]|\\??:)`).test(textOf(u))
const isFn = (u) => /^(async )?function\b/.test(head(u)), isType = (u) => /^(type|interface)\b/.test(head(u))
const isMake = (u) => /^(const|let|var)\b/.test(head(u)) || /^[a-z_]\w*\s*=[^=]/.test(head(u))
const isShow = (u) => /^(console\.log|print)\(/.test(head(u)), isWait = (u) => /^await attendre\(/.test(head(u))
// Le petit nom d'une ligne dans une phrase.
const nick = (u, lang) => {
  const h = head(u), d = defined(u), part = u.parent && /^class\b/.test(head(u.parent)) && /^(?:get |set |async )?(#?\w+)/.exec(h)
  if (part) return tick(part[1])
  if (lang === 'html') { const t = /^<(\w+(?: (?:id|for)="[^"]*")?)/.exec(h); return tick(t ? `<${t[1]}>` : /^[\w-]+:/.test(h) ? h.split(':')[0] : h.replace(/\s*\{.*/, '')) }
  if (d.length && ['js', 'ts', 'py'].includes(lang)) return tick(d[0])
  const field = /^["']?([#\w./-]+)["']?\??:/.exec(h)
  if (field) return tick(field[1])
  if (lang === 'sql') return tick(h.split(' ')[0])
  return tick(h.length > 46 ? h.slice(0, 44) + '…' : h.replace(/[,{]\s*$/, '').trim())
}

const CSS = [[/^(display|flex|grid)/, 'le rangement'], [/^(color|background)/, 'les couleurs'], [/^(font|text|line)/, 'le texte'], [/./, 'les espaces et les coins']]
const cssKind = (u) => CSS.find(([r]) => r.test(head(u)))[1]

// a vient avant b dans le cours, l'élève a mis b avant a.
// ok : pourquoi c'est juste. mais : pourquoi le cours fait autrement. non : juste en apparence, à refuser.
function explain(a, b, lang) {
  const A = nick(a, lang), B = nick(b, lang), ha = head(a), hb = head(b), box = a.parent ? head(a.parent) : ''
  if (lang === 'html') {
    if (/^<style/.test(ha)) return { k: 'style', ok: `Le navigateur lit toute la page. Il applique le style à ${B}, même si le style est écrit plus bas.`, mais: `On met ${A} en haut pour que la page ait ses couleurs dès le début. Sinon, sur une page lente, on peut la voir sans style un court instant.` }
    if (ha[0] === '<' && /^<li/.test(ha)) return { k: 'li', ok: 'Tes lignes sont toutes dans la liste. Une liste accepte ses lignes dans n’importe quel ordre.', mais: 'L’écran suit ton code, de haut en bas. La liste s’affiche donc dans ton ordre, pas dans celui du cours.' }
    // Deux balises du même nom : on les distingue par leur texte.
    const words = (h) => h.replace(/<[^>]*>/g, '').trim(), [EA, EB] = A === B && words(ha) && words(hb) ? [`« ${words(ha)} »`, `« ${words(hb)} »`] : [A, B]
    if (ha[0] === '<') return { k: 'el', ok: 'Tous les morceaux demandés sont là, et chacun est bien fermé.', mais: `L’écran suit ton code, de haut en bas. Avec ton ordre, ${EB} arrive avant ${EA}. Le cours fait l’inverse, comme dans la demande.` }
    if (/\{/.test(ha)) return /:has\(/.test(hb)
      ? { k: 'has', ok: 'La règle avec `:has()` est plus précise que l’autre. C’est la plus précise qui gagne, même écrite en premier.', mais: 'On écrit d’abord la règle pour tous les cas, puis l’exception. C’est plus facile à relire.' }
      : { k: 'rule', ok: `${A} et ${B} sont deux règles séparées. Ici, elles ne se gênent pas.`, mais: 'Quand deux règles se contredisent à force égale, la dernière écrite gagne. Garder l’ordre du cours évite cette surprise.' }
    // L'habitude (rangement, couleurs, texte, espaces) ne se cite que si la solution la suit. Sinon, le cours suit juste la demande.
    const rank = (u) => CSS.findIndex(([r]) => r.test(head(u))), usual = rank(a) < rank(b), ka = cssKind(a), kb = usual ? cssKind(b) : ka
    return { k: 'css', ok: `${A} et ${B} sont deux réglages séparés, entre les mêmes { }. C’est comme cocher deux cases sur une fiche : le navigateur les lit toutes, puis applique tout ensemble.`,
      mais: `Pour le navigateur, les deux ordres se valent. C’est une habitude pour bien se relire : ${/^display/.test(ha) ? `${A} choisit le rangement, et les réglages viennent après.` : ka !== kb ? `d’abord ${ka}, puis ${kb}.` : `ici, le cours suit la demande, ${A} puis ${B}.`}` }
  }
  if (lang === 'sql') return { k: 'col', ok: `${A} et ${B} sont deux colonnes du même tableau. Chacune a son nom, donc la base les retrouve sans regarder leur place.`, mais: 'Tes colonnes seront juste rangées autrement dans le tableau. Le cours suit l’ordre de la demande, pour ne rien oublier.' }
  if (lang === 'yaml') return { k: 'yaml', ok: `${A} et ${B} sont deux réglages du même service. Docker les retrouve par leur nom, pas par leur place.`, mais: 'C’est une habitude : on dit d’abord quel programme lancer, puis comment le régler. Tous tes fichiers se lisent alors pareil.' }
  if (lang === 'sh') {
    const sw = /^git switch/, ci = /^git commit/
    if ((sw.test(ha) && ci.test(hb)) || (ci.test(ha) && sw.test(hb))) return { k: 'branch', non: 'Le fichier final est là, mais la photo `git commit` est prise dans la mauvaise branche. Il faut entrer dans la branche, prendre la photo, puis en sortir.' }
    if (/^git (switch|init)/.test(ha)) return { k: 'git', ok: `${B} prépare seulement un fichier. Tu lances bien ${A} avant de prendre la photo \`git commit\`, donc tout est enregistré au bon endroit.`, mais: 'On se place d’abord au bon endroit, puis on travaille. Comme ça, on ne risque pas d’enregistrer ailleurs par erreur.' }
    return { k: 'sh', ok: 'Ces deux commandes ne touchent pas le même fichier. Aucune n’attend l’autre.', mais: 'Le cours suit l’ordre de la demande. Tu peux alors cocher chaque étape au fur et à mesure.' }
  }
  if (/^return\b/.test(hb)) return { k: 'dead', non: `Le résultat a l’air bon, mais c’est un coup de chance. Après ${tick('return')}, la fonction s’arrête. La ligne ${A}, écrite plus bas, ne sera jamais lue.` }
  const early = isShow(b) && [...new Set(hb.match(/[a-zA-Z_$][\w$]*/g))].find((n) => new RegExp(`(^|[^\\w$.])${n.replace(/\$/g, '\\$')}(\\.push\\(|\\[[^\\]]*\\]\\s*=[^=]|\\+\\+|\\s*[-+*/]?=[^=>])`, 'm').test(textOf(a)))
  if (early) return { k: 'early', non: `Tu affiches ${tick(early)} trop tôt. À ce moment-là, le calcul n’est pas fini. Il faut calculer, puis afficher.` }
  if (isWait(a) || isWait(b)) return { k: 'wait', ok: 'L’écran affiche les mêmes textes, dans le même ordre.', mais: isWait(a) ? 'Le moment change. Ici, le message s’affiche avant la pause. Dans le cours, on attend d’abord, puis on affiche.' : 'Le moment change. Ici, le message s’affiche après la pause. Dans le cours, il s’affiche tout de suite, pour prévenir pendant l’attente.' }
  if (/^\|/.test(ha)) return { k: 'union', ok: 'Ce sont des choix possibles, comme sur un menu. L’ordre du menu ne change pas ce qu’on peut commander.', mais: 'Pour l’ordinateur, les deux ordres se valent. Le cours les range dans l’ordre où on les raconterait.' }
  if (/^&&/.test(ha)) return { k: 'and', ok: 'Ce sont des vérifications reliées par `&&`. Elles doivent toutes être vraies, donc leur ordre ne change pas la réponse.', mais: 'Le cours vérifie dans l’ordre de la fiche. C’est plus facile de voir s’il en manque une.' }
  if (/^class\b/.test(box)) return { k: 'class', ok: `${A} et ${B} sont deux morceaux du même modèle. L’ordinateur lit le modèle en entier avant de s’en servir.`, mais: /\(/.test(ha) ? 'Pour l’ordinateur, les deux ordres se valent. Le cours écrit d’abord ce qui remplit l’objet, puis ce qui le lit.' : 'On écrit d’abord ce que l’objet garde en mémoire, puis ce qu’il sait faire. C’est plus facile à relire.' }
  if (/^\{/.test(ha)) return { k: 'item', ok: 'Tous les éléments sont dans la liste, et le résultat demandé ici ne dépend pas de leur place.', mais: 'Une liste garde l’ordre où tu écris. Si on demandait « le premier », ta réponse serait différente de celle du cours.' }
  if (!isMake(a) && !isMake(b) && /^["'#]?[\w/"'-]+\??:/.test(ha) && /^["'#]?[\w/"'-]+\??:/.test(hb)) return { k: 'field', ok: `${A} et ${B} sont deux lignes de la même fiche. L’ordinateur les retrouve par leur nom, pas par leur place.`, mais: 'Pour l’ordinateur, les deux ordres se valent. Le cours garde toujours le même ordre, pour que toutes les fiches se ressemblent.' }
  if (/^app\.|\.get\(/.test(ha) || /^app\.|\.get\(/.test(hb)) {
    if (/\.listen\(/.test(hb)) return { k: 'listen', ok: 'Le serveur s’allume, puis il finit de lire tes lignes. Tout est prêt avant l’arrivée du premier visiteur.', mais: 'On prépare le magasin, puis on ouvre la porte. `listen` se met donc à la fin : personne n’arrive avant que tout soit prêt.' }
    if (/express\.json/.test(ha) && !defined(b).length) return { k: 'json', ok: 'Ici, aucune ligne ne lit ce que le visiteur envoie. `express.json()` peut donc arriver plus tard.', mais: '`express.json()` ouvre les colis reçus. Express suit tes lignes de haut en bas : pour une page qui reçoit des données, le colis doit être ouvert avant.' }
    if (!defined(a).length && !defined(b).length && /\.get\(/.test(ha) && /\.get\(/.test(hb)) return { k: 'route', ok: 'Ce sont deux adresses différentes. Le serveur ouvre celle que le visiteur demande, peu importe laquelle est écrite en premier.', mais: 'Le cours suit l’ordre de la demande. Fais attention quand deux adresses se ressemblent : la première écrite gagne.' }
  }
  const link = defined(a).find((n) => uses(b, n))
  if (isFn(a) && (link || !defined(b).length)) return { k: 'fn', ok: `${A} est écrite plus bas que la ligne qui s’en sert, et ça marche. JavaScript repère toutes les \`function\` du fichier avant de lancer le reste.`, mais: 'On fabrique l’outil, puis on s’en sert : c’est plus facile à lire. Et avec une boîte `const`, se servir avant de créer fait une erreur.' }
  if (isType(a)) return { k: 'type', ok: `${A} est un modèle. TypeScript lit tous les modèles avant de vérifier le code, donc sa place ne change rien.`, mais: 'On montre d’abord le modèle, puis ce qui le suit. Celui qui lit sait alors à quoi s’attendre.' }
  if (link) return { k: 'later', ok: `Au moment où l’ordinateur se sert vraiment de ${tick(link)}, tout est déjà prêt.`, mais: `Le cours prépare ${tick(link)} d’abord, puis s’en sert. On n’a pas à chercher plus bas d’où ça vient.` }
  if (isShow(a) || isShow(b)) return { k: 'show', ok: `Ces deux lignes ne se servent pas l’une de l’autre. L’écran affiche donc la même chose.`, mais: 'Le cours finit une petite étape avant de commencer la suivante. C’est plus facile à suivre.' }
  if (defined(a).length && defined(b).length) return { k: 'make', ok: `${A} et ${B} sont séparés, comme deux ingrédients d’une recette. Pour préparer l’un, on n’a pas besoin de l’autre. Les deux sont prêts quand on s’en sert.`, mais: `Pour l’ordinateur, les deux ordres se valent. Le cours prépare ${A}, puis ${B}, pour lire les choses dans l’ordre où on en parle.` }
  return { k: 'free', ok: 'Ces lignes ne se servent pas l’une de l’autre. Le résultat est donc le même.', mais: 'Le cours fait une chose après l’autre, dans l’ordre de la demande. C’est plus facile à relire.' }
}

// La ligne sortie de sa boîte, quand le résultat n'est bon que par chance.
function lost(units, seq) {
  const at = (l) => seq.indexOf(l), short = (l) => tick(l.trim().length > 50 ? l.trim().slice(0, 48) + '…' : l.trim())
  const all = (us) => us.flatMap((u) => [u, ...u.parts.flatMap((p) => all(p.body))])
  const once = (l) => seq.indexOf(l) === seq.lastIndexOf(l)
  for (const u of all(units)) for (const [i, p] of u.parts.entries()) {
    const end = u.parts[i + 1]?.line, inside = flat(p.body)
    if (!once(p.line)) continue
    const endAt = end ? seq.indexOf(end, at(p.line) + 1) : -1
    for (const l of inside) if (once(l) && (at(l) < at(p.line) || (end && at(l) > endAt))) return `La ligne ${short(l)} n’est plus à sa place. Elle doit rester ${end ? `entre ${short(p.line)} et ${short(end)}` : `sous ${short(p.line)}`}.`
    const stop = end ? endAt : Math.max(at(p.line), ...inside.map(at))
    const extra = seq.slice(at(p.line) + 1, Math.max(stop, 0)).find((l) => !inside.includes(l))
    if (extra) return `La ligne ${short(extra)} est rentrée à l’intérieur de ${short(p.line)}. Elle doit rester dehors.`
  }
  return 'Une ligne n’est plus dans le bon groupe. Regarde ce qui s’ouvre et ce qui se ferme.'
}

// lines : l'ordre du cours. mine : un autre ordre, qui donne le bon résultat.
export function otherOrder(lines, mine, lang) {
  const units = boxes(lines), found = swaps(units, mine)
  if (!found) return { no: `Le résultat a l’air bon, mais c’est un coup de chance. ${lost(units, mine)}` }
  const all = found.sort((x, y) => x.gap - y.gap).map(({ a, b }) => explain(a, b, lang)), no = all.find((x) => x.non)
  if (no) return { no: no.non }
  const why = all.filter((x, i) => all.findIndex((y) => y.k === x.k) === i).slice(0, 2)
  return { ok: why.map((x) => x.ok), mais: why.map((x) => x.mais) }
}
