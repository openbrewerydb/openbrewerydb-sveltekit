import { API_URL } from '#lib/utils.js';
import { redirect } from '@sveltejs/kit';
import * as Sentry from '@sentry/sveltekit';
import type { Brewery, Metadata } from '#lib/types.js';
import stateCountryMapping from '#lib/data/state-country-mapping.json';

interface BreweryMetaResponse {
  total: string;
  by_country: Record<string, number>;
  by_state: Record<string, number>;
  by_type: Record<string, number>;
}

// Count each search once (first page), not every pagination click.
const countSearch = (page: number, outcome: string) => {
  if (page === 1)
    Sentry.metrics.count('brewery_search', 1, { attributes: { outcome } });
};

export async function load({ url, fetch }) {
  const rawQuery = url.searchParams.get('query');
  const query = (rawQuery ?? '').trim();
  const byState = url.searchParams.get('by_state');
  const byType = url.searchParams.get('by_type');

  if (rawQuery !== null && query === '') {
    throw redirect(302, '/breweries');
  }

  const page = parseInt(url.searchParams.get('page') || '1');
  const per_page = parseInt(url.searchParams.get('per_page') || '20');

  if (!query && !byState && !byType) {
    const meta = {
      total: '0',
      page: page.toString(),
      per_page: per_page.toString(),
      query: '',
    };

    try {
      const response = await fetch(`${API_URL}/breweries/meta`);

      if (!response.ok) {
        console.error(`❌ API request failed with status ${response.status}`);
        return {
          breweries: [],
          meta,
          byCountry: [],
          byState: [],
          byType: [],
          error: `Failed to fetch metadata with status ${response.status}`,
        };
      }

      const data: BreweryMetaResponse = await response.json();

      const byCountry = Object.entries(data.by_country)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => a.name.localeCompare(b.name));

      const byState = Object.entries(data.by_state)
        .map(([name, count]) => ({
          name,
          count,
          country:
            stateCountryMapping[name as keyof typeof stateCountryMapping] ??
            null,
        }))
        .sort((a, b) => a.name.localeCompare(b.name));

      const byType = Object.entries(data.by_type)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => a.name.localeCompare(b.name));

      return {
        breweries: [],
        meta,
        byCountry,
        byState,
        byType,
      };
    } catch (error) {
      console.error('❌ Error fetching brewery metadata:', error);
      return {
        breweries: [],
        meta,
        byCountry: [],
        byState: [],
        byType: [],
        error: 'Failed to fetch brewery metadata',
      };
    }
  }

  try {
    let breweries: Brewery[] = [];
    let meta: Metadata;

    if (query) {
      // Calculate start index and map it to API batch page number of size 200
      const svelteStart = (page - 1) * per_page;
      const apiPage = Math.floor(svelteStart / 200) + 1;
      const localOffset = svelteStart % 200;

      const apiUrl = `${API_URL}/breweries/search?query=${encodeURIComponent(query)}&page=${apiPage}&per_page=200`;
      const response = await fetch(apiUrl);

      if (!response.ok) {
        countSearch(page, 'error');
        return {
          breweries: [],
          meta: {
            total: '0',
            page: page.toString(),
            per_page: per_page.toString(),
            query: query,
          },
          error: `Request failed with status ${response.status}`,
        };
      }

      const apiBreweries: Brewery[] = await response.json();
      breweries = apiBreweries.slice(localOffset, localOffset + per_page);
      countSearch(page, apiBreweries.length ? 'results' : 'no_results');

      let total: number;
      if (apiBreweries.length < 200) {
        // We reached the actual end of results
        total = (apiPage - 1) * 200 + apiBreweries.length;
      } else {
        // We got exactly 200 results, so there might be more beyond this batch.
        // We estimate the total by adding a speculative page buffer.
        // This is a heuristic: users may occasionally land on an empty last page
        // if the actual results end between estimates. A follow-up fetch on
        // that page would correct the total.
        total = (apiPage - 1) * 200 + apiBreweries.length;
        if (localOffset + per_page >= apiBreweries.length) {
          total += per_page;
        }
      }

      meta = {
        total: total.toString(),
        page: page.toString(),
        per_page: per_page.toString(),
        query: query,
      };
    } else {
      let apiUrl = `${API_URL}/breweries/?page=${page}&per_page=${per_page}`;
      let metaUrl = `${API_URL}/breweries/meta?page=${page}&per_page=${per_page}`;

      if (byState) {
        apiUrl += `&by_state=${encodeURIComponent(byState)}`;
        metaUrl += `&by_state=${encodeURIComponent(byState)}`;
      }

      if (byType) {
        apiUrl += `&by_type=${encodeURIComponent(byType)}`;
        metaUrl += `&by_type=${encodeURIComponent(byType)}`;
      }

      const response = await fetch(apiUrl);
      const metaResponse = await fetch(metaUrl);

      if (!response.ok) {
        return {
          breweries: [],
          meta: {
            total: '0',
            page: page.toString(),
            per_page: per_page.toString(),
            query: '',
          },
          error: `Request failed with status ${response.status}`,
        };
      }

      breweries = await response.json();
      const metaResult = await metaResponse.json();

      meta = {
        total: metaResult.total,
        page: page.toString(),
        per_page: per_page.toString(),
        query: '',
      };
    }

    return {
      breweries,
      meta,
    };
  } catch (error) {
    console.error('❌ Error fetching brewery data:', error);
    if (query) countSearch(page, 'error');
    return {
      breweries: [],
      meta: {
        total: '0',
        page: page.toString(),
        per_page: per_page.toString(),
        query,
      },
      error: 'Failed to fetch brewery data',
    };
  }
}
