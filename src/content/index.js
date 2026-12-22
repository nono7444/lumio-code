import tracker from './tracker.js'
import base from './apibase.js'
import clair from './clair.js'
import sHtml from './simple/html.js'
import sJs from './simple/js.js'
import sTs from './simple/ts.js'
import sPy from './simple/py.js'
import sServeur from './simple/serveur.js'
import sEcrans from './simple/ecrans.js'
import sApi from './simple/api.js'
import html from './html.js'
import js from './js.js'
import ts from './ts.js'
import py from './py.js'
import html2 from './html2.js'
import js2 from './js2.js'
import ts2 from './ts2.js'
import py2 from './py2.js'
import term from './term.js'
import node from './node.js'
import data from './data.js'
import api from './api.js'
import react from './react.js'
import app from './app.js'

const D = 'Débutant', N = 'Intermédiaire', A = 'Avancé', X = 'Expert', P = 'Projet final'
const build = (parts, titles) => titles.map(([title, level], i) => ({ title, level, lessons: parts[i] }))
const simple = [sHtml, sJs, sTs, sPy, sServeur, sEcrans, sApi]
export const courses = [
  { id: 'html', name: 'HTML et CSS', short: 'HTML', color: '#ff8a5c', use: 'Tout ce qui s’affiche dans tes pages', lang: 'html', chapters: build([html, ...html2], [['Premières pages', D], ['Mise en page', N], ['Formulaires et structure', N], ['Tous les écrans', A], ['Animations et CSS moderne', X], ['Page de cinéma', P]]) },
  { id: 'js', name: 'JavaScript', short: 'JS', color: '#ffd95a', use: 'La base du serveur et des applis Lumio', lang: 'js', chapters: build([js, ...js2], [['Les bases', D], ['Tableaux', N], ['Fonctions et objets', N], ['Pages et API', A], ['Sous le capot', X], ['Moteur de recherche', P]]) },
  { id: 'ts', name: 'TypeScript', short: 'TS', color: '#6cb4ff', use: 'Du code Lumio qui prévient avant de casser', lang: 'ts', chapters: build([ts, ...ts2], [['Les types', D], ['Listes et unions', N], ['Génériques', N], ['Typer une API', A], ['Types experts', X], ['Client Radarr', P]]) },
  { id: 'py', name: 'Python', short: 'PY', color: '#62d6a4', use: 'Scripts pour ranger et surveiller ton serveur', lang: 'py', chapters: build([py, ...py2], [['Premiers scripts', D], ['Données et JSON', N], ['Fichiers et erreurs', N], ['Code efficace', A], ['Classes et décorateurs', X], ['Range-vidéos', P]]) },
  { id: 'term', cap: 1, name: 'Terminal et Git', short: 'SHELL', color: '#b9c7d6', use: 'Piloter ton serveur et publier ton code', lang: 'sh', chapters: build(term, [['Fichiers et dossiers', D], ['Chercher et automatiser', N], ['Git', A], ['Mise à jour sûre', P]]) },
  { id: 'node', cap: 1, name: 'Node et Express', short: 'NODE', color: '#a5d86a', use: 'Écrire le serveur Lumio', lang: 'js', chapters: build(node, [['Répondre à une appli', D], ['Vérifier et protéger', N], ['Relier et sécuriser', A], ['API des demandes', P]]) },
  { id: 'data', cap: 1, name: 'SQL et Docker', short: 'DATA', color: '#e3a6f0', use: 'Garder tes données et faire tourner ta stack', lang: 'sql', chapters: build(data, [['Les bases de SQL', D], ['Relier et protéger', N], ['Docker', A], ['Ta stack complète', P]]) },
  { id: 'api', cap: 1, name: 'API Jellyfin et AllDebrid', short: 'API', color: '#ff9fb3', use: 'Lire ta bibliothèque, lancer un film, faire une demande', lang: 'js', chapters: build([...base, ...api.slice(0, 3), tracker, ...api.slice(3)], [['Comprendre une API', D], ['Ton premier appel', D], ['Se connecter à Jellyfin', N], ['Jellyfin', N], ['Radarr, Sonarr, Prowlarr', A], ['Les trackers', A], ['AllDebrid', X], ['Le serveur Lumio', P]]) },
  { id: 'react', cap: 1, name: 'React', short: 'REACT', color: '#7fe0ef', use: 'Construire des écrans en morceaux', lang: 'react', chapters: build(react, [['Composants et état', D], ['Listes et données', N], ['Organiser une appli', A], ['Vidéothèque', P]]) },
  { id: 'app', cap: 1, name: 'Appli mobile et TV', short: 'APPLI', color: '#ffb45e', use: 'Ton Lumio sur iPhone, Android et télé', lang: 'react', chapters: build(app, [['React Native', D], ['Parler à ton serveur', N], ['Lecteur et télé', A], ['Ton Lumio', P]]) },
]
export const upcoming = [['Kotlin', 'Modifier Lumio TV'], ['Swift', 'Une version 100 % iPhone']]
export const lessonsOf = (c) => c.chapters.flatMap((x) => x.lessons)
export const byId = (id) => courses.find((c) => c.id === id) || courses[0]
export const findLesson = (id) => { for (const c of courses) { const l = lessonsOf(c).find((x) => x.id === id); if (l) return { course: c, lesson: l } } }
// Explications simples posées sur les leçons : une phrase « En clair », le rôle du code, ou les étapes d'un exercice.
for (const [ref, v] of Object.entries(clair)) { const [id, n] = ref.split('#'), step = findLesson(id).lesson.steps[n]; if (step.t === 'info') [step.simple, step.pas] = v; else step.plan = v }
for (const m of simple) for (const [ref, v] of Object.entries(m)) { const [id, n] = ref.split('#'), step = findLesson(id).lesson.steps[n]; Object.assign(step, v) }
