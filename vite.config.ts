import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Relative base works for both user sites (username.github.io)
  // and project sites (username.github.io/<repo-name>/).
  base: './',
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: false,
  },
});
