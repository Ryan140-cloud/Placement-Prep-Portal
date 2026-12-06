// Jobs page (legacy/pages/jobs.html + legacy/js/jobs.js).
// Remote jobs open to candidates in India, from Himalayas via /api/jobs.
//
// STALE REQUEST GUARD: requestIdRef goes up on every load, and activeRef is
// false once the user leaves the page. After each await we check both; if a
// newer search started (or the page was left), the old result is ignored.
import { useState, useEffect, useEffectEvent, useRef } from "react";
import JobCard from "../components/JobCard.jsx";
import { fetchJobs } from "../api/jobsApi.js";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

// Keyword chips fill in the search box.
const KEYWORD_CHIPS = ["Software", "Data", "Design"];

export default function JobsPage() {
  useDocumentTitle("Jobs & Internships | Placement Prep Portal"); // same <title> as the old HTML page
  // What is typed in the box (controlled input).
  const [input, setInput] = useState("");
  // Filter chips: on/off.
  const [internOn, setInternOn] = useState(false);   // type = "Intern"
  const [fresherOn, setFresherOn] = useState(false); // seniority = "Entry-level"
  // The search that is actually running/shown: { q, type, seniority }.
  const [search, setSearch] = useState({ q: "", type: "", seniority: "" });

  const [jobs, setJobs] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  // "loading" (first page) | "loading-more" | "error" | "done".
  // Starts as "loading" because the first search runs as soon as the page opens.
  const [status, setStatus] = useState("loading");
  const [message, setMessage] = useState("");      // error text for a failed first page
  const [moreFailed, setMoreFailed] = useState(false); // last "Load more" failed

  const requestIdRef = useRef(0);
  const activeRef = useRef(false); // true while the page is open
  // guids already on screen, so the same job never shows twice (reset per search).
  const seenGuidsRef = useRef(new Set());

  // PROMISE DEMO: async/await
  // `await fetchJobs(...)` waits for the jobs to arrive without
  // freezing the page. If the Promise rejects, we land in `catch`.
  // loadJobs only FETCHES and returns what happened; showJobsResult (below)
  // puts it on screen. Returns null if the reply is no longer wanted.
  async function loadJobs(pageToLoad, currentSearch) {
    const requestId = ++requestIdRef.current;
    const isStale = () => requestId !== requestIdRef.current || !activeRef.current;

    try {
      const data = await fetchJobs({ ...currentSearch, page: pageToLoad });
      if (isStale()) return null; // a newer search took over, or the page was left
      return { pageToLoad, data };
    } catch (error) {
      if (isStale()) return null;
      return { pageToLoad, error };
    }
  }

  // Updates the page with one loadJobs() result (runs in a .then callback).
  function showJobsResult(result) {
    if (!result) return; // stale reply: ignore it
    const { pageToLoad, data, error } = result;
    const isFirstPage = pageToLoad === 1;

    if (error) {
      if (isFirstPage) {
        setMessage(error.message);
        setHasMore(false);
        setStatus("error");
      } else {
        // Keep the jobs already shown; let the student retry.
        setMoreFailed(true);
        setStatus("done");
      }
      return;
    }

    // Skip any job we're already showing (same guid). Done here, not inside
    // a state updater, so StrictMode can't run it twice.
    const newJobs = data.jobs.filter((job) => {
      if (!job.guid || seenGuidsRef.current.has(job.guid)) return false;
      seenGuidsRef.current.add(job.guid);
      return true;
    });

    setPage(pageToLoad);
    setTotal(data.totalCount);
    setJobs((prev) => (isFirstPage ? newJobs : prev.concat(newJobs)));
    // Stop once a page comes back empty, or everything is showing.
    setHasMore(!(data.jobs.length === 0 || seenGuidsRef.current.size >= data.totalCount));
    setStatus("done");
  }

  // Starts again from page 1 with the given box text + filter chips.
  function startNewSearch(q, intern, fresher) {
    const newSearch = {
      q: q.trim(),
      type: intern ? "Intern" : "",
      seniority: fresher ? "Entry-level" : "",
    };
    seenGuidsRef.current = new Set();
    setSearch(newSearch);
    setTotal(0);
    setJobs([]);
    setStatus("loading"); // "Searching jobs...", Search button disabled
    setMoreFailed(false);
    loadJobs(1, newSearch).then(showJobsResult);
  }

  // "Load more": show the loading state, then fetch the next page.
  function loadMore() {
    setStatus("loading-more");
    setMoreFailed(false);
    loadJobs(page + 1, search).then(showJobsResult);
  }

  // useEffectEvent: a function an effect can call that always sees the latest
  // props/state, without making the effect re-run. Used for "run once on mount".
  // The starting state is already "loading" + an empty search, so it only fetches.
  const searchOnMount = useEffectEvent(() => {
    seenGuidsRef.current = new Set();
    loadJobs(1, search).then(showJobsResult);
  });

  // Show some jobs straight away. Cleanup marks the page as closed, so a
  // request still running when the user leaves is ignored.
  useEffect(() => {
    activeRef.current = true;
    searchOnMount();
    return () => {
      activeRef.current = false;
    };
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    startNewSearch(input, internOn, fresherOn);
  }

  // "Internships" / "Freshers" switch a filter on or off.
  function toggleIntern() {
    const next = !internOn;
    setInternOn(next);
    startNewSearch(input, next, fresherOn);
  }
  function toggleFresher() {
    const next = !fresherOn;
    setFresherOn(next);
    startNewSearch(input, internOn, next);
  }

  // Keyword chips fill in the box (clicking the active one again clears it).
  function clickKeyword(keyword, isActive) {
    const next = isActive ? "" : keyword;
    setInput(next);
    startNewSearch(next, internOn, fresherOn);
  }

  // Status line: "Searching jobs...", the error, or the summary.
  let statusText = "";
  let statusKind = "";
  if (status === "loading") {
    statusText = "Searching jobs...";
  } else if (status === "error") {
    statusText = message;
    statusKind = "error";
  } else if (status === "done" || status === "loading-more") {
    if (jobs.length === 0) {
      statusText = "No jobs found for that search. Try a different keyword or turn off a filter.";
      statusKind = "empty";
    } else {
      statusText = `Showing ${jobs.length} of ${total.toLocaleString("en-IN")} jobs`;
      if (search.q) statusText += ` for "${search.q}"`;
      if (search.type === "Intern") statusText += " · Internships";
      if (search.seniority === "Entry-level") statusText += " · Freshers";
    }
  }

  const isLoading = status === "loading" || status === "loading-more";
  const showLoadMore = hasMore && status !== "loading" && status !== "error";
  let loadMoreText = "Load more";
  if (status === "loading-more") loadMoreText = "Loading...";
  else if (moreFailed) loadMoreText = "Couldn't load more — try again";

  return (
    <main className="page-offset">
      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Opportunities</p>
            <h2>Jobs &amp; Internships</h2>
            <p>Remote jobs open to candidates in India.</p>
          </div>

          {/* Search + filters. Results come from /api/jobs (api/jobs.js),
              which fetches them from the Himalayas jobs API. */}
          <form className="jobs-search" id="jobs-search-form" role="search" onSubmit={handleSubmit}>
            <div className="hero-search-bar jobs-search-bar">
              <label htmlFor="jobs-q" className="visually-hidden">Job title or keyword</label>
              <input type="text" id="jobs-q" name="q" placeholder="Role or keyword (e.g. frontend)" maxLength={60} autoComplete="off" value={input} onChange={(e) => setInput(e.target.value)} />
              <button type="submit" id="jobs-search-btn" disabled={isLoading}>Search</button>
            </div>
            <div className="search-chips" role="group" aria-label="Quick filters">
              <button type="button" className="chip job-filter-chip" data-filter="type" data-value="Intern" aria-pressed={internOn} onClick={toggleIntern}>Internships</button>
              <button type="button" className="chip job-filter-chip" data-filter="seniority" data-value="Entry-level" aria-pressed={fresherOn} onClick={toggleFresher}>Freshers</button>
              {KEYWORD_CHIPS.map((keyword) => {
                // A keyword chip looks "on" when the running search matches it
                // (same as the old syncKeywordChips).
                const isActive = keyword.toLowerCase() === search.q.toLowerCase();
                return (
                  <button type="button" key={keyword} className="chip job-keyword-chip" data-keyword={keyword} aria-pressed={isActive} onClick={() => clickKeyword(keyword, isActive)}>
                    {keyword}
                  </button>
                );
              })}
            </div>
          </form>

          <p className={"jobs-status" + (statusKind ? " " + statusKind : "")} id="jobs-status" role="status" aria-live="polite">{statusText}</p>

          <div className="jobs-grid" id="jobs-grid" aria-busy={isLoading}>
            {/* guid is unique: duplicates were filtered out above */}
            {jobs.map((job) => <JobCard key={job.guid} job={job} />)}
          </div>

          <div className="jobs-more">
            <button type="button" className="btn btn-outline" id="jobs-load-more" hidden={!showLoadMore} disabled={status === "loading-more"} onClick={loadMore}>
              {loadMoreText}
            </button>
          </div>

          {/* Required by the Himalayas API terms: credit them as the source */}
          <p className="jobs-credit">Jobs data from <a href="https://himalayas.app" target="_blank" rel="noopener noreferrer">Himalayas</a></p>
        </div>
      </section>
    </main>
  );
}
