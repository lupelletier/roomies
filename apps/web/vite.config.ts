import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Use relative base so the app works on GitHub Pages under /<repo>
export default defineConfig({
  plugins: [react()],
  base: './'
})
