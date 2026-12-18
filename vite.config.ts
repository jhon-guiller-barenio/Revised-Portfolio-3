import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'

export default defineConfig({
 plugins:[react(),tailwind()],
 build:{rollupOptions:{output:{manualChunks:{three:['three'],motion:['framer-motion','gsap','gsap/ScrollTrigger','lenis']}}},chunkSizeWarningLimit:650}
})
