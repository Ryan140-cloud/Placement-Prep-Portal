# Placement Prep Portal

A website that helps students prepare for campus placements —
aptitude, coding, DSA, and interviews — all from one platform.

## Description

Final-year students preparing for campus recruitment usually rely on many
scattered resources: one site for aptitude, another for coding practice,
random PDFs for interview questions. **Placement Prep Portal** brings all
of this into a single, simple website built around four preparation paths
— Aptitude & Reasoning, Coding & DSA, Interview Preparation, and Mock
Tests — with a searchable resource library, company-wise prep cards, and
working mock tests.

## Technologies

- **React 19** (plain JavaScript / JSX, no TypeScript) built with **Vite**
- **React Router** (`react-router-dom`) for page navigation — the only extra library
- CSS3 (Flexbox, CSS Grid, media queries, CSS variables, transitions) — the
  same four global CSS files as before, no CSS framework
- Browser `localStorage` for demo user data, test history and theme (no
  database)
- No backend of our own, apart from one **Vercel serverless function**
  (`api/jobs.js`) that fetches job listings for the Jobs page

JavaScript Promises (`new Promise`, `.then/.catch/.finally`, `Promise.all`,
`Promise.allSettled`, `Promise.race`, `async/await`) are used inside real
features. See [PROMISES.md](PROMISES.md) for where each one is and how to
see it working.

## How to run

You need [Node.js](https://nodejs.org/) (version 18 or newer).

```bash
npm install        # install React, React Router and Vite (first time only)
npm run dev        # start the dev server, then open the URL it prints
npm run build      # make the production version in dist/
npm run preview    # serve that production build locally
```

### Running the Jobs page locally

The Jobs page gets its data from `/api/jobs` (`api/jobs.js`), which is a
**Vercel serverless function**. `npm run dev` only starts Vite, which does not
run that function, so on the Jobs page you will see the message
"The jobs service isn't available here…". Everything else works normally.

To see real jobs, either:

- run the whole site with Vercel's dev server: `npx vercel dev`, or
- open the deployed Vercel site.

## Why React / what changed

The site was first built with plain HTML pages and vanilla JavaScript, then
converted to React. It looks and behaves the same; what changed is how the
code is organised:

- **Components** — the page is built from small reusable pieces
  (`Navbar`, `Footer`, `JobCard`, `Captcha`, `Reveal`…). Repeated cards
  are made from data arrays with `.map()` instead of copy-pasted HTML.
- **Router (single-page app)** — there is one `index.html`. React Router
  swaps the page content when a link is clicked, so the navbar, footer and
  loading screen are written once in `Layout`, and pages change without a
  full reload. `vercel.json` sends every URL (except `/api/*`) to
  `index.html` so refreshing any page still works.
- **State and context** — the screen is drawn from state (`useState`)
  instead of changing the DOM by hand with `getElementById`. Who is logged
  in lives in one shared `AuthContext`, so the navbar updates instantly
  after login, logout or a profile edit.
- **Hooks** — reusable logic is in custom hooks (`useTheme`, `useQuiz`,
  `useScrollReveal`, `useCountUp`, `useTypingEffect`, `useCaptcha`…).
- **Cleanup** — every timer, animation frame, observer and event listener
  is removed when its component goes away, and slow network replies are
  ignored if the user has already moved on ("stale request guard"). This
  prevents the classic bugs of a single-page app, like an animation
  running twice or old data showing up late.
- **Safety** — text from APIs and `localStorage` is rendered as JSX, which
  React escapes automatically, so the project uses no `innerHTML` at all.

## Features

| Feature | Description |
|---|---|
| Fixed Navigation | Navy navbar, stays visible on scroll, present on every page |
| Light / Dark Mode | Toggle in navbar, saved with `localStorage`, persists across pages |
| Hero Section | Two-column layout with a preparation "dashboard" visual, typing effect and readiness score |
| Search Section | Homepage search bar + topic chips that jump to filtered resources (`/resources?q=...`) |
| Statistics | Quick numbers about the platform, counting up when scrolled into view |
| Preparation Categories | Aptitude, Coding, DSA and Interview topic lists |
| Feature Grid | Built with CSS Grid, 4 columns → 2 → 1 responsively |
| Company Preparation | 8 company cards; clicking one shows its exam, rounds, tips and a button to practise the matching mock test |
| Mock Tests | Three working tests with scoring and instant answer feedback: Aptitude (5 questions), Coding Basics (10 questions from an online question bank, with built-in backup questions) and Interview Basics (10 HR + technical questions) |
| Resources Page | 12 topic cards (CSS Grid) with a live search |
| Resource Detail | Study links for one topic (`/resource?topic=...`) in six categories |
| Jobs & Internships | Remote jobs open to candidates in India (Himalayas, via `/api/jobs`), with filters and "Load more" |
| Sign Up | Full registration form with validation + CAPTCHA, saved to `localStorage` |
| Sign In | Compares entered credentials with the saved user, includes CAPTCHA, Show/Hide Password and Remember Me; redirects straight into the Dashboard on success |
| Dashboard | Auth-protected page: overall readiness ring, per-category progress bars, mock test history table, editable profile, GitHub profile card, Tip of the Day and quick action buttons |
| Logout | Clears the logged-in state, redirects home, and alerts the user |
| About Us | Mission, vision, and a simple team section |
| Contact Us | Validated contact form, emailed through Web3Forms, with a backup copy in `localStorage` |
| Privacy & Terms | What is stored and where, and the site's simple terms |
| Loading Screen | Navy overlay with a spinner shown once when the site first loads (part of the app — there is no separate `loading.html` any more) |
| Active Nav Highlight | Current page is highlighted (orange underline) in the navbar |
| Responsive Design | Mobile (320–480px), Tablet (768–1024px), Desktop (1200px+) |

## Folder Structure

```text
Placement-Prep-Portal/
│
├── index.html               → The ONE html page; React fills in <div id="root">
├── package.json             → Scripts (dev/build/preview) and dependencies
├── vite.config.js           → Vite setup (React plugin)
├── vercel.json              → Send every URL except /api/* to index.html
│
├── api/
│   └── jobs.js              → Vercel serverless function: fetches jobs from Himalayas
│
├── src/
│   ├── main.jsx             → Entry point: global CSS, saved theme, <AuthProvider>, <App/>
│   ├── App.jsx              → All routes (React Router)
│   │
│   ├── pages/               → One component per page
│   │   ├── HomePage.jsx            ResourcesPage.jsx     ResourceDetailPage.jsx
│   │   ├── JobsPage.jsx            DashboardPage.jsx     LoginPage.jsx
│   │   ├── SignupPage.jsx          AboutPage.jsx         ContactPage.jsx
│   │   └── PrivacyPage.jsx         TermsPage.jsx         NotFound.jsx
│   │
│   ├── components/          → Shared pieces: Layout, Navbar, Footer, LoadingScreen,
│   │   │                      ProtectedRoute, Reveal, Captcha, PasswordInput,
│   │   │                      FieldError, ResourceCard, JobCard
│   │   ├── home/            → Hero, SearchSection, Stats, Categories, FeatureGrid,
│   │   │                      Companies, MockTests, CtaSection
│   │   └── dashboard/       → WelcomeHeader, StatCards, Readiness, HistoryTable,
│   │                          ProfileCard, GithubCard, TipOfTheDay, QuickActions
│   │
│   ├── context/
│   │   └── AuthContext.jsx  → Who is logged in: login(), logout(), updateUser()
│   │
│   ├── hooks/               → Custom hooks: useTheme, useQuiz, useCaptcha,
│   │                          useScrollReveal, useCountUp, useTypingEffect,
│   │                          useHeroScore, useButtonRipple, useDocumentTitle,
│   │                          usePrefersReducedMotion
│   │
│   ├── data/                → Plain data arrays: homeData, mockTests,
│   │                          resources, resourceDetails
│   │
│   ├── utils/               → Plain functions (no React): authStorage, userStorage,
│   │                          readiness, quizHelpers, promiseHelpers, tracking,
│   │                          github, tips, jobFormat
│   │
│   ├── api/
│   │   └── jobsApi.js       → fetchJobs(): calls our /api/jobs endpoint
│   │
│   └── styles/              → style.css, forms.css, responsive.css,
│                              resource-detail.css (imported globally)
│
├── PROMISES.md              → Where every Promise example is
└── README.md
```

Links between pages use **router paths** like `/resources` or
`/resource?topic=dsa` (React Router's `<Link>`), not `.html` files.

## Color Palette

| Role | Color | Hex |
|---|---|---|
| Navbar, footer, headings | Navy | `#0B203C` |
| Primary buttons, links | Teal | `#10A5B2` |
| CTAs, highlights, active states | Orange | `#F5A524` |
| Page background | Light gray | `#F4F7FA` |
| Cards | White | `#FFFFFF` |
| Body text | Dark gray | `#1F2937` |

Applied roughly 60% white/light-gray, 25% navy, 10% teal, 5% orange, kept
consistent across every page and in dark mode (where the same variable
names simply point to darker values).

## Responsive Design

- **Mobile (320px–480px):** single-column layout, hamburger menu, stacked
  cards, full-width buttons.
- **Tablet (768px–1024px):** two-column layouts for categories, the
  feature grid, resource cards, and the footer.
- **Desktop (1200px+):** the full multi-column layout — two-column hero,
  four-column feature grid, four-column company grid, four-column footer.

Resize the browser window (or use DevTools' device toolbar) to see all
three breakpoints in action.

## Authentication

Sign Up and Sign In are built entirely with JavaScript and `localStorage`
for demonstration purposes, as required for a frontend-only college
project. Every account is saved in one JSON array under the `users` key,
so several students can sign up in the same browser. Sign Up refuses an
email that already has an account, and Sign In finds the account by email
(ignoring upper/lower case) and compares the password. The signed-in
session (without the password) is kept in `loggedInUser` and shared with
every component through `AuthContext`. Each student's mock test history,
resource clicks and GitHub cache are saved separately under
`<key>:<email>` (for example `mockTestHistory:asha@example.com`) using the
`userKey()` helper in `src/utils/userStorage.js`. Data from the older
single-user version (`registeredUser`) is moved across automatically. This
is **not** a secure, production-grade authentication system — a real
website would need a backend server, a database, and properly hashed
passwords. This limitation is intentional and expected for this assignment.

## Dark Mode

Dark mode is built with CSS custom properties (variables). `:root` defines
one set of values (light mode); `body.dark-mode` defines a second set of
the *same* variable names with darker colors. The `useTheme` hook toggles
the `dark-mode` class on `<body>` and saves the choice with
`localStorage.setItem("theme", "dark")`, so no CSS ever needs to be
swapped or duplicated. The saved theme is applied before React's first
render, so there is no flash of the wrong theme.

## CAPTCHA

`generateCaptcha()` builds a random 5-character string from a fixed set of
letters and numbers using `Math.random()`. The `useCaptcha` hook keeps the
current code in React state and the `Captcha` component displays it. When
the form is submitted, the value the user typed is compared
(case-insensitive) against that code; a wrong answer shakes the box and a
new code is generated. The refresh button just calls the same generator
again.

## Dashboard

`/dashboard` is a protected route — the `ProtectedRoute` component checks
the logged-in user from `AuthContext` and redirects to Sign In (with
`<Navigate replace>`) if nobody is logged in, before any dashboard content
is drawn.

Everything shown on it is calculated from data already in `localStorage`:

- **Overall Readiness ring** — an average of four category percentages,
  rendered with a CSS `conic-gradient` whose stop point is set from the
  calculated percentage.
- **Category progress bars** — worked out from the student's own test
  results by `calculateReadiness()` in `src/utils/readiness.js`, which the
  homepage uses too, so both always match. Aptitude and Interview = best
  score in that test. Coding & DSA = 80% from the best Coding Basics score
  + 20% from resources explored (the `resourceClicks` counter; 5 clicks
  gives the full 20%). Mock Tests = how many of the 3 tests were passed
  with 60% or more. A "Next step" line under the bars points at the lowest
  one.
- **Mock Test History table** — every completed mock test is saved as
  `{ date, time, test, score, total }` into a `mockTestHistory` array in
  `localStorage` (capped at the 50 most recent), then rendered with
  `.map()` into table rows.
- **Homepage Readiness Score** — when logged in, the hero card shows the
  same overall readiness as the ring; logged out, it shows a sample 82.
- **Editable profile** — "Edit Profile" opens a small form; saving it
  merges the changes into the stored user object with the spread operator
  (`{ ...account, college: newValue }`) and updates the session through
  `updateUser()`, so the welcome header and navbar change instantly.
- **GitHub card and Tip of the Day** — loaded together with
  `Promise.allSettled`; the GitHub result is cached for 30 minutes.

The Dashboard (`src/pages/DashboardPage.jsx` and
`src/components/dashboard/`) intentionally uses a few more advanced
JavaScript ideas than the rest of the project — arrow functions, array
methods (`map`, `reduce`, `filter`), destructuring, template literals and
the spread operator — since these are common in real-world JavaScript.
Every function is still short and commented so it's still explainable if
asked.

## Team Details
**Team Leader** : Ridhi Jain

**Team Members** : Ryan Sharma, Garv Goel, Kartik Thakur
