import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Configure Vite and Vitest.
export default defineConfig({
  plugins: [react()],

  // Settings for running tests.
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.js'],
  },
})