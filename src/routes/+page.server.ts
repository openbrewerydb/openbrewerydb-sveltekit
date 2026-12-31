import type { PageServerLoad } from './$types';
import { getMetrics } from '#lib/server/metrics.js';
import { API_URL } from '#lib/utils.js';
import searchSuggestions from '#lib/data/search-suggestions.json';
import changelogs from '#lib/data/changelogs.json';

export const load: PageServerLoad = async ({ fetch, setHeaders }) => {
  // Latest dataset release for the Bulk Downloads card
  const datasetRepo = (
    changelogs.repos as Record<
      string,
      {
        releases?: Array<{
          tag: string | null;
          date: string | null;
          url: string;
        }>;
      }
    >
  )['openbrewerydb/openbrewerydb'];
  const latestRelease = datasetRepo?.releases?.[0] ?? null;
  // Fetch live dataset metadata from the API
  let dbMetrics = null;
  try {
    const response = await fetch(`${API_URL}/breweries/meta`);
    if (response.ok) {
      const data = await response.json();
      dbMetrics = {
        total: parseInt(data.total) || 0,
        countriesCount: Object.keys(data.by_country ?? {}).length,
        statesCount: Object.keys(data.by_state ?? {}).length,
        typesCount: Object.keys(data.by_type ?? {}).length,
      };
    }
  } catch (error) {
    console.error('Error fetching brewery metadata for homepage:', error);
  }

  if (!dbMetrics) {
    setHeaders({ 'cache-control': 'no-store' });
  }

  const { metrics, cache } = await getMetrics(fetch);
  setHeaders({ 'x-obdb-cache': cache });

  // Select 3 random search suggestions
  let selectedSuggestions: string[] = ['California', 'Dogfish', 'Portland'];
  if (Array.isArray(searchSuggestions) && searchSuggestions.length > 0) {
    const shuffled = [...searchSuggestions].sort(() => 0.5 - Math.random());
    selectedSuggestions = shuffled.slice(0, 3);
  }

  return {
    metrics,
    dbMetrics,
    searchSuggestions: selectedSuggestions,
    latestRelease,
  };
};
