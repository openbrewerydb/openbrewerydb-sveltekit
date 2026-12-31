# AGENTS.md

## Critical Rules

- **Svelte 5 runes only**: Use `$state`, `$derived`, `$props` - never legacy `$:` or `export let`
- **Context limitation**: `setContext` must be called during component initialization, NOT in `$effect`
- **No custom CSS**: Use TailwindCSS utility classes exclusively
- **TypeScript strict**: All code must be typed, no `any` without justification
- **Package manager**: Use `npm`, not pnpm
- **Node version**: Run `source ~/.nvm/nvm.sh && nvm use` at the start of every terminal session to load the version pinned in `.nvmrc` (currently 26.2)
- **Lint before committing**: Run `npm run lint` before every commit; fix any reported issues (use `npm run format` for Prettier fixes and edit by hand for ESLint) until it passes. Do not commit with lint errors.

## Non-Obvious Architecture

### External Data Source

Brewery data comes from a separate repository: https://github.com/openbrewerydb/openbrewerydb

- Data contributions go to the dataset repo, NOT this repo
- This repo is the web interface/API wrapper

### SEO Pattern

- Use `SEO` component from `src/lib/components/SEO.svelte`
- Use `SEOProvider` for nested SEO configuration
- Context merges parent/child configs via `mergeSEO()` in `src/lib/seo.ts`
- **Important**: `setContext` in SEOProvider must be called synchronously during init, not in effects

### State Management

- Stores in `src/lib/stores/` use Svelte 5 runes (e.g., `breweries.svelte.ts`)
- Prefer runes over stores for local component state
- Only use stores when state needs to be shared across unrelated components

### Type Organization

- `src/lib/types.ts`: Core types (Brewery, BreweryType, Metadata)
- `src/lib/types/`: Additional type modules (e.g., `metrics.ts`)

### Data Build Scripts

Require `GITHUB_TOKEN` environment variable:

- `npm run data:build` - builds all data
- `npm run authors:build` - GitHub authors
- `npm run changelogs:build` - changelog data
- `npm run contributors:build` - contributor data

## Content

- News posts are markdown files in `src/lib/data/posts/YYYY/MM/` with `template: news` frontmatter; they're auto-discovered (no code changes needed)
- **AI transparency**: user-facing content drafted with AI assistance (news posts, social copy, docs) must include a short disclosure, e.g. `> *Note:* This story was drafted with AI assistance and reviewed and edited by a human before publishing.`
- Unpublished working files (social post drafts, etc.) live in `drafts/` (gitignored)
- The `/dataset` page and the homepage "current release" line read `changelogs.json`; after a dataset release, re-run `npm run changelogs:build` (needs `GITHUB_TOKEN`) to refresh them
- Release tag dates (`vYYYY.MM.DD`) are UTC-based — mention this when writing about versioning to avoid timezone confusion

## Dependency Maintenance

- Dependabot (`.github/dependabot.yml`) opens a weekly grouped minor/patch PR plus individual major PRs, with a 7-day cooldown
- Local catch-up: `npm run deps:update` (in-range bumps, versions ≥7 days old), review the `package.json`/lockfile diff, then `npm run format && npm run check && npm run test:unit && npm run lint`. `npm run deps:check` is the read-only version
- Majors are manual: `npm i <pkg>@latest`, one at a time
- `allowScripts` uses name-only approvals so bumps don't invalidate them. If `deps:update` lists a new package with install scripts, review it, then `npm approve-scripts --no-allow-scripts-pin <pkg> && npm rebuild <pkg>`

## Environment Variables

```env
SENTRY_AUTH_TOKEN=your_sentry_token  # Optional, for error tracking
GITHUB_TOKEN=your_github_token      # Required for data build scripts
```

## Deployment

- Uses Cloudflare Pages/Workers via `@sveltejs/adapter-cloudflare`
- Config: `wrangler.toml`, `vite.config.js`
- Auto-deploys on push to main via GitHub integration
- Only `/`, `/stats`, `__data.json` invoke the Function (`workerRoutes`); `/b/*` + `/breweries/*` are CSR via SPA fallback (`spaRoutes` in `worker-routes.js`). Edge caching for the SSR paths depends on zone Cache Rules (dashboard-only); see README → Deployment
