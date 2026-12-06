// Mock Test History table. The old code glued HTML strings together with
// innerHTML; here .map() returns real JSX rows. React escapes every value,
// so even edited/corrupt localStorage data can't inject HTML (no XSS).
import { Link } from "react-router-dom";

// Display name for each saved test. Older attempts have no "test" field —
// they were all Aptitude, so that's the default.
const TEST_LABELS = {
  "Aptitude": "Aptitude Mock Test",
  "Coding Basics": "Coding Basics Test",
  "Interview Basics": "Interview Basics Test",
};

export default function HistoryTable({ history }) {
  const isEmpty = history.length === 0;

  return (
    <div className="dash-panel">
      <h3>Mock Test History</h3>
      <table className="history-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Test</th>
            <th>Score</th>
            <th>Result</th>
          </tr>
        </thead>
        <tbody id="history-body">
          {history.map((attempt, i) => {
            const { date, time, test, score, total } = attempt; // object destructuring
            const percent = Math.round((score / total) * 100);
            const pillClass = percent >= 60 ? "" : "low";
            // time + position: unique even if two attempts share a timestamp
            return (
              <tr key={`${time}-${i}`}>
                {/* String() so a corrupt value (e.g. an object) can't crash rendering */}
                <td>{String(date)}</td>
                <td>{TEST_LABELS[test] || TEST_LABELS["Aptitude"]}</td>
                <td>{`${String(score)} / ${String(total)}`}</td>
                <td><span className={`score-pill ${pillClass}`}>{percent}%</span></td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="history-empty" id="history-empty" style={{ display: isEmpty ? "block" : "none" }}>
        You haven't taken a mock test yet. <Link to="/#mock-tests" style={{ color: "var(--teal-dark)", fontWeight: 600 }}>Start one now.</Link>
      </p>
    </div>
  );
}
