// omogućava autocomplete (IntelliSense) u editoru
import { defineConfig } from 'vite'

// omogućava kompajliranje JSX-a u JavaScript
import react from '@vitejs/plugin-react'

// wrapper omogućava type-checking
export default defineConfig({
  // Plugins array aktivira React plugin koji:
  plugins: [react()]
})