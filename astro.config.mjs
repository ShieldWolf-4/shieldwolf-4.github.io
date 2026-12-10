import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';

const isBuild = process.argv.includes('build');

export default defineConfig({
  site: 'https://shieldwolf-4.github.io',
  output: 'static',
  integrations: [
    react(),
    ...(!isBuild ? [keystatic()] : []),
  ],
});