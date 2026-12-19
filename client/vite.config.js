import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Bind to 0.0.0.0 so the Arena live-preview proxy can reach the dev server.
    host: '0.0.0.0',
    port: 5173,
    // Allow any host header (the preview uses a generated *.e2b.app domain).
    allowedHosts: true,
    // Anything under /api is forwarded to the Express backend.
    // WHY a proxy? The browser only ever talks to ONE origin (5173),
    // so no CORS headaches, and in production Express serves both
    // the app and the API from the same origin anyway.
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
})
