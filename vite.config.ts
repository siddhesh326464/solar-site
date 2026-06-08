import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  base: '/solar-site/', // <--- Add this line (replace "solar-site" with your exact GitHub repository name)
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      "@/components": path.resolve(__dirname, "src/componants"),
      "@": path.resolve(__dirname, "src"),
    },
  },
})
