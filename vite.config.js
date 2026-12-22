import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// Sur iPhone (--mode ios), la page passe sous l'encoche et le CSS garde les marges.
const notch = (mode) => ({ name: 'notch', transformIndexHtml: (h) => (mode === 'ios' ? h.replace('initial-scale=1', 'initial-scale=1, viewport-fit=cover, user-scalable=no') : h) })
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react(), notch(mode)],
  build: { chunkSizeWarningLimit: 6000, assetsInlineLimit: 0, modulePreload: { polyfill: false } },
}))
