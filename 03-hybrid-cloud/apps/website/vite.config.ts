import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    sourcemap: false,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'three',
              test: /node_modules[\\/](three|@react-three[\\/](fiber|drei))[\\/]/,
            },
            {
              name: 'animation',
              test: /node_modules[\\/]gsap[\\/]/,
            },
            {
              name: 'forms',
              test: /node_modules[\\/](react-hook-form|zod|@hookform[\\/]resolvers)[\\/]/,
            },
          ],
        },
      },
    },
  },
})