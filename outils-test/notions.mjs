// Les notions présentes dans un bout de code, lues dans sa structure et pas au hasard des lettres. Sert à nouveautes.mjs.
import tsc from 'typescript'
const K = tsc.SyntaxKind
// Les infos toutes faites de JavaScript. Les autres (film.titre) sont celles que Norman écrit lui-même : « le point ».
const PROPS = new Set('length textContent classList message status ok script_ body params query headers env value target size innerHTML dataset key'.split(' '))
const GLOBAUX = new Set('Object Math Array JSON Promise Date document console crypto process app express router res req db Number String localStorage assert'.split(' '))
const mot = { [K.StringKeyword]: 'string', [K.NumberKeyword]: 'number', [K.BooleanKeyword]: 'boolean', [K.AnyKeyword]: 'any', [K.UnknownKeyword]: 'unknown', [K.NeverKeyword]: 'never', [K.VoidKeyword]: 'void' }
export function notions(code, lang = 'js', avec = '') {
  const T = new Set(), src = tsc.createSourceFile('a.tsx', code, tsc.ScriptTarget.Latest, true, lang === 'ts' ? tsc.ScriptKind.TS : tsc.ScriptKind.TSX), add = (x) => T.add(x)
  const num = (e) => tsc.isNumericLiteral(e) || tsc.isPrefixUnaryExpression(e) || (tsc.isBinaryExpression(e) && /[-+%]/.test(e.operatorToken.getText())) || (tsc.isIdentifier(e) && /^(i|j|k|n|position)$/.test(e.text))
  // Les actions écrites dans ce code (parler() d'un moule) ne sont pas des mots à apprendre.
  const miens = new Set()
  const own = (n) => { if ((tsc.isMethodDeclaration(n) || tsc.isPropertyAssignment(n) || tsc.isMethodSignature(n) || tsc.isPropertySignature(n)) && n.name.text) miens.add(n.name.text); tsc.forEachChild(n, own) }
  own(src); own(tsc.createSourceFile('b.tsx', avec, tsc.ScriptTarget.Latest, true, tsc.ScriptKind.TS))
  const visit = (n) => {
    switch (n.kind) {
      case K.VariableDeclarationList: add(n.flags & tsc.NodeFlags.Const ? 'const' : n.flags & tsc.NodeFlags.Let ? 'let' : 'var'); break
      case K.BinaryExpression: { const o = n.operatorToken.getText(); if (o !== ',') add(o === '=' ? (tsc.isIdentifier(n.left) ? 'let' : 'changer une info') : o); break }
      case K.PostfixUnaryExpression: case K.PrefixUnaryExpression: { const o = tsc.tokenToString(n.operator); if (o !== '-') add(o); break }
      case K.TemplateExpression: case K.NoSubstitutionTemplateLiteral: add('${ }'); break
      case K.IfStatement: add(n.parent.kind === K.IfStatement && n.parent.elseStatement === n ? 'else if' : 'if'); if (n.elseStatement && n.elseStatement.kind !== K.IfStatement) add('else'); break
      case K.ConditionalExpression: add('? :'); break
      case K.TrueKeyword: case K.FalseKeyword: if (n.parent.kind !== K.LiteralType) add('true'); break
      case K.NullKeyword: add('null'); break
      case K.Identifier: if (n.text === "undefined") add("undefined"); break
      case K.ArrayLiteralExpression: add('[ ]'); break
      case K.ElementAccessExpression: add(num(n.argumentExpression) ? '[0]' : 'fiche[nom]'); if (n.questionDotToken) add('?.'); break
      case K.CallExpression: {
        const e = n.expression
        if (tsc.isPropertyAccessExpression(e)) { const o = e.expression.getText(), voie = /^(get|post|patch|delete|use)$/.test(e.name.text) && /^['"]\//.test(n.arguments[0]?.getText() || ''); if (voie) add('app.' + e.name.text); else if (e.name.text === 'json' && /^res\b/.test(o)) add('res.json'); else if (!miens.has(e.name.text)) add(GLOBAUX.has(o) ? `${o}.${e.name.text}` : '.' + e.name.text) }
        if (tsc.isPropertyAccessExpression(e) && /^(status|sendStatus)$/.test(e.name.text) && n.arguments[0]?.kind === K.NumericLiteral) add('code ' + n.arguments[0].text)
        if (tsc.isPropertyAccessExpression(e)) {} else if (tsc.isIdentifier(e)) { if (/^(fetch|setTimeout|clearTimeout|setInterval|clearInterval|String|Number|encodeURIComponent|express|useState|useEffect|useRef|useMemo|useContext|createContext|useReducer|useCallback|structuredClone|requestAnimationFrame|test)$/.test(e.text)) add(e.text) }
        else if (e.kind === K.SuperKeyword) add('super')
        break
      }
      case K.PropertyAccessExpression: { if (n.questionDotToken) add('?.'); const call = n.parent.kind === K.CallExpression && n.parent.expression === n, o = n.expression.getText(); if (!call && n.name.kind !== K.PrivateIdentifier && n.expression.kind !== K.ThisKeyword) add(PROPS.has(n.name.text) ? '.' + n.name.text : GLOBAUX.has(o) && o !== 'req' ? `${o}.${n.name.text}` : 'le point'); break }
      case K.PrivateIdentifier: add('#nom'); break
      case K.ForOfStatement: add('for…of'); break
      case K.ForStatement: add('for (;;)'); break
      case K.WhileStatement: add('while'); break
      case K.SwitchStatement: add('switch'); break
      case K.BreakStatement: add('break'); break
      case K.ContinueStatement: add('continue'); break
      case K.FunctionDeclaration: case K.FunctionExpression: add('function'); if (n.asteriskToken) add('yield'); break
      case K.ArrowFunction: add('=>'); break
      case K.ReturnStatement: add('return'); break
      case K.Parameter: if (n.type && lang === 'ts' && n.parent.kind !== K.FunctionType) add('type de l’entrée'); if (n.initializer) add('valeur de secours'); if (n.dotDotDotToken) add('...'); break
      case K.ObjectLiteralExpression: add('{ }'); break
      case K.SpreadElement: case K.SpreadAssignment: add('...'); break
      case K.ShorthandPropertyAssignment: add('{ titre }'); break
      case K.ComputedPropertyName: add('fiche[nom]'); break
      case K.ObjectBindingPattern: add('const { }'); break
      case K.ArrayBindingPattern: add('[a, b]'); break
      case K.AwaitExpression: add('await'); break
      case K.TryStatement: add('try'); if (n.finallyBlock) add('finally'); break
      case K.CatchClause: add('catch'); break
      case K.ThrowStatement: add('throw'); break
      case K.NewExpression: add(/^(Error|Map|Set|Promise|Date|URLSearchParams|URL)$/.test(n.expression.getText()) ? n.expression.getText() : 'new'); break
      case K.ClassDeclaration: add('class'); if (n.heritageClauses) add('extends'); break
      case K.Constructor: add('constructor'); break
      case K.GetAccessor: add('get'); break
      case K.ThisKeyword: add('this'); break
      case K.RegularExpressionLiteral: add('/ /'); break
      case K.TypeOfExpression: add('typeof'); break
      case K.ImportDeclaration: add(n.importClause?.isTypeOnly || n.importClause?.namedBindings?.elements?.some((e) => e.isTypeOnly) ? 'import type' : 'import'); break
      case K.ExportAssignment: case K.ExportKeyword: add('export'); break
      case K.DeleteExpression: add('delete'); break
      case K.StringKeyword: case K.NumberKeyword: case K.BooleanKeyword: case K.AnyKeyword: case K.UnknownKeyword: case K.NeverKeyword: case K.VoidKeyword: add(mot[n.kind]); break
      case K.TypeAliasDeclaration: add('type'); if (n.typeParameters) add('type Boite<T>'); break
      case K.FunctionType: add('(x: T) => …'); break
      case K.UndefinedKeyword: add('undefined en type'); break
      case K.TemplateLiteralType: add('renommer avec as'); break
      case K.InterfaceDeclaration: add('interface'); if (n.heritageClauses) add('interface extends'); break
      case K.PropertySignature: if (n.questionToken) add('?:'); break
      case K.TypeLiteral: add('type { }'); break
      case K.ArrayType: add('type[]'); break
      case K.TupleType: add('[type, type]'); break
      case K.UnionType: add('|'); if (n.types.filter((t) => t.kind === K.TypeLiteral).length > 1) add('une étiquette par cas'); break
      case K.IntersectionType: add('&'); break
      case K.LiteralType: add(n.literal.kind === K.NullKeyword ? 'null' : '"valeur" en type'); break
      case K.TypeParameter: add('<T>'); if (n.constraint && n.parent.kind !== K.MappedType) add('extends en type'); break
      case K.TypeReference: { const t = n.typeName.getText(); if (/^HTML\w+$/.test(t)) add('HTMLInputElement'); if (/^(Keyboard)?Event$/.test(t)) add('Event'); if (t === 'z.infer') add('z.infer'); if (/^(Record|Partial|Pick|Omit|Promise|Readonly|Required|ReturnType|Capitalize|Awaited|Map|Set|Error|Parameters|Exclude|Extract|NonNullable)$/.test(t)) add(t + '<>'); break }
      case K.TypePredicate: add('is'); break
      case K.AsExpression: add(n.type.getText() === 'const' ? 'as const' : 'as'); break
      case K.SatisfiesExpression: add('satisfies'); break
      case K.TypeOperator: add(tsc.tokenToString(n.operator)); break
      case K.TypeQuery: add('typeof en type'); break
      case K.MappedType: add('[K in …]'); if (n.nameType) add('renommer avec as'); break
      case K.ConditionalType: add('extends ? :'); break
      case K.InferType: add('infer'); break
      case K.IndexedAccessType: add(n.indexType.kind === K.NumberKeyword ? '[number]' : 'T[K]'); break
      case K.NonNullExpression: add('!'); break
    }
    if (lang === 'ts' && n.type && [K.FunctionDeclaration, K.ArrowFunction, K.MethodDeclaration].includes(n.kind)) add('type du résultat')
    if (n.modifiers?.some((m) => m.kind === K.AsyncKeyword)) add('async')
    if (n.modifiers?.some((m) => m.kind === K.StaticKeyword)) add('static')
    if (n.modifiers?.some((m) => m.kind === K.DeclareKeyword)) add('declare')
    if (n.modifiers?.some((m) => m.kind === K.ReadonlyKeyword)) add('readonly')
    tsc.forEachChild(n, visit)
  }
  visit(src)
  return T
}
// Python : pas de lecteur de structure ici, on retire les textes puis on lit les mots.
const PY = [
  ['=', /(?:^|\n)\s*\w+(?:\s*,\s*\w+)*\s*=(?!=)/], ['calculer', /[\w)\]"]\s*(?:[*+]|\/(?!\/)|-)\s*[\w("'[]/], ['+=', /\+=/], ['-=', /-=/], ['//', /\/\//], ['%', /%/],
  ['[ ]', /(?<![\w\])])\[/], ['films[0]', /[\w\])]\[(?:\d+|i)\]/], ['liste[-1]', /\[-\d\]/], ['liste[a:b]', /[\w)\]]\[[^\][{\n]*:[^\][\n]*\]/], ['film["titre"]', /[\w\])]\[(?:_|[a-z]\w*)\]/],
  ['len', /\blen\(/], ['for … in', /\bfor\b/], ['range', /\brange\(/], ['range avec un pas', /\brange\([^()]*(?:\([^()]*\))?[^()]*,[^()]*,/], ['if', /(?:^|\n)\s*if\b/], ['else', /(?:^|\n)\s*else\b/], ['elif', /\belif\b/], ['==', /[=!]=/],
  ['def', /\bdef\b/], ['return', /\breturn\b/], ['valeur de secours', /def \w+\([^)]*=/], ['or', /\bor\b/], ['and', /\band\b/], ['not', /\bnot\b/], ['True', /\b(?:True|False)\b/], ['None', /\bNone\b/], ['is None', /\bis (?:not )?None\b/],
  ['import', /\bimport\b/], ['json.loads', /json\.loads/], ['json.dumps', /json\.dumps/], ['os.listdir', /os\.listdir/], ['os.rename', /os\.rename/], ['with open', /\bopen\(/], ['int', /\bint\(/], ['str', /\bstr\(/], ['try', /\btry:/], ['le nom de l’erreur', /\bexcept (?!ValueError)\w+/], ['pass', /\bpass\b/],
  ['raise', /\braise \w/], ['raise tout seul', /\braise\s*(?:\n|$)/], ['as e', /\bas e\b/], ['finally', /\bfinally\b/], ['[… for …]', /\[[^\]\n]*\bfor\b/], ['{… for …}', /\{[^}\n]*\bfor\b/], ['[… if …]', /\bfor\b[^\]\n]*\bif\b[^\]\n]*[\]}]/], ['x if … else y', /\S[^\n]*\bif\b[^\n]*\belse\b/],
  ['(a, b)', /(?:(?<![\w)\]])\([^()\n]+,[^()\n]*\))|(?:\n|^)\s*\w+\s*,\s*\w+[^\n]*[^=]=[^=]/], ['enumerate', /\benumerate\(/], ['sorted', /\bsorted\(/], ['reverse=True', /\breverse=/], ['key=', /\bkey=/], ['lambda', /\blambda\b/], ['while', /\bwhile\b/], ['yield', /\byield\b/], ['list', /\blist\(/],
  ['*nombres', /[(,]\s*\*\w/], ['**infos', /[(,]\s*\*\*\w/], ['sum', /\bsum\(/], ['class', /\bclass\b/], ['class B(A)', /\bclass \w+\(/], ['self', /\bself\b/], ['__init__', /__init__/], ['__str__', /__str__/], ['@property', /@property/], ['@journal', /@(?!property|dataclass|app)\w/], ['@essais(3)', /@(?!app)\w+\(/], ['une machine qui rend une machine', /def [^\n]+\n(\s+)def /], ['global', /\bglobal\b/], ['__enter__', /__enter__/], ['__exit__', /__exit__/], ['re.search', /re\.search/], ['re.match', /re\.match/],
  ['set', /\bset\(/], ['&', /&/], ['zip', /\bzip\(/], ['max et min', /\b(?:max|min)\(/], ['any', /\bany\(/], ['all', /\ball\(/], ['Counter', /\bCounter\b/], ['random', /\brandom\./],
  ['date', /\bdate\(/], ['date.today', /date\.today/], ['timedelta', /\btimedelta\b/], ['Path', /\bPath\b/], ['csv.DictReader', /DictReader/], ['csv.writer', /csv\.writer/],
  ['nom: str', /def \w+\([^)\n]*\w: \w/], ['-> str', /\) ->/], ['list[str]', /\b(?:list|dict)\[/], ['| None', /\| None/], ['@dataclass', /@dataclass/], ['from … import', /\bfrom \w+(?:\.\w+)? import/], ['__name__', /__name__/],
  ['def test_…', /def test_/], ['assert', /\bassert\b/], ['pytest.raises', /pytest\.raises/], ['requests.get', /requests\.get/], ['requests.post', /requests\.post/], ['timeout=', /timeout=/], ['os.environ', /os\.environ/],
  ['FastAPI', /\bFastAPI\b/], ['@app.get', /@app\.get/], ['@app.post', /@app\.post/], ['HTTPException', /HTTPException/], ['BaseModel', /BaseModel/], ['async def', /\basync def/], ['await', /\bawait\b/], ['asyncio.gather', /asyncio\.gather/],
  ['la liste partagée', /def \w+\([^)]*=\[/],
]
export function notionsPy(code, avec = '') {
  const T = new Set(), miens = new Set([...(code + avec).matchAll(/def (\w+)/g)].map((m) => m[1])), textes = []
  if (/\bprint\(/.test(code)) T.add('print')
  let c = code.replace(/#.*/g, '')
  if (/"a"\)/.test(c)) T.add('"a"')
  // Les textes : on garde seulement ce qui est entre accolades dans un f" ".
  c = c.replace(/([rf]?)("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')/g, (_, p, t) => {
    if (p === 'r') textes.push(t); else if (/\\n/.test(t)) T.add('\\n')
    if (p !== 'f') return '_'
    T.add('f" "'); return `(${[...t.matchAll(/\{([^}]*)\}/g)].map((m) => { const x = m[1].split(':'); if (/02d/.test(x[1])) T.add(':02d'); return '(' + x[0].replace(/'[^']*'/g, '_') + ')' }).join('+0+')})`.replace(/\+0\+/g, ' ')
  })
  for (const [n, re] of PY) if (re.test(c)) T.add(n)
  if (/\{[^}]*:|\{\}/.test(c)) T.add('{ }')
  if (/\bin\b/.test(c.replace(/\bfor\b[^\n]*?\bin\b/g, ''))) T.add('in')
  for (const m of c.matchAll(/\.([a-z_]\w*)\(/g)) if (!miens.has(m[1]) && !/^(loads|listdir|rename|dumps|search|match|sqrt|writer|DictReader|gather|run|today|choice|randint|raises|post)$/.test(m[1])) T.add('.' + m[1])
  for (const t of textes) { if (/\\d/.test(t)) T.add('\\d'); if (/\.\+/.test(t)) T.add('.+'); if (/\|/.test(t)) T.add('(19|20)') }
  return T
}
// Terminal : la commande, ses options et les signes entre les commandes.
export function notionsSh(code) {
  const T = new Set(), add = (x) => T.add(x)
  if (/^#!\/bin\/bash/m.test(code)) add('#!/bin/bash')
  if (/\\\s*\n/.test(code)) add('\\ en fin de ligne')
  for (const l of code.replace(/\\\s*\n/g, ' ').replace(/^#.*$/gm, '').split('\n')) {
    // Le texte entre guillemets n'est pas une commande, sauf quand on écrit un script.
    let t = l; const q = [...l.matchAll(/(["'])(.*?)\1/g)].map((m) => m[2])
    if (/>\s*\S+\.sh\s*$/.test(l)) for (const x of q) notionsSh(x).forEach(add)
    t = t.replace(/(["'])(.*?)\1/g, (m) => (/^.\*\./.test(m) && !/\bfind /.test(l) ? (add('*.log'), '_') : '_'))
    if (/>>/.test(t)) add('>>'); else if (/>/.test(t)) add('>'); if (/&&/.test(t)) add('&&'); if (/\|/.test(t)) add('|')
    for (const m of l.matchAll(/\$([A-Za-z]\w*)/g)) add(/^[A-Z]/.test(m[1]) ? '$NOM' : '"$f"')
    if (/\.gitignore/.test(t)) add('.gitignore'); if (/(^|\s)~/.test(t)) add('~'); if (/\.\.\//.test(t)) add('../..')
    for (let c of t.split(/&&|\|/)) {
      c = c.trim(); if (/^sudo /.test(c)) { add('sudo'); c = c.slice(5) }
      const [cmd, a = '', b = ''] = c.split(/\s+/); if (!cmd) continue
      if (/^(then|do|fi|done|else|exit)$/.test(cmd) && cmd !== 'exit') { if (cmd === 'else') add('else … fi'); continue }
      if (cmd === 'if') { add('if [ … ]'); if (a !== '[' && a !== '!') add(a); continue }
      if (cmd === 'for') { add('for … in'); continue }
      if (cmd === 'find') { add('find'); if (/-name/.test(c)) add('-name'); continue }
      if (cmd === 'ps') { add('ps aux'); continue }
      if (cmd === 'tar') { add(`tar ${a}`); continue }
      if (cmd === 'git' && a === 'stash') { add(b === 'pop' ? 'git stash pop' : 'git stash'); continue }
      if (cmd.startsWith('./')) add('./')
      else if (cmd === 'git') add(a === 'switch' && b === '-c' ? 'git switch -c' : a === 'branch' && /^-d$/i.test(b) ? 'git branch -d' : a === 'commit' ? 'git commit -m' : a === 'add' && b === '.' ? 'git add .' : `git ${a}`)
      else if (cmd === 'docker') add(a === 'compose' ? `docker compose ${b}` : `docker ${a}`)
      else if (cmd === 'cd') add(a === '..' ? 'cd ..' : 'cd')
      else if (/^(rm|cp)$/.test(cmd) && a === '-r') add(`${cmd} -r`)
      else if (cmd === 'grep' && a === '-v') add('grep -v')
      else if (cmd === 'wc') add('wc -l'); else if (cmd === 'df') add('df -h'); else if (cmd === 'chmod') add('chmod +x'); else if (cmd === 'bash') add('sh')
      else if (/^[a-z]+$/.test(cmd)) add(cmd === 'npm' ? `npm ${a}` : cmd)
    }
  }
  return T
}
// Réglages YAML : les clés connues (on:, image:…), les listes. Les autres clés sont des noms choisis par la personne.
export function notionsYaml(code) {
  const T = new Set()
  for (const l of code.split('\n')) {
    if (/^\s*-\s/.test(l)) T.add('la liste -')
    const k = l.match(/^\s*(?:-\s+)?([\w.-]+):(?:\s|$)/); if (!k) continue
    T.add('clé: valeur'); if (/^(on|jobs|runs-on|steps|run|uses|services|image|ports|volumes|restart|environment|env_file|depends_on|build|command|healthcheck|test|interval|retries|devices|networks|container_name)$/.test(k[1])) T.add(k[1] + ':')
  }
  return T
}
// SQL : les mots de la demande, sans se tromper avec ce qui est entre apostrophes.
export function notionsSql(code) {
  const T = new Set(), c = code.replace(/'[^'\n]*'/g, () => (T.add("'texte'"), '_t_')), has = (re, n) => re.test(c) && T.add(n)
  for (const w of ['SELECT', 'FROM', 'WHERE', 'ORDER BY', 'DESC', 'LIMIT', 'AND', 'OR', 'BETWEEN', 'LIKE', 'INSERT INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE FROM', 'AS', 'GROUP BY', 'HAVING', 'DISTINCT', 'ON', 'LEFT JOIN', 'IS NULL', 'CREATE TABLE', 'NOT NULL', 'DEFAULT', 'PRIMARY KEY', 'UNIQUE', 'REFERENCES', 'CHECK', 'IN', 'ALTER TABLE', 'BEGIN', 'COMMIT', 'CREATE INDEX']) has(new RegExp(`\\b${w}\\b`), w)
  for (const [w, re] of [['WITH', /\bWITH\b/], ['CASE WHEN', /\bCASE\b/], ['EXPLAIN QUERY PLAN', /EXPLAIN/], ['PARTITION BY', /PARTITION BY/], ['rank( ) OVER', /\brank\(\)/], ['date( )', /\bdate\(/], ['strftime( )', /strftime/], ['ON DELETE CASCADE', /CASCADE/], ['VACUUM INTO', /VACUUM/], ['ATTACH', /ATTACH/], ['PRAGMA', /PRAGMA/], ['IF NOT EXISTS', /IF NOT EXISTS/]]) has(re, w)
  if (/\bIN\s*\(\s*SELECT/.test(c)) T.add('IN ( SELECT … )'); else if (/\(\s*SELECT/.test(c.replace(/AS\s*\(\s*SELECT/g, ''))) T.add('( SELECT … )')
  has(/(?<!LEFT )\bJOIN\b/, 'JOIN'); has(/SELECT\s+\*/, 'SELECT *'); has(/[<>]/, '> et <'); has(/(?<![<>])=/, '='); has(/\b(TEXT|INTEGER|REAL)\b/, 'TEXT, INTEGER')
  for (const m of c.matchAll(/\b(count|sum|avg|round|max|min)\s*\(/g)) T.add(m[1] === 'min' ? 'max( )' : m[1] + '( )')
  has(/count\((?!\*|DISTINCT)/, 'count(d.id)'); has(/\b[a-z]\w*\.[a-z]/, 'tableau.colonne'); has(/\b(FROM|JOIN)\s+\w+\s+[a-z]\b/, 'un petit nom'); has(/UNIQUE\s*\([^)]*,/, 'UNIQUE (a, b)'); has(/PRIMARY KEY\s*\([^)]*,/, 'PRIMARY KEY (a, b)')
  return T
}
export function notionsDocker(code) {
  const T = new Set()
  for (const l of code.split('\n')) { const w = l.match(/^\s*([A-Z]+)\b/)?.[1]; if (w) T.add(w === 'FROM' ? 'FROM (Docker)' : w); if (/package\*/.test(l)) T.add('package*.json'); if (/--omit/.test(l)) T.add('--omit=dev') }
  return T
}
// React : ce que JavaScript ne connaît pas (briques, réglages, crochets de useEffect…), en plus des mots de JavaScript.
// `import` et `export` sont donnés dans chaque exercice : ils ne comptent pas.
const HTML = /^(main|nav|section|article|header|footer|div|h1|h2|h3|p|b|strong|ul|li|button|input|form|a|img|label)$/
export function notionsReact(code) {
  const T = notions(code), src = tsc.createSourceFile('a.tsx', code, tsc.ScriptTarget.Latest, true, tsc.ScriptKind.TSX), add = (x) => T.add(x)
  for (const x of ['import', 'export', '']) T.delete(x)
  // Les briques prêtes de React Native, d'Expo : tout ce qui vient d'un import et qui se pose comme une balise.
  const pretes = new Set(); for (const m of code.matchAll(/import \{([^}]*)\} from '(react-native|expo-video)'/g)) for (const n of m[1].split(',')) pretes.add(n.trim())
  const PRETES = /^(View|Text|Pressable|TextInput|FlatList|Image|ScrollView|ActivityIndicator|VideoView)$/
  const tag = (n) => { const t = n.tagName.getText(); if (/\.Provider$/.test(t)) return add('.Provider'); if (/^[A-Z]/.test(t)) add(pretes.has(t) || PRETES.test(t) ? `<${t}>` : '<Brique />'); else if (t === 'style') add('<style>'); else if (!HTML.test(t)) add(`<${t}>`) }
  const mienne = (n) => { const t = n.tagName.getText(); return /^[A-Z]/.test(t) && !pretes.has(t) && !PRETES.test(t) && !t.includes('.') }
  const style = (o) => { for (const p of o.properties) { const k = p.name?.getText(); if (k && k !== 'scale') add('style ' + k); if (p.initializer && tsc.isObjectLiteralExpression(p.initializer)) style(p.initializer); if (p.initializer && tsc.isArrayLiteralExpression(p.initializer)) p.initializer.elements.filter(tsc.isObjectLiteralExpression).forEach(style) } }
  const visit = (n, dansStyle) => {
    if (tsc.isJsxOpeningElement(n) || tsc.isJsxSelfClosingElement(n)) {
      tag(n)
      for (const a of n.attributes.properties) {
        if (tsc.isJsxSpreadAttribute(a)) { add('{...fiche}'); continue }
        const k = a.name.getText(), v = a.initializer
        if (mienne(n) && k !== 'key') { add('réglages'); if (v && tsc.isJsxExpression(v) && v.expression && /^(NumericLiteral|TrueKeyword|FalseKeyword)$/.test(K[v.expression.kind].replace('FirstLiteralToken', 'NumericLiteral'))) add('{5}') }
        else if (n.tagName.getText().endsWith('.Provider')) {} else if (!/^(type|placeholder|href|alt|id|aria-label)$/.test(k)) add(k)
        if (k === 'style') { const s = (e) => { if (tsc.isObjectLiteralExpression(e)) style(e); else tsc.forEachChild(e, s) }; if (v) s(v) }
      }
    }
    if (tsc.isJsxFragment(n)) add('<>')
    if (tsc.isJsxExpression(n) && !tsc.isJsxAttribute(n.parent) && n.expression) {
      let e = n.expression
      if (tsc.isConditionalExpression(e)) add('? : dans l’écran')
      else if (tsc.isBinaryExpression(e) && e.operatorToken.getText() === '&&') add('&& dans l’écran')
      else if (tsc.isCallExpression(e) && /\.map$/.test(e.expression.getText())) add('.map dans l’écran')
      else if (e.getText() === 'children') add('children')
      else { add('{ valeur }'); if (tsc.isBinaryExpression(e)) add('calculer dans l’écran') }
      if (tsc.isArrowFunction(e)) add('({ focused }) =>')
    }
    if (tsc.isFunctionDeclaration(n) && /^use[A-Z]/.test(n.name?.text || '')) { add('un outil en use…'); for (const r of n.body.statements.filter(tsc.isReturnStatement)) if (r.expression) { if (tsc.isArrayLiteralExpression(r.expression)) add('rendre [valeur, action]'); if (tsc.isObjectLiteralExpression(r.expression)) add('rendre une fiche') } }
    if (tsc.isCallExpression(n)) {
      const f = n.expression.getText(), [a, b] = n.arguments
      if (/^set[A-Z]/.test(f) && a && tsc.isArrowFunction(a)) add('setN(x => x + 1)')
      if (f === 'useState' && a && /Keyword$/.test(K[a.kind])) { if (a.kind !== K.NullKeyword) add('un état vrai ou faux') }
      if (f === 'useState' && a && tsc.isStringLiteral(a) && a.text) add('un texte dans useState')
      if (f === 'useState' && a && tsc.isArrayLiteralExpression(a)) add('une liste dans useState')
      if (f === 'useEffect') { if (b && tsc.isArrayLiteralExpression(b)) add(b.elements.length ? '[n]' : '[ ] à la fin'); const r = a?.body && tsc.isBlock(a.body) && a.body.statements.find((s) => tsc.isReturnStatement(s)); if (r) add('le nettoyage') }
      if (f === 'useVideoPlayer') { add('useVideoPlayer'); if (b) add('préparer le lecteur') }
      if (/^SecureStore\.\w+$/.test(f)) add(f)
      if (/\.(focus|play|pause)$/.test(f)) add('.' + f.split('.').pop())
    }
    if (tsc.isPropertyAccessExpression(n) && n.name.text === 'currentTime') add('.currentTime')
    if (tsc.isPropertyAccessExpression(n) && n.getText() === 'Platform.isTV') add('Platform.isTV')
    if (tsc.isPropertyAssignment(n) && n.name.getText() === 'method') add('method')
    if (tsc.isPropertyAssignment(n) && n.name.getText() === 'transform') add('style transform')
    tsc.forEachChild(n, visit)
  }
  visit(src)
  return T
}
