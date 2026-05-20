import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
//IMPORTAMOS EL TAILWIND LOCAL!!
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(), //Para React Vite
    tailwindcss() //Utilización de Tailwind CSS
  ],
})
