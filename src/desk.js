// Appli Mac : la page s'installe depuis l'appli Claude, avec sa fenêtre et son icône. Ailleurs, rien ne change.
import { useSyncExternalStore } from 'react'
let state = null, api = null
const subs = new Set(), put = (v) => { state = v; subs.forEach((f) => f()) }
export const useDesk = () => useSyncExternalStore((f) => (subs.add(f), () => subs.delete(f)), () => state)
export async function startDesk() {
  const d = await globalThis.claude?.use?.('desktop').catch(() => null)
  if (!d) return
  api = d
  if (d.app) {
    put('app')
    const { default: png } = await import('./mac-icon.png?inline')
    d.app.dock.setIcon(png).catch(() => {})
    d.window.setOptions({ width: 1280, height: 820, minWidth: 420, minHeight: 600, backgroundColor: '#1b1c1f' }).catch(() => {})
  } else put(await d.install?.state().catch(() => null))
}
// À appeler directement depuis un appui : Claude montre sa propre fenêtre de confirmation.
export const install = () => { const p = state === 'installed' ? api.install.open?.() : api.install.request(); p?.then((r) => r === 'installed' && put(r)).catch(() => {}) }
