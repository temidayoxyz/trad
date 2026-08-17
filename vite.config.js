import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/trad/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        knitwear: resolve(__dirname, 'knitwear.html'),
        wool: resolve(__dirname, 'wool.html'),
        contact: resolve(__dirname, 'contact.html')
      }
    }
  }
})
