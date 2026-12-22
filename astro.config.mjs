import { defineConfig } from 'astro/config';

// Moving to an own domain: set site to it, base to '/', and add public/CNAME.
export default defineConfig({
  site: 'https://nmanzaneda.github.io',
  base: '/proyectos',
  trailingSlash: 'always',
});
