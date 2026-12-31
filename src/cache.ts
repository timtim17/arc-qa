import { QueryClient } from "@tanstack/preact-query";
import {
  type PersistQueryClientOptions,
  type PersistedClient,
} from "@tanstack/preact-query-persist-client";
import { createAsyncStoragePersister } from "@tanstack/query-async-storage-persister";

export const QUERY_STALE_TIME = 60 * 60 * 1000; // 1 hour
export const QUERY_CACHE_MAX_AGE = 24 * 60 * 60 * 1000; // 24 hours
export const QUERY_CACHE_BUSTER = "1";

const STORAGE_KEY = "arc-qa-query-cache";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: QUERY_STALE_TIME,
      gcTime: QUERY_CACHE_MAX_AGE,
      retry: 2,
    },
  },
});

/**
 * localStorage can throw on access (privacy modes) or on writes (quota).
 * Persistence is best-effort; the in-memory cache still works without it.
 */
function getSafeStorage() {
  if (typeof window === "undefined") return undefined;

  try {
    const storage = window.localStorage;

    return {
      getItem(key: string) {
        try {
          return storage.getItem(key);
        } catch {
          return null;
        }
      },
      setItem(key: string, value: string) {
        try {
          storage.setItem(key, value);
        } catch {
          // Ignore quota or permission errors.
        }
      },
      removeItem(key: string) {
        try {
          storage.removeItem(key);
        } catch {
          // Ignore permission errors.
        }
      },
    };
  } catch {
    return undefined;
  }
}

const persister = createAsyncStoragePersister({
  storage: getSafeStorage(),
  key: STORAGE_KEY,
  throttleTime: 1000,
});

export const persistOptions: Omit<PersistQueryClientOptions, "queryClient"> = {
  persister,
  maxAge: QUERY_CACHE_MAX_AGE,
  buster: QUERY_CACHE_BUSTER,
  dehydrateOptions: {
    shouldDehydrateQuery: (query) =>
      query.queryKey[0] === "qa-entries" && query.state.status === "success",
  },
};

export type { PersistedClient };
