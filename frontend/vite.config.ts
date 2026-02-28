import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Inoltra tutte queste rotte a NGINX (porta 80) o direttamente al Gateway (porta 8000)
      '/api': 'http://localhost:8000',
      '/me': 'http://localhost:8000',
      '/oauth2': 'http://localhost:8000',
      '/login': 'http://localhost:8000',
      '/logout': 'http://localhost:8000',
    }
  }
})
