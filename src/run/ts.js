// TypeScript : le vrai compilateur, chargé seulement quand on en a besoin, avec ses messages en français.
import { runJS } from './js.js'
let mod
const load = () => (mod ||= Promise.all([
  import('typescript'),
  import('./tslib.js'),
  import('../../node_modules/typescript/lib/fr/diagnosticMessages.generated.json'),
]).then(([t, lib, fr]) => {
  const ts = t.default || t
  ts.setLocalizedDiagnosticMessages?.(fr.default)
  const opts = { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ESNext, strict: true, noLib: true, moduleDetection: ts.ModuleDetectionKind?.Force }
  const libFile = ts.createSourceFile('lib.d.ts', lib.default, opts.target)
  return { ts, opts, libFile }
}).catch((e) => { mod = null; throw e }))

export async function checkTS(code) {
  const { ts, opts, libFile } = await load()
  const file = ts.createSourceFile('main.ts', code, opts.target, true)
  let js = ''
  const host = {
    getSourceFile: (n) => (n === 'main.ts' ? file : n === 'lib.d.ts' ? libFile : undefined),
    writeFile: (_n, x) => { js = x }, getDefaultLibFileName: () => 'lib.d.ts', useCaseSensitiveFileNames: () => true,
    getCanonicalFileName: (f) => f, getCurrentDirectory: () => '', getNewLine: () => '\n', fileExists: (f) => f === 'main.ts' || f === 'lib.d.ts', readFile: () => undefined,
  }
  const prog = ts.createProgram(['lib.d.ts', 'main.ts'], opts, host)
  const errors = [...prog.getSyntacticDiagnostics(file), ...prog.getSemanticDiagnostics(file)]
    .filter((d) => d.code !== 2307 && d.code !== 2792) // paquets npm : pas de types dans l'appli
    .map((d) => ({ code: d.code, line: file.getLineAndCharacterOfPosition(d.start ?? 0).line + 1, msg: ts.flattenDiagnosticMessageText(d.messageText, '\n') }))
  prog.emit(file)
  return { errors, js: js.replace(/^export \{\};\s*$/m, '') }
}
export async function runTS(code, { tests = [], expectError } = {}) {
  let r
  try { r = await checkTS(code) } catch { return { lines: [], tests: tests.map(() => false), ok: false, error: { msg: 'TypeScript ne s’est pas chargé. Vérifie ta connexion et relance.' } } }
  if (r.errors.length) {
    const e = r.errors[0]
    return { lines: [], tests: tests.map(() => false), ok: false, types: r.errors, error: { line: e.line, msg: `TS${e.code} : ${e.msg}`, help: 'Erreur de type : le code n’est pas lancé tant qu’elle est là.' } }
  }
  // ts : ce code en plus doit être accepté ; tsErr : il doit être refusé.
  const typed = []
  for (const t of tests) typed.push(t.ts || t.tsErr ? ((await checkTS(`${code}\n;{${t.ts || t.tsErr}}`)).errors.length > 0) === !!t.tsErr : true)
  const jsTests = tests.map((t) => ({ js: t.js || 'true' }))
  const res = await runJS(r.js, { tests: jsTests })
  res.tests = res.tests.map((ok, i) => ok && typed[i])
  res.ok = !res.error && res.tests.every(Boolean)
  return res
}
