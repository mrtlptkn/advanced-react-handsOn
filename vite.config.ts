import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import removeConsole from 'vite-plugin-remove-console'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Sadece production build'de console.* çağrılarını kaldırır (dev'de etkisiz).
    removeConsole(),
  ],
})
