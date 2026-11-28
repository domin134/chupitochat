import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages sirve el sitio en https://domin134.github.io/chupitochat/
export default defineConfig({
  base: '/chupitochat/',
  plugins: [react()],
})
