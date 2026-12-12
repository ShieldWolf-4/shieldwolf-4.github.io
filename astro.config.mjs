import { defineConfig, fontProviders } from 'astro/config';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import tailwindcss from '@tailwindcss/vite';

const isDev = process.argv.includes('dev');

export default defineConfig({
  site: 'https://shieldwolf-4.github.io',
  output: 'static',
  integrations: [
    react(),
    ...(isDev ? [keystatic()] : []),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  fonts: [
    {
        provider: fontProviders.fontshare(),
        name: 'Author',
        cssVariable: '--font-author',
        weights: ['400'],
        fallbacks: ['system-ui', 'sans-serif'],
    },
    {
        provider: fontProviders.fontshare(),
        name: 'Satoshi',
        cssVariable: '--font-satoshi',
        weights: ['500'],
        fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
});