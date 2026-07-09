import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath, URL } from 'node:url';

const resolvePath = (p: string) => fileURLToPath(new URL(p, import.meta.url));

// The engine reads Markdown + JSON from /content. That directory sits outside
// /src, so we expose it to Vite's file server and give it a clean alias.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': resolvePath('./src'),
      '@content': resolvePath('./content'),
    },
  },
  server: {
    fs: { allow: ['..', '.'] },
  },
  build: {
    target: 'es2022',
    rollupOptions: {
      output: {
        manualChunks: {
          gsap: ['gsap'],
          motion: ['framer-motion'],
          markdown: ['react-markdown', 'remark-gfm', 'gray-matter'],
        },
      },
    },
  },
});
