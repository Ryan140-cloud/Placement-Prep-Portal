// Tip of the Day panel. The text comes from DashboardPage
// (Advice Slip API, or a built-in tip if that fails).
export default function TipOfTheDay({ tip }) {
  return (
    <div className="dash-panel" id="tip-card">
      <h3>Tip of the Day</h3>
      <p id="tip-text" aria-live="polite" style={{ color: "var(--text-muted)" }}>{tip}</p>
    </div>
  );
}
