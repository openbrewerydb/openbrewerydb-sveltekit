---
template: news
title: Versioned Dataset Releases - Stable Downloads, Checksums, and 12,875 Breweries
description: "The dataset now ships as automated, versioned GitHub Releases with stable download URLs, SHA256 checksums, and complete bundles. First release: v2026.12.31."
date: 2026-12-30T19:00:00-08:00
authors: ['chrisjm']
---

Heya, all! I finally pushed through something I've been wanting to do for a while to make Open Brewery DB feel "more legit." OBDB now publishes the dataset through an automated, versioned release pipeline! 🎉

The first release published with the new system, `v2026.12.31`, contains **12,875 breweries across 25 countries**. The goal is to turn the dataset into a stable, verifiable, versioned snapshot you can download with confidence.

Let's dive in! 🍻

## 🏷️ Versioned GitHub Releases

Dataset snapshots now use calendar versioning (`vYYYY.MM.DD`, with `.N` for same-day corrections). The first release is `v2026.12.31`.

Tag dates use UTC, so a release published in the evening Pacific time may carry the next day's date.

Every release is a proper GitHub Release, so you can grab an exact, known-good snapshot instead of pulling from `main` or `raw` and hoping for the best.

The initial release:

- 🔗 [Release v2026.12.31](https://github.com/openbrewerydb/openbrewerydb/releases/tag/v2026.12.31)

## 📥 Stable Download URLs

The newest CSV, JSON, and SQL files are always available at the same URLs so that you can bookmark them, script them, and pin them in your pipeline:

- `https://github.com/openbrewerydb/openbrewerydb/releases/latest/download/breweries.csv`
- `https://github.com/openbrewerydb/openbrewerydb/releases/latest/download/breweries.json`
- `https://github.com/openbrewerydb/openbrewerydb/releases/latest/download/breweries.sql`

## 🔐 Verifiable Downloads

Every release includes `SHA256SUMS`. This way you can verify a download with:

```sh
sha256sum -c SHA256SUMS
```

## 📦 Complete Release Bundles

Each release includes:

- `breweries.csv`
- `breweries.json`
- `breweries.sql`
- `openbrewerydb-v2026.12.31.zip` — all three formats plus the MIT license
- `openbrewerydb-data-v2026.12.31.zip` — per-country/region CSVs plus the MIT license
- `SHA256SUMS`

## 🤖 Automated Publishing (and Safer Maintaining)

For a little more of a dev-log, a tag-triggered GitHub Actions workflow rebuilds and validates the release assets, generates release notes, and publishes the GitHub Release. On the maintainer side, `npm run workflow:release` checks branch and remote state, regenerates dataset files, verifies artifacts and checksums, requires typed confirmation, and publishes annotated tags without force pushes.

Future releases will compare against the previous tag and automatically report added, removed, and changed breweries by country and region, along with schema changes.

All of this is documented in [`RELEASE.md`](https://github.com/openbrewerydb/openbrewerydb/blob/master/RELEASE.md): release assets, publishing steps, verification, safety rules, and recovery behavior.

- 🔗 [Pull request #314](https://github.com/openbrewerydb/openbrewerydb/pull/314)

## 📊 Dataset Snapshot

- **12,875 breweries** (up 1,131 since June!)
- **25 countries**
- **220 source CSV files**

Also new since June: brewery geo coordinates were backfilled across **34 US states**, so the dataset is far more map-ready.

Top countries:

- United States: 8,476
- Germany: 1,447
- Netherlands: 841
- Australia: 514
- Belgium: 478

## 👏 Contributor Round-up

OpenBreweryDB runs entirely on volunteer effort. A _huge_ thanks to everyone pushing the data and the code forward since June:

- [@alexjustesen](https://github.com/alexjustesen) — New England (MA, CT, RI, VT, NH), PA, SC, VA, and NJ updates; closed 93 stale New York locations; added Puerto Rico, Bermuda, and the Bahamas. Not to mention keeping the API updated! Thank you for your tokens, sir! 🍻
- [@nlbrouwerij](https://github.com/nlbrouwerij) — 845 new Netherlands breweries ([#312](https://github.com/openbrewerydb/openbrewerydb/pull/312))
- [@omphteliba](https://github.com/omphteliba) — Germany fixes: truncated names, addresses, closures, and König Ludwig corrections
- [@andre2694](https://github.com/andre2694) — 58 Portuguese breweries ([#282](https://github.com/openbrewerydb/openbrewerydb/pull/282))
- [@hendrik-ro](https://github.com/hendrik-ro) — Stockholm County, Sweden ([#293](https://github.com/openbrewerydb/openbrewerydb/pull/293))
- [@gorgobacka](https://github.com/gorgobacka) — Germany fixes and address normalization
- [@obcbeer](https://github.com/obcbeer) — Original Beer Company, South Korea ([#298](https://github.com/openbrewerydb/openbrewerydb/pull/298))
- [@vlookup](https://github.com/vlookup) — Jacksonville, FL closures
- [@UPB-FLL](https://github.com/UPB-FLL) — Uncommon Path Brewing, Fort Lauderdale, FL ([#299](https://github.com/openbrewerydb/openbrewerydb/pull/299))
- [@cmedfisch](https://github.com/cmedfisch) — Brujos Brewing, Portland, OR ([#294](https://github.com/openbrewerydb/openbrewerydb/pull/294))
- [@magnorthbrewing-afk](https://github.com/magnorthbrewing-afk) — Magnetic North Brewing Co, Anchorage, AK ([#303](https://github.com/openbrewerydb/openbrewerydb/pull/303))
- [@k-kreitzer](https://github.com/k-kreitzer) — Arlington, VA cleanup ([#324](https://github.com/openbrewerydb/openbrewerydb/pull/324))
- [@vtbassmatt](https://github.com/vtbassmatt) — North Carolina brewery link fix ([#284](https://github.com/openbrewerydb/openbrewerydb/pull/284))
- [@AndreaBozzo](https://github.com/AndreaBozzo) — swapped-coordinate fixes for Goat Island Brewing and Vadia ([#345](https://github.com/openbrewerydb/openbrewerydb/pull/345))

...and everyone else who filed an issue, opened a PR, or suggested a fix. Every single brewery counts!

> *Note:* If you've contributed and don't see your name under the [Contributors section](https://www.openbrewerydb.org#contributors-title) on the homepage, please reach out so we can make sure you're properly credited!

## 🍻 Get Involved

Want to help out or just hang out with the community?

- *Add data:* If your favorite local spot is missing, check out our [Contributing Guidelines](https://github.com/openbrewerydb/openbrewerydb/blob/master/CONTRIBUTING.md) and submit a PR.
- *Join the chat:* Connect with us on [Discord](https://discord.gg/3G3syaD) or follow along on [Bluesky](https://bsky.app/profile/openbrewerydb.org) and [GitHub](https://github.com/openbrewerydb).

I think that'll do it this time. Thank you all for your continued support and contributions!

Cheers! 🍻

> *Note:* This story was drafted with AI assistance and reviewed and edited by a human before publishing.
