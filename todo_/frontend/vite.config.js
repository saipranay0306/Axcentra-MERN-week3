import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Optional: Proxy API requests to prevent CORS issues during development
    proxy: {
      '/api': 'http://localhost:5000'
    }
  }
})