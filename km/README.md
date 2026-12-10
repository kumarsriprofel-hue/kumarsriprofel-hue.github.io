# Knowledge of Matrix (KM) · IELTS

Static web app (no build step) for the KM sub-brand of Kumar Math.

## What is inside
- `index.html` – app shell with the Kumar Math logo (K + orange gear with π + M)
- `assets/style.css` – Kumar Math design system plus the computer-delivered exam interface
- `assets/app.js` – pages: home, IELTS hub, tips, mock test list, results, my scores
- `assets/exam.js` – exam engine: locked sections, countdown timers, auto-submit, Listening audio (played once by the browser's voice engine), reading highlighter, writing word counter, speaking interview with recording
- `assets/scoring.js` – raw score → band conversion and overall-band rounding
- `assets/tips.js` – tips and tricks for every skill
- `tests/index.js` – list of the 50 tests; add a number to `READY` when a test file is added
- `tests/t01.js` … – one file per mock test (original questions, IELTS Academic format)

## Publish on GitHub Pages
1. Create a repository (for example `km-ielts`) under your GitHub account.
2. Upload every file and folder here, keeping the folder structure.
3. In the repository: Settings → Pages → Source: “Deploy from a branch”, Branch: `main`, folder `/ (root)` → Save.
4. After a minute the app is live at `https://<your-username>.github.io/km-ielts/`.

## Timing used
| Section | Time |
|---|---|
| Listening | ~30 min recording (played once, with reading/checking pauses) + 2 min check (computer) or 10 min transfer (paper) |
| Reading | 60 min, 3 passages, 40 questions, no transfer time |
| Writing | 60 min, Task 1 (150+ words) and Task 2 (250+ words) |
| Speaking | 11–14 min, Parts 1, 2 (1 min prep + 2 min talk) and 3 |

Developer preview: add `?fast=1` to the URL to shorten every wait and timer for testing.

## Copyright
All questions are original. Cambridge IELTS book content is not reproduced.
