import adapter from '@sveltejs/adapter-cloudflare';
import { workerRoutes, spaRoutes } from './worker-routes.js';
import { mdsvex } from 'mdsvex';
import { anchors } from '@mdsvex/plugin-anchors';
import { external_links } from '@mdsvex/plugin-external-links';
import path from 'node:path';
import { sentrySvelteKit } from '@sentry/sveltekit/vite';
import { defineConfig } from 'vite';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    sentrySvelteKit({
      org: 'open-brewery-db',
      project: 'obdb-sveltekit',
    }),

    mdsvex({
      extensions: ['.svx', '.md'],
      templates: {
        page: path.resolve(process.cwd(), 'src/layouts/page.svelte'),
        news: path.resolve(process.cwd(), 'src/layouts/news.svelte'),
      },
      heading_ids: true,
      smart_punctuation: true,
      plugins: [
        anchors({
          position: 'append',
          attrs: { class: "anchor-link before:content-['#']" },
        }),
        external_links({ target: '_blank', rel: ['noreferrer'] }),
      ],
    }),
    sveltekit({
      compilerOptions: {},
      extensions: ['.svelte', '.svx', '.md'],

      adapter: adapter({
        fallback: 'spa',
        routes: { include: workerRoutes, exclude: ['<all>', ...spaRoutes] },
      }),
      paths: { origin: 'https://www.openbrewerydb.org' },
    }),
    tailwindcss(),
  ],
  test: {
    include: ['tests/**/*.unit.test.ts'],
  },
});
