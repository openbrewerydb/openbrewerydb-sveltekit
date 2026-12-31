<script lang="ts">
  import { Download, Tag } from '@lucide/svelte';
  import changelogs from '#lib/data/changelogs.json';
  import ReleaseNotes from '#lib/components/ReleaseNotes.svelte';
  import SEO from '#lib/components/SEO.svelte';

  type Release = {
    tag: string | null;
    title: string | null;
    date: string | null;
    url: string;
    notes?: string | null;
    notes_truncated?: boolean;
  };

  const repo = (changelogs.repos as Record<string, { releases?: Release[] }>)[
    'openbrewerydb/openbrewerydb'
  ];
  const releases = repo?.releases ?? [];
  const latest = releases[0] ?? null;

  const LATEST_DOWNLOAD =
    'https://github.com/openbrewerydb/openbrewerydb/releases/latest/download';

  const downloads = [
    {
      file: 'breweries.csv',
      desc: 'Comma-separated values for spreadsheets and data tools',
    },
    { file: 'breweries.json', desc: 'JSON array of brewery records' },
    {
      file: 'breweries.sql',
      desc: 'SQL insert statements for relational databases',
    },
  ];

  const codeClass = 'bg-amber-100 text-amber-800 px-1 py-0.5 rounded text-sm';
  const linkClass =
    'font-medium text-amber-700 underline decoration-amber-300 underline-offset-4 hover:text-amber-800 hover:decoration-amber-500';

  function fmtDate(iso?: string | null): string {
    if (!iso) return '';
    try {
      return new Date(iso).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: '2-digit',
      });
    } catch {
      return iso;
    }
  }
</script>

<SEO
  title="Dataset"
  description="Download the complete Open Brewery DB dataset in CSV, JSON, and SQL from automated, versioned releases with SHA256 checksums."
/>

<section class="mx-auto max-w-4xl px-4 py-8 sm:py-10">
  <h1 class="text-3xl font-bold tracking-tight text-amber-900 sm:text-4xl">
    Dataset
  </h1>
  <p class="mt-2 text-base text-neutral-700">
    The complete brewery dataset, free to download in CSV, JSON, and SQL —
    published as automated, versioned releases.
  </p>

  {#if latest}
    <div class="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
      <span
        class="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 font-medium text-amber-800"
      >
        <Tag size={14} />
        {latest.tag}
      </span>
      <span class="text-neutral-600">Released {fmtDate(latest.date)}</span>
      <a class={linkClass} href={latest.url} target="_blank" rel="noopener noreferrer"
        >View release on GitHub</a
      >
    </div>
  {/if}

  <h2 class="mt-8 text-xl font-semibold text-amber-800">Direct downloads</h2>
  <p class="mt-2 text-sm text-neutral-600">
    Stable URLs that always serve the newest release — safe to hard-code in
    pipelines and scripts.
  </p>
  <div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
    {#each downloads as d (d.file)}
      <a
        href={`${LATEST_DOWNLOAD}/${d.file}`}
        class="group flex flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-500 hover:shadow-md"
      >
        <div class="mb-3 flex items-center justify-between">
          <div
            class="rounded-lg bg-amber-50 p-2.5 text-amber-600 group-hover:bg-amber-100 group-hover:text-amber-700"
          >
            <Download size={20} />
          </div>
          <span
            class="text-xs font-semibold uppercase tracking-wider text-gray-400 group-hover:text-amber-600"
            >Download →</span
          >
        </div>
        <span class="font-mono text-sm font-semibold text-gray-900"
          >{d.file}</span
        >
        <span class="mt-1 text-sm text-gray-600">{d.desc}</span>
      </a>
    {/each}
  </div>

  {#if latest}
    <h2 class="mt-10 text-xl font-semibold text-amber-800">Release bundles</h2>
    <p class="mt-2 text-sm text-neutral-600">
      Each release also ships everything bundled together:
    </p>
    <ul class="mt-3 list-disc space-y-1 pl-5 text-sm text-neutral-700">
      <li>
        <code class={codeClass}>openbrewerydb-{latest.tag}.zip</code> — all
        three formats plus the MIT license
      </li>
      <li>
        <code class={codeClass}>openbrewerydb-data-{latest.tag}.zip</code> —
        per-country/region CSVs plus the MIT license
      </li>
      <li>
        <code class={codeClass}>SHA256SUMS</code> — checksums for verifying
        downloads
      </li>
    </ul>
    <p class="mt-3 text-sm text-neutral-600">
      Grab the bundles from the
      <a class={linkClass} href={latest.url} target="_blank" rel="noopener noreferrer"
        >{latest.tag} release page</a
      >.
    </p>
  {/if}

  <h2 class="mt-10 text-xl font-semibold text-amber-800">
    Verify your download
  </h2>
  <p class="mt-2 text-sm text-neutral-600">
    Every release includes a <code class={codeClass}>SHA256SUMS</code> file.
    After downloading, verify what you got:
  </p>
  <pre
    class="mt-3 overflow-x-auto rounded-md border border-amber-200 bg-amber-50 p-4 text-sm"
  ><code>sha256sum -c SHA256SUMS</code></pre>

  <h2 class="mt-10 text-xl font-semibold text-amber-800">Versioning</h2>
  <p class="mt-2 text-sm text-neutral-700">
    Releases use calendar versioning (<code class={codeClass}>vYYYY.MM.DD</code>,
    with <code class={codeClass}>.N</code> for same-day corrections). Tag dates
    use UTC, so a release published in the evening Pacific time may carry the
    next day's date. The direct
    download URLs above always point to the newest release; to pin an exact
    snapshot for reproducible builds, download from a
    <a
      class={linkClass}
      href="https://github.com/openbrewerydb/openbrewerydb/releases"
      target="_blank"
      rel="noopener noreferrer">tagged release</a
    > instead.
  </p>

  <h2 class="mt-10 text-xl font-semibold text-amber-800">Recent releases</h2>
  {#each releases as r (r.url)}
    <div class="mt-4 border-t border-amber-100 pt-4">
      <div class="flex flex-wrap items-baseline gap-x-3">
        <a class={linkClass} href={r.url} target="_blank" rel="noopener noreferrer"
          >{r.tag}</a
        >
        <span class="text-sm text-neutral-500">{fmtDate(r.date)}</span>
      </div>
      {#if r.notes}
        <ReleaseNotes text={r.notes} truncated={r.notes_truncated} />
      {/if}
    </div>
  {:else}
    <p class="mt-3 text-sm text-neutral-600">No releases published yet.</p>
  {/each}
  <p class="mt-6 text-sm">
    <a class={linkClass} href="/changelogs">See full changelogs →</a>
  </p>

  <h2 class="mt-10 text-xl font-semibold text-amber-800">Contribute</h2>
  <p class="mt-2 text-sm text-neutral-700">
    The dataset is community-maintained on GitHub and released under the
    <a
      class={linkClass}
      href="https://github.com/openbrewerydb/openbrewerydb/blob/master/LICENSE"
      target="_blank"
      rel="noopener noreferrer">MIT license</a
    >. Missing your favorite local spot? Check out the
    <a
      class={linkClass}
      href="https://github.com/openbrewerydb/openbrewerydb/blob/master/CONTRIBUTING.md"
      target="_blank"
      rel="noopener noreferrer">contributing guidelines</a
    >
    and submit a PR, or read the
    <a class={linkClass} href="/news/2026/12/introducing-dataset-releases"
      >release announcement</a
    >.
  </p>
</section>
