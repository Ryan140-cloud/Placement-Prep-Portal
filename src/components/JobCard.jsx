// One job card. All text from the API is rendered as normal JSX text:
// React escapes it automatically, so it can never run as HTML. This replaces
// the old makeEl()/textContent approach. Links/logos must be https:// only.
import { useState } from "react";
import { safeHttpsUrl, formatSalary, formatPostedDate } from "../utils/jobFormat.js";

export default function JobCard({ job }) {
  const logoUrl = safeHttpsUrl(job.companyLogo);
  const applyUrl = safeHttpsUrl(job.applicationLink);
  // If the logo image fails to load it is simply removed, leaving the text.
  const [logoFailed, setLogoFailed] = useState(false);
  const salary = formatSalary(job);
  const posted = formatPostedDate(job.pubDate);

  return (
    <article className="job-card">
      {/* Logo + title + company side by side */}
      <div className="job-card-head">
        {logoUrl && !logoFailed && (
          // alt="" because it's decorative: the company name is right next to it
          <img className="job-logo" src={logoUrl} alt="" width="44" height="44" loading="lazy" onError={() => setLogoFailed(true)} />
        )}
        <div className="job-title-wrap">
          <h3>{job.title || "Untitled role"}</h3>
          <p className="job-company">{job.companyName || "Company not listed"}</p>
        </div>
      </div>

      {job.employmentType && <span className="tag">{job.employmentType}</span>}

      <ul className="job-meta">
        {salary && <li>💰 {salary}</li>}
        {posted && <li>🕒 {posted}</li>}
      </ul>

      {/* "Apply" opens the job in a new tab, only if it's an https:// link */}
      {applyUrl
        ? <a className="btn btn-primary btn-sm job-apply" href={applyUrl} target="_blank" rel="noopener noreferrer">Apply ↗</a>
        : <p className="job-apply-missing">Apply link unavailable</p>}
    </article>
  );
}
