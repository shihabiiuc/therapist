// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { siteConfig } from './src/site.config.ts';

// https://astro.build/config
export default defineConfig({
  // Set your live URL in src/site.config.ts. It powers canonical URLs, Open Graph tags and the sitemap.
  site: siteConfig.url,
  trailingSlash: 'always',

  integrations: [
    sitemap({
      filter: (page) => !page.includes('/thank-you/'),
    }),
  ],

  // Fonts are downloaded at build time and self-hosted: no requests to third-party font servers.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Fraunces',
      cssVariable: '--font-serif',
      weights: ['300 700'],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['Georgia', 'serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'DM Sans',
      cssVariable: '--font-sans',
      weights: ['400 700'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
});
