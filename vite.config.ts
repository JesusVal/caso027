import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base './' → rutas relativas, el build funciona desde cualquier carpeta
export default defineConfig({
  base: './',
  plugins: [
    react()
  ],
})
