import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => ({
  // "preview" builds a portable copy with relative paths and hash routing.
  base: mode === 'preview' ? './' : '/',
  plugins: [react(), tailwindcss()],
}))
