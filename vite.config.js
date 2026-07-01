import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/lumora-website/', // Nome do seu repositório no GitHub
  server: {
    fs: {
      allow: [
        'C:/Users/user0636/.gemini/antigravity-ide/brain/d07e986f-ab09-4ff6-a55c-bf14d824a337',
        'C:/Users/user0636/.gemini/antigravity-ide/scratch/lumora-website'
      ]
    }
  }
})
