import { useQuery } from "@tanstack/preact-query";
import { useEffect } from "preact/hooks";
import { Link, useLocation, useSearchParams } from "wouter";
import { fetchQAEntries, qaEntriesQueryKey } from "./api";
import { SeasonSelector } from "./SeasonSelector";
import { usesHashRouting } from "./router";
import type { QAEntry } from "./types";
import "@awesome.me/webawesome/dist/components/spinner/spinner.js";
import "@awesome.me/webawesome/dist/components/callout/callout.js";
import "@awesome.me/webawesome/dist/components/card/card.js";
import "@awesome.me/webawesome/dist/components/badge/badge.js";
import "@awesome.me/webawesome/dist/components/icon/icon.js";
import "@awesome.me/webawesome/dist/components/button/button.js";
import "@awesome.me/webawesome/dist/components/dropdown/dropdown.js";
import "@awesome.me/webawesome/dist/components/dropdown-item/dropdown-item.js";

type Filter = "all" | "answered" | "unanswered";
type Sort = "newest" | "oldest";

const VALID_FILTERS: Filter[] = ["all", "answered", "unanswered"];
const VALID_SORTS: Sort[] = ["newest", "oldest"];

const SORT_LABELS: Record<Sort, string> = {
  newest: "Newest first",
  oldest: "Oldest first",
};

function sortEntries(entries: QAEntry[], sort: Sort): QAEntry[] {
  return sort === "newest" ? [...entries].reverse() : [...entries];
}

function getStoredValue<T extends string>(key: string, valid: T[], fallback: T): T {
  const stored = localStorage.getItem(key);
  return valid.includes(stored as T) ? (stored as T) : fallback;
}

function buildSearchParams(filter: Filter, sort: Sort): string {
  const params = new URLSearchParams();
  if (filter !== "all") params.set("filter", filter);
  if (sort !== "newest") params.set("sort", sort);
  return params.toString();
}

export function QuestionList({ year }: { year: number }) {
  const [location, navigate] = useLocation();
  const [searchParams] = useSearchParams();
  const rawFilter = searchParams.get("filter");
  const rawSort = searchParams.get("sort");
  const filter: Filter = VALID_FILTERS.includes(rawFilter as Filter)
    ? (rawFilter as Filter)
    : getStoredValue("arc-qa-filter", VALID_FILTERS, "all");
  const sort: Sort = VALID_SORTS.includes(rawSort as Sort)
    ? (rawSort as Sort)
    : getStoredValue("arc-qa-sort", VALID_SORTS, "newest");

  const buildUrl = (path: string, query: string) =>
    query ? `${path}?${query}` : usesHashRouting ? `${path}?` : path;

  const setParams = (nextFilter: Filter, nextSort: Sort) => {
    // Update storage first so removing URL params doesn't fall back to stale values
    localStorage.setItem("arc-qa-filter", nextFilter);
    localStorage.setItem("arc-qa-sort", nextSort);
    const query = buildSearchParams(nextFilter, nextSort);
    navigate(buildUrl(location, query), { replace: true });
  };
  const setFilter = (f: Filter) => setParams(f, sort);
  const setSort = (s: Sort) => setParams(filter, s);

  useEffect(() => {
    localStorage.setItem("arc-qa-filter", filter);
    localStorage.setItem("arc-qa-sort", sort);
  }, [filter, sort]);

  // Keep the URL shareable and in sync with the restored settings
  useEffect(() => {
    const desired = buildSearchParams(filter, sort);
    if (searchParams.toString() !== desired) {
      navigate(buildUrl(location, desired), { replace: true });
    }
  }, [filter, sort, location, navigate, searchParams]);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: qaEntriesQueryKey(year),
    queryFn: () => fetchQAEntries(year),
  });

  if (isLoading) {
    return (
      <div class="status-container">
        <wa-spinner style="font-size: 2rem;" />
        <p>Loading Q&amp;A entries…</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div class="status-container">
        <wa-callout variant="danger">
          <wa-icon slot="icon" name="circle-exclamation" />
          Failed to load {year} Q&amp;A data: {(error as Error).message}
        </wa-callout>
      </div>
    );
  }

  const all = data ?? [];
  const answeredCount = all.filter((e) => e.answer !== "").length;
  const unansweredCount = all.length - answeredCount;

  const filtered =
    filter === "answered"
      ? all.filter((e) => e.answer !== "")
      : filter === "unanswered"
      ? all.filter((e) => e.answer === "")
      : all;
  const visible = sortEntries(filtered, sort);

  return (
    <main class="page">
      <div class="page-header">
        <div>
          <h1>Q<span>&amp;</span>A</h1>
          <p class="subtitle">
            {answeredCount} of {all.length} answered
            {unansweredCount > 0 && (
              <span class="subtitle-pending"> · {unansweredCount} unanswered</span>
            )}
          </p>
        </div>
        <SeasonSelector
          year={year}
          onSelect={(nextYear) =>
            navigate(buildUrl(`/${nextYear}`, buildSearchParams(filter, sort)))
          }
        />
      </div>

      <div class="filter-bar" role="group" aria-label="Filter questions">
        <button
          class={`filter-btn${filter === "all" ? " filter-btn--active" : ""}`}
          onClick={() => setFilter("all")}
        >
          All <span class="filter-btn-count">({all.length})</span>
        </button>
        <button
          class={`filter-btn${filter === "answered" ? " filter-btn--active" : ""}`}
          onClick={() => setFilter("answered")}
        >
          Answered <span class="filter-btn-count">({answeredCount})</span>
        </button>
        <button
          class={`filter-btn${filter === "unanswered" ? " filter-btn--active" : ""}`}
          onClick={() => setFilter("unanswered")}
        >
          Unanswered <span class="filter-btn-count">({unansweredCount})</span>
        </button>
        <div class="sort-control">
          <wa-dropdown
            class="sort-dropdown"
            size="s"
            placement="bottom-end"
            distance={4}
          >
            <wa-button
              slot="trigger"
              class="sort-trigger"
              size="s"
              appearance="filled"
              pill
              with-caret
            >
              {SORT_LABELS[sort]}
            </wa-button>
            {VALID_SORTS.map((s) => (
              <wa-dropdown-item
                key={s}
                value={s}
                onClick={() => setSort(s)}
              >
                <wa-icon
                  slot="icon"
                  name="check"
                  style={sort === s ? "" : "visibility: hidden;"}
                />
                {SORT_LABELS[s]}
              </wa-dropdown-item>
            ))}
          </wa-dropdown>
        </div>
      </div>

      {visible.length === 0 ? (
        <div class="empty-filter">
          <wa-icon name="circle-check" style="font-size: 2rem; color: var(--wa-color-success-600);" />
          <p>No unanswered questions — all caught up!</p>
        </div>
      ) : (
        <ul class="question-list" role="list">
          {visible.map((entry) => {
            const answered = entry.answer !== "";
            return (
              <li key={entry.id}>
                <Link
                  href={
                    usesHashRouting
                      ? `/${year}/questions/${entry.id}?`
                      : `/${year}/questions/${entry.id}`
                  }
                  class="question-card-link"
                >
                  <wa-card>
                    <div class="question-card-meta">
                      <wa-badge variant="neutral">#{entry.id}</wa-badge>
                      {!answered && (
                        <wa-badge variant="warning">
                          <wa-icon slot="prefix" name="clock" />
                          Unanswered
                        </wa-badge>
                      )}
                      {entry.manualReferenced && (
                        <wa-badge variant="brand">{entry.manualReferenced}</wa-badge>
                      )}
                    </div>
                    <p class="question-text">{entry.question}</p>
                  </wa-card>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
