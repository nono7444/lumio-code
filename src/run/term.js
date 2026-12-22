// Exercices de terminal : chacun a son propre disque, sans toucher à celui de l'atelier.
import { exec, HOME } from './shell.js'
import { readRepo } from './git.js'
export async function openTerm({ fs = {}, cwd = HOME, setup = [] } = {}) {
  let st = { fs: { [HOME]: null, ...fs }, cwd }
  for (const c of setup) { const r = await exec(c, st); st = { fs: r.fs, cwd: r.cwd } }
  return { ...st, lines: [], hist: [] }
}
export async function typeTerm(v, cmd) {
  const r = await exec(cmd, { fs: v.fs, cwd: v.cwd }).catch((e) => ({ out: [{ kind: 'err', text: String(e.message || e) }], fs: v.fs, cwd: v.cwd }))
  return { fs: r.fs, cwd: r.cwd, hist: [...v.hist, cmd], lines: r.clear ? [] : [...v.lines, { kind: 'cmd', text: `${v.cwd.replace(HOME, '~')} $ ${cmd}` }, ...r.out].slice(-200) }
}
export function gradeTerm(tests, v) {
  const s = { fs: v.fs, cwd: v.cwd, hist: v.hist.join('\n'), out: v.lines.filter((l) => l.kind === 'out').map((l) => l.text).join('\n'), repo: readRepo(v.fs, v.cwd) }
  const r = tests.map((t) => { try { return !!t.ok(s) } catch { return false } })
  return { lines: [], error: null, tests: r, ok: r.every(Boolean) }
}
