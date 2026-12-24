// Un script de terminal, écrit dans l'éditeur. fichiers : le disque de départ ; un nom qui finit par / est un dossier.
import { script, HOME } from './shell.js'
export async function runSh(code, { tests = [], fichiers = {} } = {}) {
  const fs = { [HOME]: null }
  for (const [n, c] of Object.entries(fichiers)) { const p = `${HOME}/${n}`; fs[p.replace(/\/$/, '')] = n.endsWith('/') ? null : c }
  const r = await script(code, { fs, cwd: HOME }, ['main.sh']), rate = r.out.find((l) => l.kind === 'err'), dit = r.out.filter((l) => l.kind === 'out').map((l) => l.text).join('\n')
  const ok = tests.map((t) => { try { return (t.out === undefined || t.out === dit) && (!t.src || t.src.test(code)) && (!t.ok || !!t.ok({ fs: r.fs, cwd: r.cwd, out: dit, hist: code })) } catch { return false } })
  return { lines: r.out, error: rate ? { msg: rate.text } : null, tests: ok, ok: !rate && ok.every(Boolean) }
}
