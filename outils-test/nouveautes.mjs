// Contrôle la règle « pas plus de deux nouveautés par leçon ».   node outils-test/nouveautes.mjs [html]
// Pour chaque leçon : les mots du code qui apparaissent pour la première fois doivent être ceux annoncés dans `neuf`,
// et aucun exercice (même une fausse réponse) ne se sert d'un mot pas encore vu.
import { courses, lessonsOf } from '../src/content/index.js'
import { pool, findStep, more, AVANT } from '../src/content/drills.js'
import { readFileSync, writeFileSync } from 'fs'
import { notions, notionsPy, notionsSh, notionsYaml, notionsSql, notionsDocker, notionsReact } from './notions.mjs'

// Ce qu'une nouveauté annoncée recouvre, quand ce n'est pas le mot lui-même.
const COUVRE = {
  'la règle { }': ['<style>', '{ }'], body: ['sel body'], '<img src>': ['<img>', 'src'], class: ['class', '.nom'], 'for et id': ['for', 'id'],
  'display: flex': ['display', 'flex'], 'display: grid': ['grid', 'grid-template-columns'], 'display: none': ['none'], 'lien vers #nom': [],
  '--nom': ['--nom', ':root'], '#nom en CSS': ['#nom'], 'la plus précise gagne': [], '@keyframes': ['@keyframes', 'from', 'to'], animation: ['animation'],
  'scale()': ['transform', 'scale()'], 'rotate()': ['rotate()', 'deg'], transition: ['transition', 's'], 'container-type': ['container-type'], 'font-size': ['font-size', 'px'],
  '<html lang>': ['<html>', 'lang'], '<meta charset>': ['<meta>', 'charset'], '<meta viewport>': ['name', 'content'], '<link>': ['<link>', 'rel'],
  '%': ['%'], 'margin: auto': ['auto'], 'margin-top et margin-bottom': ['margin-top', 'margin-bottom'], 'text-wrap': ['text-wrap', 'balance'], 'object-fit': ['object-fit', 'cover'], overflow: ['overflow', 'hidden', 'auto'], 'url()': ['url()', 'background-image', 'background-size', 'cover'], '@font-face': ['@font-face', 'font-family', 'src', 'url()'], 'position: absolute': ['position', 'absolute'], 'top et right': ['top', 'right'], 'position: relative': ['relative'], 'left et bottom': ['left', 'bottom'], 'position: sticky': ['sticky'], 'position: fixed': ['fixed'], 'flex-wrap': ['flex-wrap', 'wrap'], 'grid-column': ['grid-column', 'span'],
  '<select>': ['<select>', '<option>'], 'type="radio"': ['type="radio"', 'name'], '<video>': ['<video>', 'poster'], ':nth-child()': [':nth-child()', 'nth-child()'], 'box-sizing': ['box-sizing', 'border-box'], '<svg>': ['<svg>', '<path>', 'viewBox', 'd', 'fill', 'width', 'height'], '<table>': ['<table>'], '::before': ['::before', 'content'], 'backdrop-filter': ['backdrop-filter', 'blur()'], 'le contraste': [], 'l’inspecteur': [], 'mettre en ligne': [], 'animation-timeline': ['animation-timeline', 'view()'],
  '<input>': ['<input>', 'type', 'type="text"'], 'prefers-reduced-motion': ['prefers-reduced-motion'], 'justify-content': ['justify-content', 'space-between'], border: ['border', 'solid'], 'min-height': ['min-height'],
}
// Tous les mots d'un bout de code HTML et CSS. Une balise, un attribut, un réglage, une condition, une fonction, une unité.
const PROPS = /(?<![\w-])(color|background|padding|margin|border-radius|border|font-size|display|gap|justify-content|align-items|flex-direction|grid-template-columns|aspect-ratio|min-height|min-width|max-width|opacity|transform|transition|animation|container-type|prefers-reduced-motion|[a-z]+(?:-[a-z]+)+|width|height|position|inset|top|left|bottom|right|overflow|content|cursor|outline)\s*(?=:(?!hover|active|checked|has|not))/g
export function tokens(code) {
  const T = new Set(), css = [...code.matchAll(/<style>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n') || (/^\s*</.test(code) ? '' : code), html = code.replace(/<style>[\s\S]*?<\/style>/g, (m) => (T.add('<style>'), ''))
  if (/<!doctype html>/.test(html)) T.add('<!doctype html>'); if (/<!--/.test(html)) T.add('<!-- -->'); if (/currentColor/.test(code)) T.add('currentColor')
  if (html !== css) for (const m of html.matchAll(/<([a-z]\w*)([^>]*)>/g)) { if (m[1] !== 'fin') T.add(`<${m[1]}>`); for (const a of m[2].matchAll(/([\w-]+)="([^"]*)"/g)) { T.add(a[1]); if (a[1] === 'type') T.add(`type="${a[2]}"`) } for (const m of html.matchAll(/<[a-z]\w*[^>]*\s(required|controls|popover)(?=[\s>])/g)) T.add(m[1]) }
  if (css) {
    if (/[{}]/.test(css)) T.add('{ }')
    for (const m of css.matchAll(PROPS)) T.add(m[1])
    for (const m of css.matchAll(/@[\w-]+/g)) T.add(m[0])
    for (const m of css.matchAll(/:(hover|active|checked|has|not|root|focus-visible|user-invalid|first-child|nth-child|popover-open)\b/g)) T.add(/has|not|nth/.test(m[1]) ? `:${m[1]}()` : ':' + m[1])
    for (const m of css.matchAll(/([a-z][\w-]*)\(/g)) if (!/^(has|not)$/.test(m[1])) T.add(m[1] + '()')
    for (const m of css.matchAll(/(?<![\w#-])-?[\d.]+(px|fr|vw|vh|deg|s|em|rem)\b/g)) T.add(m[1])
    if (/\d%/.test(css)) T.add('%')
    for (const m of css.matchAll(/\b(flex|grid|none|block|infinite|auto-fit|space-between|solid)(?=[\s;,)}])(?!-)/g)) T.add(m[1])
    for (const m of css.matchAll(/::(before|after)/g)) T.add('::' + m[1])
    for (const m of css.matchAll(/:\s*([^;{}]+)/g)) for (const w of m[1].matchAll(/(?<![\w-])(relative|absolute|sticky|fixed|auto|wrap|cover|hidden|border-box|balance|span)(?![\w-])/g)) T.add(w[1])
    if (/(?<![\w-])flex:\s*\d/.test(css)) T.add('flex: 1'); if (/(^|[\s}])\*\s*\{/.test(css)) T.add('*')
    if (/(^|[\s},])\.[a-z]/.test(css)) T.add('.nom'); if (/(^|[\s},])#[a-z][\w-]*\s*[{:]/.test(css)) T.add('#nom'); if (/&/.test(css)) T.add('&'); if (/--[a-z]/.test(css)) T.add('--nom')
    for (const m of css.matchAll(/(^|[\s},])(body|from|to)\s*\{/g)) T.add(m[2] === 'body' ? 'sel body' : m[2])
  }
  return T
}
const codesOf = (s) => [s.t === 'fill' ? '' : s.code, s.avant, s.start, s.sol, s.t === 'fill' ? s.a.reduce((c, a) => c.replace('___', () => a), s.code) : '', s.lines?.join('\n'), ...(s.t === 'match' ? s.pairs.map((p) => p[0]) : []), ...(s.t === 'choice' ? s.opts.filter((o) => /[<{:=]/.test(o) && !/ (veut|que|la) /.test(o)) : [])].filter((x) => typeof x === 'string' && x)
// Les mots nus proposés dans les étiquettes : seulement ceux qui existent vraiment.
const REELS = new Set('html head title meta link charset lang rel header footer main nav section article form label input button img a p h1 h2 ul li b div href src alt class id for type placeholder color background padding margin border border-radius font-size display flex grid gap justify-content align-items flex-direction column repeat minmax auto-fit clamp aspect-ratio min-height min-width max-width @media @container container-type var transition transform animation opacity @keyframes scale rotate :hover :active :checked :has :not span script fr vw vh body infinite'.split(' '))
const nu = (w) => { const t = w.replace(/^</, '').replace(/>$/, '').replace(/\($/, ''); return REELS.has(t) ? t : null }
const connait = (seen, t) => seen.has(t) || seen.has(`<${t}>`) || seen.has(t + '()') || (t === 'body' && seen.has('sel body')) || (t === 'column' && seen.has('flex-direction'))
let bad = 0
const say = (...x) => { bad++; console.log(...x) }
for (const c of courses.filter((c) => c.id === 'html' && (!process.argv[2] || c.id === process.argv[2]))) {
  const seen = new Set(['checked'])
  for (const l of lessonsOf(c)) {
    if (l.neuf.length > 2) say(l.id, 'plus de deux nouveautés')
    const infos = l.steps.filter((s) => s.t === 'info')
    if (l.neuf.length && infos.length < l.neuf.length) say(l.id, 'une nouveauté sans explication')
    const now = new Set(), fresh = new Set(l.neuf.flatMap((n) => COUVRE[n] || [n]))
    // Dans l'ordre des étapes : la première nouveauté, puis la deuxième.
    let k = -1; const taught = new Set(seen)
    for (const [i, s] of l.steps.entries()) {
      if (s.t === 'info') { k++; for (const t of l.neuf[k] ? COUVRE[l.neuf[k]] || [l.neuf[k]] : []) taught.add(t) }
      for (const code of codesOf(s)) for (const t of tokens(code)) { if (!taught.has(t) && !((s.t === 'info' || i < 2) && fresh.has(t))) say(`${l.id}#${i}`, s.t, 'mot pas encore vu :', t); if (!seen.has(t)) now.add(t) }
      for (const w of s.bank || []) { const t = nu(w); if (t && !connait(taught, t)) say(`${l.id}#${i}`, 'étiquette pas encore vue :', w) }
    }
    for (const t of fresh) if (!now.has(t) && !seen.has(t)) say(l.id, 'annoncé mais jamais montré :', t)
    fresh.forEach((t) => seen.add(t))
    for (const s of more(l.id)) for (const code of codesOf(s)) for (const t of tokens(code)) if (!seen.has(t)) say(`${l.id}#${s.key}`, 'mot pas encore vu :', t)
    const P = pool(l.id)
    for (const r of P.made) { const s = findStep(r); if (!s) { say(r, 'introuvable'); continue } for (const code of codesOf(s)) for (const t of tokens(code)) if (!seen.has(t)) say(r, 'mot pas encore vu :', t); for (const w of s.bank || []) { const t = nu(w); if (t && !connait(seen, t)) say(r, 'étiquette pas encore vue :', w) } }
    if (process.argv.includes('--liste')) console.log(l.id.padEnd(9), l.title.padEnd(36), l.neuf.join(' + ').padEnd(44), l.steps.length, '+', (l.plus || []).length, '+', P.made.length)
  }
  console.log(c.name, ':', lessonsOf(c).length, 'leçons,', bad, 'à revoir')
}
// Les cours de code : les notions sont lues dans la structure du code.
const MEME = { __proto__: null,
  // API, chapitre ajouté
  'AbortSignal.timeout': ['.timeout'], 'Promise.allSettled': ['Promise.allSettled'], 'répondre tout de suite': ['code 202'],
  // SQL et Docker, chapitres ajoutés
  'un tableau de liens': [], 'deux JOIN': [], 'PRIMARY KEY (a, b)': ['PRIMARY KEY (a, b)'], 'un index sur deux colonnes': [], 'new DatabaseSync': ['new', 'import'], 'db.exec': ['db.exec'], '.get( )': ['.get'], '.run( )': ['.run'], 'des routes sur la base': [], '404 grâce à changes': [], 'PRAGMA user_version': [], 'une liste d’étapes': [],
  'VACUUM INTO': ['VACUUM INTO', 'ATTACH'], 'essayer sa copie': ['PRAGMA'], 'le portier': [], reverse_proxy: ['command:'], 'healthcheck:': ['healthcheck:', 'test:', 'interval:', 'retries:'],
  // Node, chapitres ajoutés
  'décrire avec z.object': ['.object', '.string', '.number', '.boolean', 'import'], 'comparer avec .safeParse': ['.safeParse'], '.min et .max': ['.min', '.max'], 'result.data': [], 'une fonction qui fabrique un contrôle': [], 'req.body remplacé': [], 'le Router dans son fichier': [], 'séparer les données des routes': [], 'express.static': ['express.static'], cors: ['res.get'],
  'request(app)': [], 'comparer la réponse': ['express.json'], '.send': ['.send'], scryptSync: ['.toString'], 'le sel': [], 'req.cookies': [], 'text/event-stream': ['res.set'], WebSocketServer: ['new', '.on', '.send'], '"message"': [], 'wss.clients': [], '"close"': ['.close'], multer: ['.single'], 'req.file': [], '"scripts"': [], 'process.env.PORT': [], helmet: ['res.get'], 'le journal': [], 'une adresse de santé': [], '"SIGTERM"': ['process.on', 'process.emit'],
  // Terminal, chapitres ajoutés
  'les cinq repères': [], 'envoyer une branche': [], 'la demande de fusion': [], '<<<<<<< et >>>>>>>': [], 'terminer la fusion': [],
  // Python, chapitres ajoutés
  Counter: ['Counter', 'from … import', '.most_common'], date: ['date', '.weekday'], Path: ['Path'], '.read_text': ['.read_text', '.write_text', '.exists'], 'csv.writer': ['csv.writer', '.writerow'], 'from … import': [], 'python -m venv': ['python', 'source'], 'pip install': ['pip', 'cat', '>'], '{n}': [], 'requests.get': ['requests.get'], 'async def': ['async def'], await: ['await', '.sleep'], '@app.post': ['@app.post'], BaseModel: ['BaseModel'],
  // TypeScript, chapitres ajoutés
  'querySelector<…>': ['document.querySelector', '.value'], 'export type': ['export'], 'une réponse inconnue': ['fetch', '.json'], 'demander<T>': [], Event: ['Event', '.click'], '.safeParse': ['.safeParse', '.min'], 'z.object': ['.object', '.string', '.number', '.boolean', '.array', 'import'], '@types': [], '.d.ts': [], 'e.target': ['.target', '.addEventListener'],
  // JavaScript, chapitres ajoutés
  switch: ['switch'], 'localStorage.getItem': ['localStorage.getItem', 'null'], export: ['export'], '"input"': [], 'fetch( )': ['fetch'], 'method: "POST"': [], import: ['import'], 'export default': [], 'new Date': ['Date'], '.getFullYear': ['.getFullYear', '.getMonth', '.getDate'], 'lire l’erreur': [], 'suivre les valeurs': ['{ titre }'], 'les cas limites': [], '.test': ['.test', '/ /'], '\\d et +': [], 'les parenthèses du motif': [],
  getContext: ['.getContext', '.fillText'], '.fillRect': ['.fillRect'], requestAnimationFrame: ['requestAnimationFrame', '.clearRect'], '"keydown"': ['document.addEventListener'], 'une grille': [], 'les murs': [], 'Math.max et Math.min': ['Math.max', 'Math.min'], 'à qui le tour': [], 'les points d’action': [], 'la recherche en vagues': ['continue'],
  'la virgule': [], paramètre: [], 'class et new': ['class', 'new'], 'fonction rendue': [], 'compter avec .reduce': [], mémoriser: [], 'try … catch': ['try', 'catch'], 'throw new Error': ['throw', 'Error'], 'new Promise': ['Promise'], 'Map et .set': ['Map', '.set', '.size'],
  'Object.entries + [a, b]': ['Object.entries', '[a, b]'], '.replace': ['.replace'], '.append': ['.append', 'document.createElement'], '.classList': ['.classList', '.add'], 'const { }': ['const { }'],
  '{ nom }': ['{ titre }'], 'express( )': ['express', 'import'], ':id': [], 'req.params': ['.params'], 'req.query': ['.query'], 'res.status': ['res.status', 'code 200', 'code 500'], 'code 503': ['code 503'], 'req.body': ['.body'], 'res.sendStatus': ['res.sendStatus', 'code 204'],
  'next( )': [], 'app.use("/api", …)': [], 'un contrôle dans une route': [], 'req.headers': ['.headers'], 'process.env': ['.env'], 'le fichier .env': [], fetch: ['fetch', '.ok'], '.json( )': ['.json'], 'les notes d’un fetch': [], '(err, req, res, next)': [], 'le dernier app.use': [],
  'le jeton': [], Bearer: [], 'le carnet des badges': [], 'le mot de passe transformé': [], 'le rôle': [], 'brancher un Router': [],
  "WHERE … =": ['='], 'services:': ['services:', 'clé: valeur'], ':ro': [], 'le nom de la boîte': [], 'db.prepare': ['db.prepare', '.all'], '?': [],
  'r.json( )': ['.json'], 'r.ok': ['.ok'], '.match': ['.match'], 'r.text( )': ['.text'], 'new Set': ['Set'], '.add et .delete': ['.add', '.delete'], '.get( )': ['.get'], 'q.set': ['.set'], 'un nombre d’essais': ['break'],
  'un conflit': [], 'runs-on:': ['runs-on:', 'jobs:'], 'run:': ['run:', 'steps:'],
  'try … except': ['try'], '.endswith': ['.endswith', 'True'], 'for ligne in f': [], 'descendre d’un étage': [],
  ': string': ['string'], ': number': ['number'], ': boolean': ['boolean'], type: ['type', 'type { }'], '|': ['|', '"valeur" en type'], 'string[]': ['type[]'], Record: ['Record<>'], '| undefined': ['undefined en type'], 'switch … case': ['switch'], '[A, B]': ['[type, type]'],
  'K extends': ['extends en type'], Pick: ['Pick<>'], Omit: ['Omit<>'], Partial: ['Partial<>'], Readonly: ['Readonly<>'], '"case" in x': ['in'], 'Promise<T>': ['Promise<>'], 'réussi ou raté': ['.ok'], 'typeof LISTE': ['typeof en type', '[number]'], 'T extends ? :': ['extends ? :'], 'renommer avec as': ['renommer avec as', 'Capitalize<>', '&'], true: ['true'],
}
// Les nouveautés du cours API qui sont des idées ou des adresses, pas des mots de JavaScript.
const IDEES = new Set(['la notice', 'les cases obligatoires', 'le total', 'une boucle de pages', 'attendre de plus en plus', 'un cache', 'une durée de vie', 'le webhook', 'KeepAlive', 'SessionsStart', 'API', 'requête', 'réponse', 'client', 'serveur', 'la machine et la porte', 'la route', '?', '&', 'JSON', 'Items', 'GET', 'POST', '200', '404 et 500', 'r.status', 'personne ne répond', 'la clé', '{ headers }', 'recursive=true', '{itemId}', 'une fonction pour demander', 'l’appareil', 'le jeton de Jellyfin', 'body', '/Users/AuthenticateByName', 'AccessToken', '( )', 'includeItemTypes', 'sortBy', 'les ticks', 'UserData', '/Images/Primary', 'startIndex', 'PlaybackInfo', 'TranscodingUrl', '/Sessions', 'PlayNow', '/Sessions/Playing', '/Progress', 'X-Api-Key', '/movie', '/rootfolder', '/qualityprofile', '/queue', 'le pourcentage', '/movie/lookup', 'monitored', 'Sonarr', '/calendar', '/indexer', '/search', '1e9', 'trop de demandes', 'plusieurs conditions dans .filter', 'Torznab', 'tracker', 'seeder', 'info_hash', 'le bencode', 's’annoncer', 'complete', 'Archive.org', 'une fiche vide', '/advancedsearch.php', 'fl[]', 'btih', 'magnet', 'tracker privé', 'le ratio', '/torrents/filter', 'attributes', 'passkey', '/v4/user', 'd.status', 'les dates en secondes', 'un formulaire', '/v4.1/magnet/status', 'statusCode', 'attendre un peu', 'une fonction qui s’appelle elle-même', '/v4/magnet/files', '/v4/link/unlock', 'une erreur avec un code'])
// React et l'appli : ce que recouvre chaque nouveauté annoncée. Une liste vide est une idée, sans mot à elle.
const REACT = { __proto__: null,
  // Appli, chapitres ajoutés
  '<Link href>': [], '[id].tsx': [], useLocalSearchParams: [], '<Stack>': ['options'], 'router.back( )': ['router.back', 'router.push'], '<Tabs>': [], 'router.replace( )': ['router.replace'],
  useEvent: [], '"timeUpdate"': [], '.seekBy( )': ['.seekBy'], 'une barre de progression': [], '.availableSubtitleTracks': [], '.subtitleTrack': [], '.audioTrack': [], allowsPictureInPicture: ['allowsPictureInPicture', 'startsPictureInPictureAutomatically', 'nativeControls'],
  BackHandler: ['.addEventListener', '.remove'], 'return true': [], 'une rangée par genre': [], '<TVFocusGuideView>': ['<TVFocusGuideView>', 'autoFocus'], 'la marge des bords': [], 'cacher les boutons': [],
  useSafeAreaInsets: ['style paddingTop', 'style paddingBottom'], useSharedValue: [], useAnimatedStyle: [], withTiming: [], withSpring: [], AsyncStorage: ['.setItem', '.getItem'], 'garder une liste': [], 'garder la dernière réponse': [], 'montrer la copie': [],
  requestPermissionsAsync: ['.requestPermissionsAsync'], scheduleNotificationAsync: ['.scheduleNotificationAsync'], 'un rappel par jour': [], 'annuler un rappel': ['.cancelScheduledNotificationAsync'],
  'npx expo start': [], 'npx expo install': [], 'le nom et l’icône': [], 'l’identifiant et la version': [], 'eas.json': [], 'eas build': ['npm install', 'eas', '--'], 'npx expo-doctor': [], 'la liste avant d’envoyer': [], 'un fichier par écran': [],
  // React, chapitres ajoutés
  'une fiche dans useState': ['...'], name: ['name', 'fiche[nom]'], 'une fiche d’erreurs': [], 'role="alert"': ['role'], 'action={…}': ['action', '.get'], useActionState: [],
  'un fichier par composant': [], 'le dossier du projet': [], 'type des réglages': ['type', 'type { }'], 'useState<T>': [], ReactNode: [], ChangeEvent: [],
  '<Routes> et <Route>': [], '<Link>': [], useParams: [], useNavigate: [], '<Outlet>': [], 'path="*"': [], useSearchParams: ['.get'], '<NavLink>': [],
  useQuery: ['new', '?.'], isPending: [], 'une valeur dans queryKey': [], isError: [], useMutation: ['.mutate'], invalidateQueries: ['.invalidateQueries'],
  'render et screen': ['.getByText', '.toBeInTheDocument'], getByRole: ['.getByRole', '.queryByText', '.toBe'], 'user.click et user.type': ['.click'], 'vi.fn': ['.fn', '.type', '.getByLabelText', '.toHaveBeenCalledWith', '.toHaveBeenCalledTimes'],
  'une barrière d’erreur': ['class', 'extends', 'static'], 'lazy et Suspense': [], memo: [], useMemo: ['useMemo'], 'les classes de Tailwind': [], 'hover: et md:': [],
  'un composant': [], '<Carte />': ['<Brique />'], 'une seule boîte': [], 'les réglages': ['réglages'], '{5} en réglage': ['{5}'], '<style> dans React': ['<style>'],
  'donner la fonction, pas l’appeler': [], 'key': ['key'], 'onChange': ['onChange', '.target', '.value'], 'calculer avant le return': [], 'une nouvelle liste': ['une liste dans useState'], 'enlever avec .filter': [],
  '[ ] : une seule fois': ['[ ] à la fin'], '[n] : à chaque changement': ['[n]'], '.json( )': ['.json'], 'r.ok': ['.ok'], 'un return avant l’autre': [], 'oublier une vieille réponse': [], fetch: ['fetch', '{ titre }'],
  useRef: ['useRef', 'ref', '.focus'], 'toujours dans le même ordre': [], 'demander dans un hook': [], 'recharger avec un compteur': [],
  style: ['style'], 'des nombres sans px': [], "flexDirection: 'row'": ['style flexDirection'], 'écarter avec justifyContent': [], 'flex: 1': ['style flex'], centrer: [],
  '<TextInput>': ['<TextInput>', 'style borderWidth'], '<FlatList>': ['<FlatList>', 'data', 'keyExtractor'], setItemAsync: ['SecureStore.setItemAsync', '.setItemAsync'], getItemAsync: ['SecureStore.getItemAsync', '.getItemAsync'], deleteItemAsync: ['SecureStore.deleteItemAsync', '.deleteItemAsync'],
  'l’adresse de la maison': [], 401: [], '<Image>': ['<Image>', 'source'], 'width et height': ['style width', 'style height'], 'un bouton Réessayer': [], '<VideoView>': ['<VideoView>', 'player'], '.play( ) et .pause( )': ['.play', '.pause'], 'démarrer tout seul': ['préparer le lecteur'], 'envoyer la position': [],
  'le focus': [], 'un style qui change': [], 'transform: scale': ['style transform'], '{...info}': ['{...fiche}'],
  createContext: ['createContext', '.Provider'], 'l’état dans le parent': [], 'une action en réglage': [], 'un état pour l’écran ouvert': [], 'null pour revenir': [], preventDefault: ['.preventDefault'], 'method: "POST"': ['method'], 'JSON.stringify': ['JSON.stringify'], 'une fonction api( )': [],
}
const texte = (s) => s.lang === 'sh' && s.t === 'info' && /^npx/.test(s.code) ? [] : [s.code, Array.isArray(s.avant) ? s.avant[0] : s.avant, s.start, [].concat(s.sol ?? []).join('\n'), s.lines?.join('\n')].filter((x) => typeof x === 'string' && x)
const plein = (s) => (s.t === 'fill' ? { ...s, code: s.a.reduce((c, a) => c.replace('___', () => a), s.code) } : s)
// Les lignes qui préparent le serveur sont données partout : elles ne comptent pas dans les exercices.
const lire = (code, lang, s) => (s?.t !== 'info' && code.includes('app.use(express.json())\n') ? lire(code.replace('app.use(express.json())\n', ''), lang, s) : lang === 'sh' ? notionsSh(code) : lang === 'yaml' ? notionsYaml(code) : lang === 'sql' ? notionsSql(code) : lang === 'docker' ? notionsDocker(code) : lang === 'json' ? new Set([...code.matchAll(/"(strict|include|noEmit|noUncheckedIndexedAccess)"/g)].map((m) => m[0])) : lang === 'react' ? notionsReact(code) : lang === 'py' ? notionsPy(code, typeof s?.sol === 'string' ? s.sol : '') : lang === 'html' ? notions([...code.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join('\n')) : notions(code, lang, typeof s?.sol === 'string' ? s.sol : ''))
// --nettoyer : retire de drills2.json les exercices fabriqués qui se servent d'un mot pas encore vu.
const sus = {}, jeter = new Set()
for (const c of courses.filter((c) => c.id !== 'html' && c.chapters[0].lessons[0].neuf)) {
  const seen = sus[c.id] = new Set(c.id === 'data' ? [...sus.node, ...sus.term].filter((x) => !/^docker/.test(x)) : c.id === 'react' ? sus.ts : AVANT[c.id] ? sus[AVANT[c.id]] : []), only = !process.argv[2] || c.id === process.argv[2], from = bad
  // Les réglages de style vus en CSS : seul leur nom change (backgroundColor).
  if (c.id === 'app') for (const k of 'color backgroundColor fontSize padding margin borderRadius gap justifyContent alignItems aspectRatio opacity'.split(' ')) seen.add('style ' + k)
  for (const l of lessonsOf(c)) {
    const couvre = (n) => c.lang === 'react' && REACT[n] ? REACT[n] : ((c.lang === 'py' && /^\.(append|replace)$/.test(n)) || (c.lang === 'sh' && n === '|') ? [n] : c.id === 'api' && IDEES.has(n) ? [] : c.id === 'api' && /^(fetch|\.append)$/.test(n) ? [n] : MEME[n] || [n]), tell = (...x) => only && say(...x), fresh = new Set(l.neuf.flatMap(couvre)), shown = new Set()
    if (l.neuf.length > 2) tell(l.id, 'plus de deux nouveautés')
    if (l.steps.filter((s) => s.t === 'info').length < l.neuf.length) tell(l.id, 'une nouveauté sans explication')
    let k = -1; const taught = new Set(seen)
    for (const [i, s] of l.steps.entries()) {
      if (s.t === 'info') { k++; for (const t of l.neuf[k] ? couvre(l.neuf[k]) : []) taught.add(t) }
      for (const t of fresh) if (s.t === 'info' && s.out?.includes(t)) shown.add(t)
      for (const code of texte(plein(s))) for (const t of lire(code, s.lang || c.lang, s)) { shown.add(t); if (s.t === 'info' && fresh.has(t)) taught.add(t); if (!taught.has(t)) tell(`${l.id}#${i}`, s.t, s.was || '', 'pas encore vu :', t) }
    }
    for (const t of fresh) { if (!shown.has(t)) tell(l.id, 'annoncé mais jamais montré :', t); if (seen.has(t) && !AVANT[c.id] && c.id !== 'data') tell(l.id, 'annoncé deux fois :', t); seen.add(t) }
    for (const s of more(l.id)) for (const code of texte(plein(s))) for (const t of lire(code, s.lang, s)) if (!seen.has(t)) tell(`${l.id}#${s.key}`, s.was || '', 'pas encore vu :', t)
    const P = pool(l.id)
    for (const r of P.made) { const s = findStep(r); if (!s) { tell(r, 'introuvable'); continue } for (const code of texte(plein(s))) for (const t of lire(code, s.lang, s)) if (!seen.has(t)) { if (process.argv.includes('--nettoyer')) jeter.add(r); else tell(r, 'pas encore vu :', t) } }
    if (only && process.argv.includes('--liste')) console.log(l.id.padEnd(9), l.title.padEnd(36), l.neuf.join(' + ').padEnd(44), l.steps.length, '+', (l.plus || []).length, '+', P.made.length)
  }
  if (only) console.log(c.name, ':', lessonsOf(c).length, 'leçons,', bad - from, 'à revoir')
}
if (jeter.size) {
  const file = new URL('../src/content/drills2.json', import.meta.url), all = JSON.parse(readFileSync(file))
  for (const r of jeter) { const [id, k] = r.split('#'); all[id] = all[id].filter((m) => m.k !== k) }
  writeFileSync(file, JSON.stringify(all)); console.log(jeter.size, 'exercices retirés')
}
// Les cours pas encore découpés : combien de mots nouveaux par leçon ?
if (process.argv.includes('--reste')) {
  const { codeWords } = await import('../src/content/lexique.js')
  for (const c of courses.filter((c) => !c.chapters[0].lessons[0].neuf)) {
    const seen = new Set(), n = lessonsOf(c).map((l) => { const w = l.steps.flatMap((s) => codeWords([s.code, s.sol && [].concat(s.sol).join('\n')].filter(Boolean).join('\n'), s.t === 'term' ? 'sh' : s.lang || c.lang)).map((x) => x.k).filter((k) => !seen.has(k)); const u = [...new Set(w)]; u.forEach((k) => seen.add(k)); return [l.id, u.length] })
    console.log(c.name.padEnd(28), n.filter(([, k]) => k > 2).length, 'leçons sur', n.length, 'ont plus de deux nouveautés. Total', n.reduce((a, [, k]) => a + k, 0), '| max', Math.max(...n.map((x) => x[1])))
  }
}
process.exitCode = bad ? 1 : 0
