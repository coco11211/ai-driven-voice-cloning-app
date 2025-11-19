import { defineConfig } from 'electron-vite'
import { resolve } from 'path'

export default defineConfig({
  main: {
    build: {
      outDir: 'electron/dist',
      lib: {
        entry: 'electron/main.ts',
        formats: ['cjs']
      },
      rollupOptions: {
        external: ['electron', 'electron-updater', 'electron-log', 'electron-store']
      }
    },
    resolve: {
      alias: {
        '@': resolve(__dirname, 'src')
      }
    }
  },
  preload: {
    build: {
      outDir: 'electron/dist',
      lib: {
        entry: 'electron/preload.ts',
        formats: ['cjs']
      },
      rollupOptions: {
        external: ['electron']
      }
    }
  }
})
