import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// GitHub Pages project sites are served from /<repository-name>/.
// This repository is sromeror58/hci_prototype, so the public path is /hci_prototype/.
// The deploy workflow overrides VITE_BASE_PATH with the live repository name.
// Use VITE_BASE_PATH=/ for a user site, an organisation site, or a custom domain at the root.
function pagesBase(): string {
  const raw = process.env.VITE_BASE_PATH?.trim() || '/hci_prototype/';
  if (raw === '/') return '/';
  const withLeadingSlash = raw.startsWith('/') ? raw : `/${raw}`;
  return withLeadingSlash.endsWith('/') ? withLeadingSlash : `${withLeadingSlash}/`;
}

export default defineConfig({
  base: pagesBase(),
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
});
