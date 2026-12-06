// Per-user storage, ported from part 16 of legacy/js/main.js.
// Each account gets its own copy of these keys, saved as "<key>:<email>",
// e.g. "mockTestHistory:asha@example.com". Guests use the plain key.
import { readSession } from "./authStorage.js";

const PER_USER_KEYS = ["mockTestHistory", "resourceClicks", "githubCache"];

// The logged-in email in lower case, or "" for a guest.
// Uses the SAME readSession() as AuthContext, so "logged in" means the same
// thing everywhere (bad or plain-text sessions count as logged out).
export function getLoggedInEmail() {
  const session = readSession();
  return session && session.email ? String(session.email).toLowerCase() : "";
}

// "mockTestHistory" -> "mockTestHistory:asha@example.com" (or unchanged for a guest).
export function userKey(baseKey) {
  const email = getLoggedInEmail();
  return email ? baseKey + ":" + email : baseKey;
}

// Guard so the migration can only run once per page load.
let migrationDone = false;

// Old versions saved ONE user in "registeredUser" and shared one history.
// This moves that user into "users" and gives them the old shared data.
// It also guards itself: it does nothing once "users" exists.
// Called once from main.jsx, before anything reads storage.
export function migrateSingleUserStorage() {
  if (migrationDone) return;
  migrationDone = true;

  const oldUserRaw = localStorage.getItem("registeredUser");
  if (!oldUserRaw || localStorage.getItem("users") !== null) return;

  let oldUser = null;
  try {
    oldUser = JSON.parse(oldUserRaw);
  } catch {
    return; // unreadable: leave it alone
  }
  if (!oldUser || !oldUser.email) return;

  localStorage.setItem("users", JSON.stringify([oldUser]));
  localStorage.removeItem("registeredUser");

  const email = oldUser.email.toLowerCase();
  PER_USER_KEYS.forEach((baseKey) => {
    const sharedValue = localStorage.getItem(baseKey);
    const ownKey = baseKey + ":" + email;
    if (sharedValue !== null && localStorage.getItem(ownKey) === null) {
      localStorage.setItem(ownKey, sharedValue);
      localStorage.removeItem(baseKey);
    }
  });
}
