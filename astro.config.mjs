import { defineConfig, fontProviders } from 'astro/config';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import tailwindcss from '@tailwindcss/vite';

const isBuild = process.argv.includes('build');

export default defineConfig({
  site: 'https://shieldwolf-4.github.io',
  output: 'static',

  integrations: [
    react(),
    ...(!isBuild ? [keystatic()] : []),
  ],

  fonts: [
    {
        provider: fontProviders.fontshare(),
        name: 'Author',
        cssVariable: '--font-author',
        weights: ['400'],
        fallbacks: ['system-ui', 'sans-serif'],
    },
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});