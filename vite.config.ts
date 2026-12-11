import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves the site from /work-portfolio/; Docker and local dev use /.
  base: process.env.BASE_PATH ?? '/',
  plugins: [react()],
})
