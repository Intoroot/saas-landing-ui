import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative paths let the build run from any folder or static host.
  base: './',
  plugins: [react(), tailwindcss()],
})
