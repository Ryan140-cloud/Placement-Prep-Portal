// "Preparation Paths" category cards, rendered from CATEGORIES data.
import Reveal from "../Reveal.jsx";
import { CATEGORIES } from "../../data/homeData.js";

export default function Categories() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Preparation Paths</p>
          <h2>Everything You Need for Placement Preparation</h2>
          <p>Four focused categories that cover exactly what a campus placement drive tests.</p>
        </div>

        <div className="categories-grid">
          {CATEGORIES.map((cat) => (
            <Reveal as="article" className="category-card" key={cat.title}>
              <h3>{cat.title}</h3>
              <ul>
                {cat.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
