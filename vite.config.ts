import { defineConfig } from 'vite'
import { devServer } from './src/electron/config'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "./",
  build: {
    outDir: "dist/react"
  },
  server: {
    ...devServer,
    strictPort: true
  }
})
