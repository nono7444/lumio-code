// SQLite, le vrai, en WebAssembly. Chaque lancement repart d'une base neuve.
let mod
const load = () => (mod ||= Promise.all([import('sql.js/dist/sql-wasm-browser.js'), import('../../node_modules/sql.js/dist/sql-wasm-browser.wasm?url&inline')]).then(([m, w]) => {
  const bin = atob(w.default.split(',')[1]), bytes = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
  return (m.default || m)({ wasmBinary: bytes })
}).catch((e) => { mod = null; throw e }))
export const SEED = `PRAGMA foreign_keys = ON;
CREATE TABLE films (id INTEGER PRIMARY KEY, titre TEXT NOT NULL, annee INTEGER, note REAL, go REAL);
INSERT INTO films (titre, annee, note, go) VALUES ('Big Buck Bunny', 2008, 6.4, 0.7), ('Sintel', 2010, 7.3, 1.4), ('Tears of Steel', 2012, 5.7, 2.1), ('Cosmos Laundromat', 2015, 7.0, 1.2);
CREATE TABLE utilisateurs (id INTEGER PRIMARY KEY, nom TEXT NOT NULL UNIQUE);
INSERT INTO utilisateurs (nom) VALUES ('Léa'), ('Sam'), ('Zoé');
CREATE TABLE demandes (id INTEGER PRIMARY KEY, utilisateur_id INTEGER NOT NULL REFERENCES utilisateurs(id), titre TEXT NOT NULL, etat TEXT NOT NULL DEFAULT 'attente');
INSERT INTO demandes (utilisateur_id, titre, etat) VALUES (1, 'Agent 327', 'attente'), (1, 'Spring', 'prêt'), (2, 'Charge', 'attente');`
const FR = [[/no such table: (.+)/, (m) => `La table « ${m[1]} » n'existe pas.`], [/no such column: (.+)/, (m) => `La colonne « ${m[1]} » n'existe pas. Un texte se met entre apostrophes.`], [/near "(.+)": syntax error/, (m) => `SQL ne comprend pas autour de « ${m[1]} ».`], [/UNIQUE constraint/, () => 'Cette valeur existe déjà et doit être unique.'], [/FOREIGN KEY/, () => 'La ligne liée n’existe pas dans l’autre table.'], [/NOT NULL/, () => 'Une colonne obligatoire est vide.']]
export async function runSQL(code, { tests = [], seed = SEED, fichiers = {} } = {}) {
  let db
  try { db = new (await load()).Database() } catch { return { lines: [], tests: tests.map(() => false), ok: false, error: { msg: 'SQLite ne s’est pas chargé. Relance.' } } }
  try {
    db.run(seed)
    for (const f of Object.values(fichiers)) db.run(f)
    const sets = db.exec(code), last = sets[sets.length - 1]
    const lines = sets.flatMap((s) => { const rows = [s.columns, ...s.values.slice(0, 50).map((r) => r.map((v) => (v === null ? 'NULL' : String(v))))], w = s.columns.map((_, i) => Math.min(50, Math.max(...rows.map((r) => r[i].length)))); return rows.map((r) => ({ kind: 'out', text: r.map((v, i) => v.slice(0, 50).padEnd(w[i])).join('  ') })) })
    if (!sets.length) lines.push({ kind: 'out', text: 'Fait.' })
    const res = tests.map((t) => {
      try {
        if (t.src && !t.src.test(code)) return false
        if (t.rows) return JSON.stringify(last?.values) === JSON.stringify(t.rows)
        if (t.fail) { try { db.run(t.fail); return false } catch { return true } }
        if (t.sql) return JSON.stringify(db.exec(t.sql)[0]?.values ?? []) === JSON.stringify(t.want)
        return true
      } catch { return false }
    })
    return { lines, error: null, tests: res, ok: res.every(Boolean) }
  } catch (e) {
    const hit = FR.find(([re]) => re.test(e.message))
    return { lines: [], tests: tests.map(() => false), ok: false, error: { msg: e.message, help: hit?.[1](e.message.match(hit[0])) } }
  } finally {
    db.close()
    // Les copies faites avec VACUUM INTO restent dans la mémoire de sql.js : fermer une base efface son fichier, on s'en sert pour les enlever.
    const { Database } = await load()
    for (const [, nom] of new Set((code + tests.map((t) => t.sql).join()).matchAll(/'([\w-]+\.db)'/g))) try { const d = new Database(); d.filename = nom; d.close() } catch { /* pas de copie */ }
  }
}
