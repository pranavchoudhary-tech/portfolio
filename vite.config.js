import { copyFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Netlify and most static hosts serve 404.html for unknown paths (with a 404 status),
// so copy the app shell there and let the router show its own page.
function notFoundPage() {
  return {
    name: 'copy-404-page',
    apply: 'build',
    closeBundle() {
      copyFileSync('dist/index.html', 'dist/404.html')
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), notFoundPage()],
})
