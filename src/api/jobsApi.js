// Calls our own /api/jobs endpoint (api/jobs.js, a Vercel function that
// fetches from Himalayas). Ported from legacy/js/jobs.js.
// Every kind of failure becomes an Error whose message is safe to show.
const JOBS_ENDPOINT = "/api/jobs";

export async function fetchJobs({ q, type, seniority, page }) {
  const params = new URLSearchParams({ page: String(page) });
  if (q) params.set("q", q);
  if (type) params.set("type", type);
  if (seniority) params.set("seniority", seniority);

  let response;
  try {
    response = await fetch(`${JOBS_ENDPOINT}?${params}`);
  } catch {
    throw new Error("Could not load jobs. Check your internet connection and try again.");
  }

  // A plain static/dev server (e.g. `npm run dev`) has no /api/jobs,
  // so it answers with an HTML page instead of JSON.
  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    throw new Error("The jobs service isn't available here. Run the site with \"vercel dev\" or open the deployed Vercel site.");
  }

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || `Could not load jobs (error ${response.status}).`);
  }

  return {
    totalCount: Number(data.totalCount) || 0,
    jobs: Array.isArray(data.jobs) ? data.jobs : [],
  };
}
