// Statistics strip. Each number counts up once when scrolled into view
// (useCountUp), and each item fades in (Reveal). Ported from parts 11-12.
import Reveal from "../Reveal.jsx";
import useCountUp from "../../hooks/useCountUp.js";
import { STATS } from "../../data/homeData.js";

// One stat. Its own component because every stat needs its own counter hook.
function StatItem({ value, suffix, label }) {
  const { ref, value: current } = useCountUp(value);
  return (
    <Reveal className="stat-item">
      <div className="stat-number" ref={ref}>{current}{suffix}</div>
      <div className="stat-label">{label}</div>
    </Reveal>
  );
}

export default function Stats() {
  return (
    <section className="container">
      <div className="stats-grid">
        {STATS.map((s) => <StatItem key={s.label} {...s} />)}
      </div>
    </section>
  );
}
