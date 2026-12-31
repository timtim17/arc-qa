import { useEffect } from "preact/hooks";
import { PersistQueryClientProvider } from "@tanstack/preact-query-persist-client";
import { Router, Route, Switch, Link, useLocation, useParams } from "wouter";
import { SiteHeader } from "./SiteHeader";
import { QuestionList } from "./QuestionList";
import { QuestionDetail } from "./QuestionDetail";
import { persistOptions, queryClient } from "./cache";
import { FALLBACK_YEAR, SEASONS, parseSeasonYear } from "./years";
import { legacyRedirectTarget, routerHook } from "./router";
import "@awesome.me/webawesome/dist/styles/webawesome.css";
import "./theme.css";
import "./index.css";
import "@awesome.me/webawesome/dist/components/spinner/spinner.js";
import "@awesome.me/webawesome/dist/components/callout/callout.js";
import "@awesome.me/webawesome/dist/components/icon/icon.js";
import "@awesome.me/webawesome/dist/components/button/button.js";

function Redirecting() {
  return (
    <div class="status-container">
      <wa-spinner style="font-size: 2rem;" />
      <p>Redirecting…</p>
    </div>
  );
}

function LegacyHomeRedirect() {
  const [, navigate] = useLocation();

  useEffect(() => {
    navigate(legacyRedirectTarget(`/${FALLBACK_YEAR}`, window.location.search), {
      replace: true,
    });
  }, [navigate]);

  return <Redirecting />;
}

function LegacyQuestionRedirect() {
  const { id } = useParams<{ id: string }>();
  const [, navigate] = useLocation();

  useEffect(() => {
    navigate(
      legacyRedirectTarget(`/${FALLBACK_YEAR}/questions/${id}`, window.location.search),
      { replace: true },
    );
  }, [id, navigate]);

  return <Redirecting />;
}

function YearQuestionList() {
  const { year } = useParams<{ year: string }>();
  const season = parseSeasonYear(year);

  if (!season) return <YearUnavailable year={year} />;
  return <QuestionList year={season.year} />;
}

function YearQuestionDetail() {
  const { year, id } = useParams<{ year: string; id: string }>();
  const season = parseSeasonYear(year);

  if (!season) return <YearUnavailable year={year} />;
  return <QuestionDetail year={season.year} id={id} />;
}

function YearUnavailable({ year }: { year?: string }) {
  return (
    <div class="status-container">
      <wa-callout variant="warning">
        <wa-icon slot="icon" name="triangle-exclamation" />
        {year ? `Q&A for ${year} is not available.` : "That page is not available."}
      </wa-callout>
      <div class="unavailable-links">
        {SEASONS.map((season) => (
          <Link key={season.year} href={`/${season.year}`}>
            <wa-button variant="brand">{season.year} Q&amp;A</wa-button>
          </Link>
        ))}
      </div>
    </div>
  );
}

function NotFound() {
  return <YearUnavailable />;
}

export function App() {
  return (
    <PersistQueryClientProvider client={queryClient} persistOptions={persistOptions}>
      <Router hook={routerHook}>
        <SiteHeader />
        <Switch>
          <Route path="/:year" component={YearQuestionList} />
          <Route path="/:year/questions/:id" component={YearQuestionDetail} />
          <Route path="/questions/:id" component={LegacyQuestionRedirect} />
          <Route path="/" component={LegacyHomeRedirect} />
          <Route path="/:rest*" component={NotFound} />
        </Switch>
      </Router>
    </PersistQueryClientProvider>
  );
}
