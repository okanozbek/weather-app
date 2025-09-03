import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    'import.meta.env': {
      OPEN_WEATHER_API_KEY: process.env.OPEN_WEATHER_API_KEY //eslint-disable-line
    }
  }
})
