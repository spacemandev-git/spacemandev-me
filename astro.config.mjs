import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://spacemandev.me',
  base: '/',
  output: 'static',
  build: {
    assets: '_astro',
  },
  vite: {
    server: {
      allowedHosts: ['ec5e-168-91-247-126.ngrok-free.app'],
    },
  },
});
