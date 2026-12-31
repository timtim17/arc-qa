import { useBrowserLocation } from "wouter/use-browser-location";
import { useHashLocation } from "wouter/use-hash-location";

/**
 * GitHub Pages project sites live under a subpath (e.g. /arc-qa/) where
 * server-side SPA fallback isn't available, so hash routing is required.
 * Root deployments (custom domains and localhost) can use clean browser URLs.
 */
function detectHashRouting(): boolean {
  if (import.meta.url.startsWith("file:") || import.meta.url.includes("/_bun/")) return false;
  try {
    return new URL(".", import.meta.url).pathname !== "/";
  } catch {
    return false;
  }
}

export const usesHashRouting = detectHashRouting();

export const routerHook = usesHashRouting ? useHashLocation : useBrowserLocation;

/** Redirect legacy hash URLs (e.g. /#/questions/38) to clean paths on root deployments. */
export function normalizeLegacyHashUrl() {
  if (usesHashRouting || !window.location.hash.startsWith("#/")) return;
  const path = window.location.hash.slice(1);
  const search = path === "/" ? window.location.search : "";
  window.history.replaceState(null, "", path + search);
}

/** Append the current query string to a redirect target, dropping an empty "?". */
export function legacyRedirectTarget(pathname: string, search: string): string {
  return search && search !== "?" ? `${pathname}${search}` : pathname;
}
