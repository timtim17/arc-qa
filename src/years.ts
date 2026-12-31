export interface Season {
  year: number;
  /** Public season name shown in the season selector. */
  label: string;
  csvUrl: string;
}

/**
 * Seasons with a publicly published CSV endpoint, ordered newest first.
 * To add a season, publish its Google Sheet as CSV and add an entry here.
 */
export const SEASONS: readonly Season[] = [
  {
    year: 2027,
    label: "Season 2",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vSs4GiIhq2d259VWLSBI5EBmx3HQpX_QMh2yYZs21ygkvznMiPOgpa0M6S1P7yGiI6EpY1ovGUGba46/pub?gid=2031279298&single=true&output=csv",
  },
];

/**
 * Year used for URLs that predate year-scoped routing. This stays fixed so
 * legacy links keep pointing at the season they were shared for.
 */
export const FALLBACK_YEAR = 2027;

export function getSeason(year: number): Season | undefined {
  return SEASONS.find((season) => season.year === year);
}

export function parseSeasonYear(raw: string | undefined): Season | undefined {
  if (!raw || !/^\d{4}$/.test(raw)) return undefined;
  return getSeason(Number(raw));
}
