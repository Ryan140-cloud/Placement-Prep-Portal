/* =====================================================
   DASHBOARD PAGE (ported from legacy/js/dashboard.js)
   Like the old file, this part of the project leans on a few
   more advanced JavaScript ideas — arrow functions, array
   methods (map/filter/reduce), object/array destructuring,
   template literals, and the spread operator (...) for
   copying/updating objects.

   Where the numbers come from (frontend-only, no backend,
   everything lives in this browser's localStorage):
     - "users"            -> every account (Sign Up); we show the logged-in one
     - "loggedInUser"     -> who is signed in right now (no password), via useAuth()
     - "mockTestHistory"  -> saved every time a mock test ends
     - "resourceClicks"   -> counted on every "Explore" click
     - "githubCache"      -> last GitHub API result + when it was fetched (30 min)
   The last three are kept separately for each account:
   userKey() adds the email, e.g. "mockTestHistory:asha@example.com".
   ===================================================== */
import { useState, useEffect, useEffectEvent, useMemo, useRef } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { findUserByEmail, getUsers, saveUsers } from "../utils/authStorage.js";
import { getHistory, getClicks, calculateReadiness } from "../utils/readiness.js";
import { loadGithubData, readGithubCache, writeGithubCache } from "../utils/github.js";
import { fetchAdvice, randomPlacementTip } from "../utils/tips.js";
import WelcomeHeader from "../components/dashboard/WelcomeHeader.jsx";
import StatCards from "../components/dashboard/StatCards.jsx";
import Readiness from "../components/dashboard/Readiness.jsx";
import HistoryTable from "../components/dashboard/HistoryTable.jsx";
import GithubCard from "../components/dashboard/GithubCard.jsx";
import ProfileCard from "../components/dashboard/ProfileCard.jsx";
import TipOfTheDay from "../components/dashboard/TipOfTheDay.jsx";
import QuickActions from "../components/dashboard/QuickActions.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

// What the GitHub card should show right now, without fetching anything:
// no username -> empty state, fresh cache -> ready, otherwise -> loading.
function githubStateFor(acc, forceRefresh = false) {
  const username = (acc.githubUsername || "").trim();
  if (!username) return { status: "empty", data: null, message: "" };
  const cached = forceRefresh ? null : readGithubCache(username);
  if (cached) return { status: "ready", data: cached, message: "" };
  return { status: "loading", data: null, message: "", username };
}

export default function DashboardPage() {
  useDocumentTitle("Dashboard | Placement Prep Portal"); // same <title> as the old HTML page
  const { user, updateUser } = useAuth(); // the session (ProtectedRoute guarantees it exists)

  // The full account from "users" (has the phone number, unlike the session).
  // Re-read whenever the session changes, e.g. right after a profile save.
  // Falls back to the session itself if the account is missing.
  const account = useMemo(() => findUserByEmail(user.email || "") || user, [user]);

  // History + clicks are read once: they can't change while on this page.
  const [history] = useState(getHistory);
  const readiness = useMemo(() => calculateReadiness(history, getClicks()), [history]);

  const [editing, setEditing] = useState(false);
  const [focusGithubTick, setFocusGithubTick] = useState(0);
  // First GitHub card state is worked out straight away (empty / cached / loading).
  const [github, setGithub] = useState(() => githubStateFor(account));
  const [tip, setTip] = useState("Loading tip...");

  // STALE REQUEST GUARD (replaces the old global githubRequestId): each GitHub
  // load takes a new number; a result is only shown if its number is still
  // the latest AND the page is still open (activeRef, false after leaving).
  const githubRequestIdRef = useRef(0);
  const activeRef = useRef(false);

  // Fetches the profile + repos and puts the result in the card.
  // State only changes AFTER the await, once we know the reply is still wanted.
  const fetchGithubCard = async (username, requestId) => {
    const isStale = () => requestId !== githubRequestIdRef.current || !activeRef.current;
    try {
      const data = await loadGithubData(username);
      if (isStale()) return; // a newer request took over, or the page was left
      writeGithubCache(data);
      setGithub({ status: "ready", data, message: "" });
    } catch (error) {
      if (isStale()) return;
      // fetch() itself throws (TypeError) when the network is down.
      const message = error.isGithubError ? error.message : "Could not reach GitHub";
      setGithub({ status: "error", data: null, message });
    }
  };

  // Redraws the GitHub card after Save / Refresh: empty state, cached data,
  // or "Loading..." followed by a fresh fetch. forceRefresh skips the cache.
  const renderGithubCard = (acc, forceRefresh = false) => {
    const requestId = ++githubRequestIdRef.current;
    const next = githubStateFor(acc, forceRefresh);
    setGithub(next);
    if (next.status === "loading") return fetchGithubCard(next.username, requestId);
  };

  // useEffectEvent: lets the mount-only effect below read the latest "github"
  // state without re-running when it changes. Only fetches if nothing cached.
  const loadGithubOnMount = useEffectEvent(() => {
    if (github.status === "loading") {
      return fetchGithubCard(github.username, ++githubRequestIdRef.current);
    }
  });

  // PROMISE DEMO: Promise.allSettled
  // Starts the GitHub card and the Tip of the day at the same time.
  //   - Promise.all fails as soon as ONE Promise rejects, and the
  //     results of the others are lost.
  //   - Promise.allSettled waits for ALL of them to finish and
  //     reports each one as "fulfilled" or "rejected".
  // So one broken API can never stop us hearing about the other.
  // (Try it: in DevTools > Network, right-click the adviceslip
  // request > "Block request URL", then reload. The tip falls
  // back to a built-in one and is counted as rejected.)
  useEffect(() => {
    activeRef.current = true;
    let cancelled = false; // set by cleanup: this run is no longer current

    // Fills the Tip of the day. If the API fails we still show a built-in
    // tip, then re-throw so Promise.allSettled records it as "rejected".
    const loadTipOfTheDay = async () => {
      try {
        const advice = await fetchAdvice();
        if (!cancelled) setTip(advice);
      } catch (error) {
        if (!cancelled) setTip(randomPlacementTip());
        throw error;
      }
    };

    Promise.allSettled([loadGithubOnMount(), loadTipOfTheDay()]).then((results) => {
      // In development React StrictMode runs this effect twice (mount ->
      // cleanup -> mount) to catch bugs. The first run is cancelled, so we
      // skip its log and its results; production runs it only once.
      if (cancelled) return;
      const fulfilled = results.filter((result) => result.status === "fulfilled").length;
      const rejected = results.length - fulfilled;
      console.log(`Dashboard loaded: ${fulfilled} fulfilled, ${rejected} rejected`);
    });

    return () => {
      cancelled = true;
      activeRef.current = false; // ignore any GitHub reply still on its way
    };
    // Runs once on mount; later GitHub reloads come from Save / Refresh.
  }, []);

  // Save from the Edit Profile form. values = { college, course, gradYear, githubUsername }
  const handleSave = (values) => {
    // Spread copies every existing field, then the new values overwrite just these four.
    const updatedAccount = { ...account, ...values };

    // Swap this student's account inside "users" (map = new array, others unchanged).
    const email = (account.email || "").toLowerCase();
    saveUsers(getUsers().map((acc) => ((acc.email || "").toLowerCase() === email ? updatedAccount : acc)));

    // Keep the session in step (same shape, never a password). updateUser
    // also updates React state, so the header/navbar change instantly.
    const { college, course, gradYear, githubUsername } = updatedAccount;
    updateUser({ ...user, college, course, gradYear, githubUsername });

    setEditing(false);
    renderGithubCard(updatedAccount);
  };

  // "Add GitHub Username": open the form (if closed) and focus the GitHub field.
  const openGithubField = () => {
    setEditing(true);
    setFocusGithubTick((t) => t + 1);
  };

  return (
    <main className="page-offset">
      <section className="section" style={{ paddingTop: "44px" }}>
        <div className="container">
          <WelcomeHeader account={account} />
          <StatCards history={history} overall={readiness.overall} />

          <div className="dashboard-grid">
            {/* Left column: progress + history + GitHub */}
            <div>
              <Readiness readiness={readiness} />
              <HistoryTable history={history} />
              <GithubCard github={github} onRefresh={() => renderGithubCard(account, true)} onAddUsername={openGithubField} />
            </div>

            {/* Right column: profile + tip + quick actions */}
            <div>
              <ProfileCard
                account={account}
                editing={editing}
                onEdit={() => {
                  setFocusGithubTick(0); // plain "Edit Profile": don't jump to the GitHub field
                  setEditing(true);
                }}
                onCancel={() => setEditing(false)}
                onSave={handleSave}
                focusGithubTick={focusGithubTick}
              />
              <TipOfTheDay tip={tip} />
              <QuickActions />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
