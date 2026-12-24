export async function runYAML(code, { tests = [] } = {}) {
  const y = await import('js-yaml')
  let d
  try { d = (y.load || y.default.load)(code) || {} } catch (e) { return { lines: [], tests: tests.map(() => false), ok: false, error: { line: e.mark?.line + 1 || undefined, msg: e.reason || e.message, help: 'En YAML, le décalage compte : 2 espaces par étage, jamais de tabulation, un espace après les deux-points.' } } }
  const r = tests.map((t) => { try { return (!t.src || t.src.test(code)) && (t.yml ? !!t.yml(d) : true) } catch { return false } })
  return { lines: [{ kind: 'out', text: Object.keys(d.services || d).join(', ') ? `Lu sans erreur : ${Object.keys(d.services || d).join(', ')}` : 'Fichier vide' }], error: null, tests: r, ok: r.every(Boolean) }
}
export async function runJSON(code, { tests = [] } = {}) {
  let d
  try { d = JSON.parse(code) } catch { return { lines: [], tests: tests.map(() => false), ok: false, error: { msg: 'Ce JSON n’est pas lisible.', help: 'Chaque nom est entre guillemets, avec une virgule entre deux lignes, et jamais après la dernière.' } } }
  const r = tests.map((t) => { try { return (!t.src || t.src.test(code)) && (t.yml ? !!t.yml(d) : true) } catch { return false } })
  return { lines: [{ kind: 'out', text: `Lu sans erreur : ${Object.keys(d).join(', ')}` }], error: null, tests: r, ok: r.every(Boolean) }
}
export function runText(code, { tests = [] } = {}) { const r = tests.map((t) => !t.src || t.src.test(code)); return { lines: [{ kind: 'out', text: `${code.trim().split('\n').length} lignes lues` }], error: null, tests: r, ok: r.every(Boolean) } }
