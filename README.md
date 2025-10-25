# Quiz Game

A simple, responsive quiz game built with vanilla JavaScript.

Features
- Loads questions from `questions.json`.
- Displays one question at a time.
- Choice selection with immediate feedback.
- Timer per question (12s).
- Tracks score and shows final result.
- Local leaderboard using `localStorage`.
- Graceful error handling for missing/invalid data.

Files
- `index.html` — main page
- `style.css` — styles
- `script.js` — UI bindings and app flow
- `src/quiz.js` — quiz engine (also used for tests)
- `questions.json` — sample questions
- `tests/quiz.test.js` — Jest tests for quiz logic
- `package.json` — project metadata and test script

How to run locally
1. Install dependencies (for tests):

```powershell
npm install
```

2. Open `index.html` in your browser (no server required) or use a static server.

Run tests

```powershell
npm test
```

Git & Branching
- Create a feature branch for each change, e.g. `git checkout -b feat/leaderboard`.
- Commit frequently with clear messages.
- Push the branch and open a Pull Request to `main` for review.

Deploy to GitHub Pages
- Option 1 (recommended for this repo): Push the site to `gh-pages` branch and enable Pages in repo settings.
- Option 2: Set the repository `main` branch and `/{root}` as source in Pages settings.

Notes and assumptions
- This is a small static app; no backend provided. Leaderboard is stored in the browser.
- The app uses vanilla JS to keep it framework-agnostic.
- TypeScript/React versions can be provided if needed.

Next steps / Improvements
- Add more tests and CI (GitHub Actions).
- Add categories and difficulty filters.
- Add user authentication and server-backed leaderboard.

Enjoy!