import { useQuery } from "@tanstack/preact-query";
import { Link, useSearchParams } from "wouter";
import { fetchQAEntries } from "./api";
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

export function QuestionList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawFilter = searchParams.get("filter") ?? "all";
  const filter: Filter = VALID_FILTERS.includes(rawFilter as Filter)
    ? (rawFilter as Filter)
    : "all";
  const rawSort = searchParams.get("sort") ?? "newest";
  const sort: Sort = VALID_SORTS.includes(rawSort as Sort)
    ? (rawSort as Sort)
    : "newest";

  const setFilter = (f: Filter) =>
    setSearchParams((p) => { p.set("filter", f); return p; }, { replace: true });
  const setSort = (s: Sort) =>
    setSearchParams((p) => { p.set("sort", s); return p; }, { replace: true });

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["qa-entries"],
    queryFn: fetchQAEntries,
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
          Failed to load Q&amp;A data: {(error as Error).message}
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
        <h1>Q<span>&amp;</span>A</h1>
        <p class="subtitle">
          {answeredCount} of {all.length} answered
          {unansweredCount > 0 && (
            <span class="subtitle-pending"> · {unansweredCount} unanswered</span>
          )}
        </p>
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
                  href={`/questions/${entry.id}`}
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
