// GitHub Profile card. Only DRAWS the state it is given; the fetching
// (loadGithubData + cache) happens in DashboardPage so it can be part of
// the Promise.allSettled initial load.
// All GitHub text is plain JSX text (React escapes it — replaces textContent).
// github = { status: "empty" | "loading" | "ready" | "error", data, message }
import { safeGithubLink, safeAvatarUrl, countTopLanguages } from "../../utils/github.js";

// An <a> to GitHub only for real github.com links. Otherwise nothing, or plain
// text when plainFallback is set (repo names should still be shown).
function GithubLink({ url, className, plainFallback, children }) {
  const safeUrl = safeGithubLink(url);
  if (!safeUrl) return plainFallback ? <span className={className}>{children}</span> : null;
  return <a href={safeUrl} className={className} target="_blank" rel="noopener noreferrer">{children}</a>;
}

function GithubProfile({ data }) {
  const { profile, repos, fetchedAt } = data; // destructuring
  const avatarUrl = safeAvatarUrl(profile.avatarUrl);
  const languages = countTopLanguages(repos);
  const time = new Date(fetchedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <>
      <div className="github-header">
        {avatarUrl && <img className="github-avatar" src={avatarUrl} alt={`${profile.login}'s GitHub avatar`} width="64" height="64" />}
        <div className="github-info">
          <h4 className="github-name">{profile.name || profile.login}</h4>
          <p className="github-login">{`@${profile.login}`}</p>
          {profile.bio && <p className="github-bio">{profile.bio}</p>}
          <GithubLink url={profile.htmlUrl} className="github-profile-link">View profile on GitHub ↗</GithubLink>
        </div>
      </div>

      <div className="github-stats">
        {[["Public repos", profile.publicRepos], ["Followers", profile.followers]].map(([label, value]) => (
          <div className="github-stat" key={label}>
            <span className="github-stat-num">{String(Number(value) || 0)}</span>
            <span className="github-stat-label">{label}</span>
          </div>
        ))}
      </div>

      <div className="github-section">
        <h4 className="github-section-title">Top languages</h4>
        {languages.length === 0 ? (
          <p className="github-muted">No language data in these repos yet.</p>
        ) : (
          <ul className="github-languages">
            {languages.map(([language, count]) => (
              <li className="github-lang-chip" key={language}>{`${language} · ${count}`}</li>
            ))}
          </ul>
        )}
      </div>

      <div className="github-section">
        <h4 className="github-section-title">Latest repositories</h4>
        {repos.length === 0 ? (
          <p className="github-muted">No public repositories yet.</p>
        ) : (
          <ul className="github-repos">
            {repos.map((repo, i) => (
              // repo names are unique per user; index added in case data is odd
              <li className="github-repo" key={`${repo.name}-${i}`}>
                <GithubLink url={repo.htmlUrl} className="github-repo-name" plainFallback>{repo.name}</GithubLink>
                <p className="github-repo-desc">{repo.description || "No description"}</p>
                <p className="github-repo-meta">
                  <span>{repo.language || "—"}</span>
                  <span>{`★ ${Number(repo.stars) || 0}`}</span>
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="github-updated">{`Last updated at ${time}`}</p>
    </>
  );
}

export default function GithubCard({ github, onRefresh, onAddUsername }) {
  const { status, data, message } = github;

  let content = null;
  if (status === "empty") {
    content = (
      <div className="github-empty">
        <p>Add your GitHub username to show your profile and latest projects here.</p>
        <button type="button" className="btn btn-primary btn-sm" onClick={onAddUsername}>Add GitHub Username</button>
      </div>
    );
  } else if (status === "loading") {
    content = <p className="github-status">Loading GitHub profile...</p>;
  } else if (status === "error") {
    content = <p className="github-status error">{message}</p>;
  } else if (status === "ready") {
    content = <GithubProfile data={data} />;
  }

  return (
    <div className="dash-panel github-card" id="github-card">
      <div className="github-card-head">
        <h3>GitHub Profile</h3>
        {/* Hidden without a username; disabled while loading */}
        <button type="button" className="btn btn-outline btn-sm" id="github-refresh-btn" hidden={status === "empty" || status === "idle"} disabled={status === "loading"} onClick={onRefresh}>Refresh</button>
      </div>
      <div id="github-content" aria-live="polite">{content}</div>
    </div>
  );
}
