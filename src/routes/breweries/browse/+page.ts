import { redirect } from '@sveltejs/kit';
import * as Sentry from '@sentry/sveltekit';

export function load() {
  Sentry.metrics.count('brewery_browse_redirect', 1);
  throw redirect(308, '/breweries');
}
