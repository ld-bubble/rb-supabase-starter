import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `host: true` so the app is reachable when the Reverse Bubble preview sandbox
// serves it on a non-localhost interface.
export default defineConfig({
  plugins: [react()],
  server: { host: true },
});
