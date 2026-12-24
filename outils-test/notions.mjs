// Les notions présentes dans un bout de code, lues dans sa structure et pas au hasard des lettres. Sert à nouveautes.mjs.
import tsc from 'typescript'
const K = tsc.SyntaxKind
// Les infos toutes faites de JavaScript. Les autres (film.titre) sont celles que Norman écrit lui-même : « le point ».
const PROPS = new Set('length textContent classList message status ok script_ body params query headers env value target size innerHTML'.split(' '))
const GLOBAUX = new Set('Object Math Array JSON Promise Date document console crypto process app express router res req db Number String'.split(' '))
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
        if (tsc.isPropertyAccessExpression(e)) { const o = e.expression.getText(); if (!miens.has(e.name.text)) add(GLOBAUX.has(o) ? `${o}.${e.name.text}` : '.' + e.name.text) }
        else if (tsc.isIdentifier(e)) { if (/^(fetch|setTimeout|clearTimeout|setInterval|clearInterval|String|Number|encodeURIComponent|express|useState|useEffect|useRef|useMemo|useContext|createContext|useReducer|useCallback|structuredClone)$/.test(e.text)) add(e.text) }
        else if (e.kind === K.SuperKeyword) add('super')
        break
      }
      case K.PropertyAccessExpression: { if (n.questionDotToken) add('?.'); const call = n.parent.kind === K.CallExpression && n.parent.expression === n, o = n.expression.getText(); if (!call && n.name.kind !== K.PrivateIdentifier && n.expression.kind !== K.ThisKeyword) add(PROPS.has(n.name.text) ? '.' + n.name.text : GLOBAUX.has(o) ? `${o}.${n.name.text}` : 'le point'); break }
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
      case K.ImportDeclaration: add('import'); break
      case K.ExportAssignment: case K.ExportKeyword: add('export'); break
      case K.DeleteExpression: add('delete'); break
      case K.StringKeyword: case K.NumberKeyword: case K.BooleanKeyword: case K.AnyKeyword: case K.UnknownKeyword: case K.NeverKeyword: case K.VoidKeyword: add(mot[n.kind]); break
      case K.TypeAliasDeclaration: add('type'); if (n.typeParameters) add('type Boite<T>'); break
      case K.FunctionType: add('(x: T) => …'); break
      case K.UndefinedKeyword: add('undefined en type'); break
      case K.TemplateLiteralType: add('renommer avec as'); break
      case K.InterfaceDeclaration: add('interface'); break
      case K.PropertySignature: if (n.questionToken) add('?:'); break
      case K.TypeLiteral: add('type { }'); break
      case K.ArrayType: add('type[]'); break
      case K.TupleType: add('[type, type]'); break
      case K.UnionType: add('|'); if (n.types.filter((t) => t.kind === K.TypeLiteral).length > 1) add('une étiquette par cas'); break
      case K.IntersectionType: add('&'); break
      case K.LiteralType: add(n.literal.kind === K.NullKeyword ? 'null' : '"valeur" en type'); break
      case K.TypeParameter: add('<T>'); if (n.constraint && n.parent.kind !== K.MappedType) add('extends en type'); break
      case K.TypeReference: { const t = n.typeName.getText(); if (/^(Record|Partial|Pick|Omit|Promise|Readonly|Required|ReturnType|Capitalize|Awaited|Map|Set|Error|Parameters|Exclude|Extract|NonNullable)$/.test(t)) add(t + '<>'); break }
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
    if (n.modifiers?.some((m) => m.kind === K.ReadonlyKeyword)) add('readonly')
    tsc.forEachChild(n, visit)
  }
  visit(src)
  return T
}
