// GitHub profile card helpers (ported from legacy/js/dashboard.js).
// Uses GitHub's free REST API (no key). Without a key GitHub allows only
// 60 requests an hour, so each result is cached for 30 minutes in
// "githubCache" (per user, via userKey).
// Safety: only https://github.com/ links and https://avatars.githubusercontent.com/
// images are ever used.
import { userKey } from "./userStorage.js";

const GITHUB_API_BASE = "https://api.github.com/users/";
const GITHUB_CACHE_MS = 30 * 60 * 1000; // 30 minutes
const GITHUB_REPO_COUNT = 6;

// GitHub usernames: letters, numbers and single hyphens,
// 1–39 characters, never starting or ending with a hyphen.
export const GITHUB_USERNAME_PATTERN = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i;

export const safeGithubLink = (url) =>
  typeof url === "string" && url.startsWith("https://github.com/") ? url : null;
export const safeAvatarUrl = (url) =>
  typeof url === "string" && url.startsWith("https://avatars.githubusercontent.com/") ? url : null;

// An Error that carries a message we're happy to show the user.
const githubError = (message) => Object.assign(new Error(message), { isGithubError: true });

const fetchGithubJson = async (url) => {
  const response = await fetch(url);
  if (response.status === 404) throw githubError("GitHub user not found");
  if (response.status === 403 || response.status === 429) {
    throw githubError("GitHub rate limit reached, try again later");
  }
  if (!response.ok) throw githubError(`GitHub returned an error (${response.status})`);
  return response.json();
};

// PROMISE DEMO: Promise.all
// Fetches the profile and repos at the same time (Promise.all)
// and keeps only the fields the card needs. If EITHER request
// fails, Promise.all rejects and the card shows the error.
export const loadGithubData = async (username) => {
  const userUrl = GITHUB_API_BASE + encodeURIComponent(username);
  const [profile, repos] = await Promise.all([
    fetchGithubJson(userUrl),
    fetchGithubJson(`${userUrl}/repos?sort=updated&per_page=${GITHUB_REPO_COUNT}`),
  ]);

  return {
    username: username.toLowerCase(),
    fetchedAt: Date.now(),
    profile: {
      login: profile.login,
      name: profile.name,
      bio: profile.bio,
      avatarUrl: profile.avatar_url,
      htmlUrl: profile.html_url,
      publicRepos: profile.public_repos,
      followers: profile.followers,
    },
    repos: (Array.isArray(repos) ? repos : []).map((repo) => ({
      name: repo.name,
      description: repo.description,
      language: repo.language,
      stars: repo.stargazers_count,
      htmlUrl: repo.html_url,
    })),
  };
};

// Returns the cached result only if it's for this username and
// less than 30 minutes old; otherwise null (= fetch again).
// Also checks the shape, so an edited/corrupt entry can't crash the card.
export const readGithubCache = (username) => {
  try {
    const cached = JSON.parse(localStorage.getItem(userKey("githubCache")));
    const isFresh =
      cached &&
      cached.username === username.toLowerCase() &&
      Date.now() - cached.fetchedAt < GITHUB_CACHE_MS &&
      cached.profile && typeof cached.profile === "object" &&
      Array.isArray(cached.repos);
    return isFresh ? cached : null;
  } catch {
    return null; // broken cache entry — just fetch again
  }
};

export const writeGithubCache = (data) => {
  try {
    localStorage.setItem(userKey("githubCache"), JSON.stringify(data));
  } catch {
    // Storage full or blocked: the card still works, just uncached.
  }
};

// Counts how many of the repos use each language, most used first,
// e.g. [["JavaScript", 3], ["Python", 2]].
export const countTopLanguages = (repos) => {
  const counts = repos.reduce(
    (tally, repo) => (repo.language ? { ...tally, [repo.language]: (tally[repo.language] || 0) + 1 } : tally),
    {}
  );
  return Object.entries(counts).sort((a, b) => b[1] - a[1]);
};
