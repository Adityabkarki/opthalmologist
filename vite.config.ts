import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/** Project site: https://adityabkarki.github.io/opthalmologist/ */
export default defineConfig({
  base: process.env.GITHUB_PAGES ? '/opthalmologist/' : '/',
  plugins: [react(), tailwindcss()],
})
