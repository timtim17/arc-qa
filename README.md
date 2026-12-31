# ARC Q&A

A web front-end to read answers to the [ARC Robotics Competition](https://arc-robotics.org) Q&A.

Teams submit questions outside of this system through a Google Form. After internal discussion,
answers are published to a [Google Sheet](https://docs.google.com/spreadsheets/u/1/d/e/2PACX-1vSs4GiIhq2d259VWLSBI5EBmx3HQpX_QMh2yYZs21ygkvznMiPOgpa0M6S1P7yGiI6EpY1ovGUGba46/pubhtml?gid=2031279298&single=true),
published publicly. This system will read that data from the sheet as CSV, and render a simple UI
that lists the answered questions. A user can click on a question to see its details and the answer.

## Architecture

A static client-side SPA, deployable to GitHub Pages or any static host.

- **[Preact](https://preactjs.com/)**
- **[TanStack Query (Preact)](https://tanstack.com/query/latest/docs/framework/preact/installation)** — data fetching, caching, and loading/error states
- **[wouter](https://github.com/molefrog/wouter)** — minimal client-side routing (`/:year` and `/:year/questions/:id`)
- **[Web Awesome](https://webawesome.com/)** — web components UI library
- **[Papa Parse](https://www.papaparse.com/)** — CSV parsing
- **[Bun](https://bun.com)** — runtime, bundler, and dev server

Data is fetched on the client from the publicly published Google Sheet CSV endpoint. No backend or authentication is required.

Each season has its own published sheet. Seasons are registered in `src/years.ts` with their year and published CSV URL. To add a season, publish its sheet as CSV (**File → Share → Publish to web → CSV**) and add an entry to `SEASONS`. The newest entry is listed first.

URLs are year-scoped: `/2027` lists that season's questions, and `/2027/questions/2` opens a specific question. Legacy URLs without a year (`/`, `/questions/2`, and their hash-routing equivalents) permanently redirect to the equivalent 2027 URL, preserving filter and sort query parameters.

Fetched sheets are cached in `localStorage` via TanStack Query's persistence plugin. Cached data is considered stale after one hour and revalidated in the background; the saved cache is discarded after 24 hours without a refresh. Bump `QUERY_CACHE_BUSTER` in `src/cache.ts` if the stored query shape changes.

## Data

The Google Sheet has the following columns: `ID, Submitting Team, Manual Referenced, Question, Answer`.
Only answered questions are included in the sheet. Each question has a unique ID used as the route identifier.

## Build

Install dependencies:

```bash
bun install
```

Start the development server:

```bash
bun dev
```

Build for production (outputs to `dist/`):

```bash
bun build ./src/index.html --outdir=dist --sourcemap --target=browser --minify
```
