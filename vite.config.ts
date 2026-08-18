import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Project page, so everything is served under /inkling/ rather than the
  // domain root. Without this the built asset URLs 404 on GitHub Pages.
  base: '/inkling/',
  plugins: [react()],
})
