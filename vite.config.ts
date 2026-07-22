import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    proxy: {
      '/api/weather': {
        target: 'https://v1.apizero.cn',
        changeOrigin: true,
      },
    },
  },
})
