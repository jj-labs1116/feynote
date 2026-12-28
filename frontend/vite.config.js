import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    // 화면(5173)에서 /api로 보낸 요청을 Spring 서버(8080)로 넘긴다
    proxy: {
      '/api': 'http://localhost:8080',
    },
  },
})
