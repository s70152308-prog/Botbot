import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './', // чтобы сайт работал и в подпапке, например на GitHub Pages
})
