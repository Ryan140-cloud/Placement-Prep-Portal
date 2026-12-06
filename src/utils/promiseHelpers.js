// Small Promise helpers used by the mock tests (moved from legacy/js/main.js).
// Pure functions: no React, no DOM. Search "PROMISE DEMO" to find them.

// PROMISE DEMO: new Promise with resolve
// wait(800) gives back a Promise that stays "pending" for 800 ms,
// then setTimeout calls resolve() and it becomes "fulfilled".
// So `await wait(ms)` simply means "pause here for ms milliseconds".
export function wait(ms) {
  return new Promise(function (resolve) {
    setTimeout(resolve, ms);
  });
}

// PROMISE DEMO: new Promise with reject
// timeout(ms) never resolves. After ms milliseconds it calls
// reject() with an Error, so the Promise becomes "rejected".
export function timeout(ms) {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      reject(new Error("Request timed out after " + ms / 1000 + " seconds"));
    }, ms);
  });
}

// PROMISE DEMO: Promise.race
// Promise.race starts both Promises and settles with whichever
// one finishes FIRST. If fetch() answers in time we get the
// response; if the timer wins, we get the timeout error instead.
export function fetchWithTimeout(url, ms) {
  return Promise.race([fetch(url), timeout(ms)]);
}
