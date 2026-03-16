import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite@4.2.1'
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
})
