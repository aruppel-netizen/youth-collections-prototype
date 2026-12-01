import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base './' — чтобы сборка открывалась с GitHub Pages и из любой папки
export default defineConfig({
  base: './',
  plugins: [react()],
})
