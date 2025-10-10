// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  output: 'static', // explícito (por defecto ya es static)
  // site: 'https://tu-dominio-o-render.app', // opcional para URLs canónicas
  vite: { plugins: [tailwindcss()] }
});