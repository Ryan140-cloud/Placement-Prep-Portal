// Pure helpers ported from legacy/js/auth.js. No DOM code here, just data.
// FRONTEND-ONLY demo: all accounts live in localStorage key "users"
// (plain-text passwords, NOT safe for a real site).

export function getUsers() {
  // try/catch so a corrupt "users" value can't crash the app
  try {
    const users = JSON.parse(localStorage.getItem("users"));
    return Array.isArray(users) ? users : [];
  } catch {
    return [];
  }
}

export function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

// Emails are compared in lower case, so "Asha@Mail.com" == "asha@mail.com".
export function findUserByEmail(email) {
  const target = email.toLowerCase();
  const match = getUsers().find((user) => user.email && user.email.toLowerCase() === target);
  return match || null;
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isValidPhone(phone) {
  return /^[0-9]{10}$/.test(phone);
}

export function generateCaptcha() {
  const characters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O/1/I, avoids confusion
  let captcha = "";
  for (let i = 0; i < 5; i++) {
    captcha += characters[Math.floor(Math.random() * characters.length)];
  }
  return captcha;
}

// Reads the saved session ("loggedInUser"). Returns an object or null.
// Bad data (e.g. "abc", "null", "5") gives null instead of crashing.
export function readSession() {
  try {
    const session = JSON.parse(localStorage.getItem("loggedInUser"));
    return session && typeof session === "object" ? session : null;
  } catch {
    return null;
  }
}

// Email saved by "Remember Me" (or "" if none / bad data).
export function getRememberedEmail() {
  try {
    const remembered = JSON.parse(localStorage.getItem("rememberMe"));
    return remembered && remembered.email ? remembered.email : "";
  } catch {
    return "";
  }
}
