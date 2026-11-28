import { defineConfig } from 'electron-vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// electron-vite builds the three parts of the app:
// main (Node side), preload (the bridge) and renderer (the React window).
export default defineConfig({
  main: {},
  preload: {},
  renderer: {
    // Only the window needs React and Tailwind.
    plugins: [react(), tailwindcss()]
  }
})
