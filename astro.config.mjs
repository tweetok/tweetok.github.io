// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { copyFile } from 'node:fs/promises';

// Search Console has shown sitemap-index.xml and sitemap-0.xml as "Couldn't fetch" since they were
// first submitted, so the URL list is also published at the conventional /sitemap.xml.
// Runs after the sitemap integration, which writes sitemap-0.xml in the same hook.
const sitemapAlias = {
  name: 'sitemap-xml-alias',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      await copyFile(new URL('sitemap-0.xml', dir), new URL('sitemap.xml', dir));
    },
  },
};

export default defineConfig({
  site: 'https://tweetok.github.io',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // The full-screen/grid guide was replaced by the hide-retweets guide; its topic lives on the grid-view page.
  redirects: Object.fromEntries(
    ['', '/ja', '/ko', '/zh-hant', '/zh-hans'].map((p) => [`${p}/guides/full-screen-and-grid`, `${p}/grid-view/`]),
  ),
  integrations: [
    sitemap({
      // /android-beta/ only redirects to Google Play now that the Android app is public.
      // /get/ is the QR-code redirect for phones.
      filter: (page) => !page.includes('/404') && !page.includes('/android-beta') && !page.endsWith('/get/'),
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          ja: 'ja',
          ko: 'ko',
          'zh-hant': 'zh-Hant',
          'zh-hans': 'zh-Hans',
        },
      },
    }),
    sitemapAlias,
  ],
});
