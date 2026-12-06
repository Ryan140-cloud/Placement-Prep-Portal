// Pure formatting helpers for the Jobs page, ported from legacy/js/jobs.js.
const DAY_MS = 24 * 60 * 60 * 1000;

// Short labels for how often a salary is paid.
export const SALARY_PERIOD_LABELS = {
  hourly: "/ hour",
  daily: "/ day",
  weekly: "/ week",
  monthly: "/ month",
  annual: "/ year",
  yearly: "/ year",
};

// Only https:// addresses are used for logos and apply links (same rule as
// the old buildLogo/buildApplyLink). Anything else -> null.
export function safeHttpsUrl(url) {
  return typeof url === "string" && url.startsWith("https://") ? url : null;
}

// e.g. "$40,000 – $60,000 / year" or "₹30,000 / month".
// Salaries can be in any currency, so we use the job's own.
export function formatSalary(job) {
  const low = Number(job.minSalary) || 0;
  const high = Number(job.maxSalary) || 0;
  if (!low && !high) return "";

  const amount = low && high && low !== high
    ? `${formatMoney(low, job.currency)} – ${formatMoney(high, job.currency)}`
    : formatMoney(low || high, job.currency);
  const period = SALARY_PERIOD_LABELS[String(job.salaryPeriod).toLowerCase()];
  return period ? `${amount} ${period}` : amount;
}

// Intl.NumberFormat throws on an unknown currency code, so fall
// back to a plain number followed by the code.
export function formatMoney(amount, currency) {
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: currency,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${amount.toLocaleString("en-IN")} ${currency || ""}`.trim();
  }
}

// pubDate is Unix time in seconds. Turns it into "Posted today",
// "Posted 3 days ago", etc.
export function formatPostedDate(pubDate) {
  const seconds = Number(pubDate);
  if (!seconds) return "";

  const days = Math.floor((Date.now() - seconds * 1000) / DAY_MS);
  if (days <= 0) return "Posted today";
  if (days === 1) return "Posted 1 day ago";
  if (days < 30) return `Posted ${days} days ago`;

  const months = Math.floor(days / 30);
  return `Posted ${months} month${months === 1 ? "" : "s"} ago`;
}
