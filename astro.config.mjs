import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  output: 'server',
  adapter: cloudflare({
    platformProxy: { enabled: true },
  }),
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  site: 'https://bushbound.au',
  // Old addresses (pages renamed to match what people search for).
  redirects: {
    '/build-your-kit': '/diy-drawer-kits',
    '/diy-drawer-systems': '/diy-drawer-kits',
    '/fit-outs': '/4wd-fit-outs',
    '/fit-outs/patrol-fitout': '/fit-outs/gu-patrol-fitout',
    '/electrical-systems': '/dual-battery-system',
  },
});
