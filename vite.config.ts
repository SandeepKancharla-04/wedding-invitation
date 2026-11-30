import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Project Pages URL: https://sandeepkancharla-04.github.io/wedding-invitation/
  base: process.env.GITHUB_PAGES === 'true' ? '/wedding-invitation/' : '/',
})
