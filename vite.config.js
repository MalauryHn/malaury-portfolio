import { defineConfig } from 'vite'

export default defineConfig({
  // Si votre site est à la racine de votre domaine (ex: malaury.fr)
  // Sinon, changez pour '/votre-sous-dossier/'
  base: '/', 
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  }
})
