import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const base = process.env.GITHUB_ACTIONS ? '/nearfrhn.github.io/' : '/';

export default defineConfig({
  base,
  plugins: [
    react(),
    {
      name: 'rewrite-public-assets-base',
      transform(code, id) {
        if (base === '/') return null;
        if (!/\.(tsx|ts|css)$/.test(id)) return null;
        if (!code.includes('/assets/')) return null;
        return code.replace(/(["'`])\/assets\//g, `$1${base}assets/`);
      },
    },
  ],
});
