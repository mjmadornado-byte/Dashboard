import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
  // Needed so assets load correctly on GitHub Pages
  // base should match the GitHub Pages repo name (case-sensitive)
  base: '/Dashboard/',
  // Output static files into /docs for GitHub Pages
  build: {
    outDir: 'docs',
  },
})
