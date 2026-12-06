// Top row: readiness ring + attempts / best / average (was renderStatsAndProgress).
// The ring is a CSS conic-gradient whose stop point is the percentage.

export default function StatCards({ history, overall }) {
  // Scores are converted to "out of 10" so tests of different lengths compare fairly.
  const scoresOutOf10 = history.map(({ score, total }) => (score / total) * 10);
  const hasScores = scoresOutOf10.length > 0;
  const best = hasScores ? Math.max(...scoresOutOf10).toFixed(1) + "/10" : "—";
  const average = hasScores
    ? (scoresOutOf10.reduce((sum, s) => sum + s, 0) / scoresOutOf10.length).toFixed(1) + "/10"
    : "—";

  return (
    <div className="dashboard-stats">
      <article className="dash-stat-card ring-card">
        <div
          className="dash-ring-lg"
          id="readiness-ring"
          style={{ background: `conic-gradient(var(--teal) ${overall}%, var(--border) ${overall}% 100%)` }}
        >
          <span id="readiness-percent">{overall}%</span>
        </div>
        <div>
          <h4>Overall Readiness</h4>
          <p>Based on your mock test scores</p>
        </div>
      </article>

      <article className="dash-stat-card">
        <span className="stat-number" id="stat-attempts">{history.length}</span>
        <h4>Mock Tests Taken</h4>
        <p>Total attempts so far</p>
      </article>

      <article className="dash-stat-card">
        <span className="stat-number" id="stat-best">{best}</span>
        <h4>Best Score</h4>
        <p>Out of 10</p>
      </article>

      <article className="dash-stat-card">
        <span className="stat-number" id="stat-avg">{average}</span>
        <h4>Average Score</h4>
        <p>Out of 10</p>
      </article>
    </div>
  );
}
