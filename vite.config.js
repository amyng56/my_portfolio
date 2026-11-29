import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Expose VITE_* and the EMAILJS_* names already set in Vercel. Nothing else reaches the browser.
  envPrefix: ['VITE_', 'EMAILJS_'],
})
