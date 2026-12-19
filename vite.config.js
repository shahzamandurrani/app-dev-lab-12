import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' so the built dist/ works from any folder or GitHub Pages.
// test: Vitest runs the suites in tests/ against a simulated browser (jsdom).
export default defineConfig({
  plugins: [react()],
  base: './',
  server: { port: 5173 },
  test: {
    environment: 'jsdom',
    // Newer Node releases expose their own storage global; let jsdom provide
    // browser storage in test workers, while keeping Node 20 support.
    pool: 'forks',
    poolOptions: {
      forks: {
        execArgv: process.allowedNodeEnvironmentFlags.has('--no-experimental-webstorage')
          ? ['--no-experimental-webstorage']
          : [],
      },
    },
    include: ['tests/**/*.test.{js,jsx}'],
    testTimeout: 20000,
  },
});
