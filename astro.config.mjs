// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://alexvaquero19.github.io',
  base: '/WeatherApp',
  vite: {
    plugins: [tailwindcss()],
  },
});
