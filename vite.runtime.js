import { defineConfig } from 'vite'
export default defineConfig({
  define: { 'process.env.NODE_ENV': '"production"', __DEV__: 'false' },
  publicDir: false,
  build: { outDir: 'src/run/gen', emptyOutDir: true, minify: true, lib: { entry: 'runtime/main.jsx', name: 'LumioRuntime', formats: ['iife'], fileName: () => 'react.txt' } },
})
