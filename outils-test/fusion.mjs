// Vérifie que deux progressions se réunissent sans rien perdre : node outils-test/fusion.mjs
import assert from 'node:assert/strict'
import { merge, diff } from '../src/fusion.js'
const vide = () => ({ v: 11, open: {}, name: 'Norman', course: 'html', done: {}, weak: [], seen: {}, recent: {}, series: {}, pauses: {}, minis: {}, diplomas: {}, sparks: 0, streak: 0, last: '', cells: 5, cellAt: 0, sound: true, here: null, project: { step: 0, files: null, finished: false }, studio: {}, fs: { '/home': null }, cwd: '/home' })
const s = (p) => ({ ...vide(), ...p }), cas = (nom, f) => { f(); console.log('ok', nom) }
const p = (at, when, refs = ['a#0', 'a#1', 'a#2']) => ({ at, when, refs })
cas('première rencontre : le meilleur des deux', () => {
  const m = merge(vide(), s({ done: { a: 1, b: 3 }, sparks: 40, weak: ['a#1'], course: 'js', last: '2026-12-23', streak: 4 }), s({ done: { a: 3, c: 1 }, sparks: 90, weak: ['c#1'], last: '2026-12-24', streak: 2 }), true)
  assert.deepEqual(m.done, { a: 3, b: 3, c: 1 }); assert.equal(m.sparks, 90); assert.deepEqual(m.weak.sort(), ['a#1', 'c#1']); assert.equal(m.course, 'js'); assert.equal(m.streak, 2)
})
cas('leçon finie ailleurs : la pause ne revient pas', () => {
  const base = s({ pauses: { a: p(1, 10) } }), m = merge(base, base, s({ done: { a: 3 } }))
  assert.deepEqual(m.pauses, {}); assert.deepEqual(m.done, { a: 3 })
})
cas('erreur corrigée ailleurs : elle ne revient pas, la nouvelle reste', () => assert.deepEqual(merge(s({ weak: ['x', 'y'] }), s({ weak: ['x', 'y', 'z'] }), s({ weak: ['y'] })).weak.sort(), ['y', 'z']))
cas('étincelles gagnées des deux côtés : elles s’ajoutent', () => assert.equal(merge(s({ sparks: 100 }), s({ sparks: 125 }), s({ sparks: 110 })).sparks, 135))
cas('même leçon : l’étape la plus avancée', () => assert.equal(merge(s({ pauses: { a: p(0, 1) } }), s({ pauses: { a: p(1, 50) } }), s({ pauses: { a: p(2, 40) } })).pauses.a.at, 2))
cas('un seul a reculé (leçon recommencée) : on le suit', () => { const b = s({ pauses: { a: p(2, 1) } }); assert.equal(merge(b, s({ pauses: { a: p(1, 9) } }), b).pauses.a.at, 1) })
cas('dernier écran : le plus récent', () => assert.equal(merge(vide(), s({ here: { id: 'a', when: 5 } }), s({ here: { id: 'b', when: 9 } })).here.id, 'b'))
cas('mini-projet : le numéro le plus avancé', () => assert.equal(merge(vide(), s({ minis: { a: { n: 2, code: 'x', won: 1 } } }), s({ minis: { a: { n: 1, code: 'y', won: 3 } } })).minis.a.won, 3))
cas('tout effacer se propage', () => { const b = s({ done: { a: 3 }, sparks: 50 }), m = merge(b, b, vide()); assert.deepEqual(m.done, {}); assert.equal(m.sparks, 0) })
cas('terminal : fichiers réunis, fichier supprimé reste supprimé', () => assert.deepEqual(merge(s({ fs: { '/home': null, '/a': '1' } }), s({ fs: { '/home': null, '/a': '1', '/b': '2' } }), s({ fs: { '/home': null } })).fs, { '/home': null, '/b': '2' }))
cas('deux appareils réunis : plus rien à envoyer', () => { const b = s({ sparks: 5 }), l = s({ sparks: 9 }), r = s({ done: { a: 1 } }), m = merge(b, l, r); assert.deepEqual(diff(m, merge(m, m, m)), {}) })
cas('le son reste propre à l’appareil', () => { assert.equal(merge(vide(), s({ sound: false }), vide()).sound, false); assert.deepEqual(diff(vide(), s({ sound: false })), {}) })
