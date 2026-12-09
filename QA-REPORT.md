# V29 Final Recovery — QA Report

## Root cause

Inspected the live GitHub repository through its Git data API on 2026-12-09.

- Current `main` HEAD: `a52f976a4d946f901bb7660b875dc6138341aea3` (`V28`).
- Current root tree: 14 files; no root `index.html`, no V21 core CSS/JS, no original supporting photos or résumé.
- Last complete site commit: `a44f9b323eea7da6bf4a7de63fc79f2b15c91f84` (`V21`). Its tree contains `index.html`, `portfolio-core-v21.css`, `script-v21.js`, `theme-init-v21.js`, the three About photos and résumé.

This missing root `index.html` is the direct reason GitHub Pages displayed the custom 404 page.

## Recovery design

- Restores a full multi-section homepage from the known-good V21 markup.
- Adds the local V26/V27/V28.1 style and script layers.
- Uses the current V28 AA monogram, favicon, hero poster and responsive hero video paths.
- Keeps exactly one `<video>` element, inside the hero section.
- Keeps the workspace, navy portrait and dark portrait as static About images. Their URLs are pinned to the V21 commit because the current V28 branch removed those binary assets.
- Résumé link is pinned to the same known-good V21 commit.
- Privacy and 404 pages use the same V21 base stylesheet and local V26/V27/V28 theme stack.

## Automated checks performed on the recovery files

| Check | Result |
|---|---|
| Root `index.html` exists in kit | PASS |
| Unique HTML IDs | 35 IDs, no duplicates |
| Video count | Exactly one |
| Hero video placement | Inside `#home` hero section |
| Mobile source ordering | Mobile source before desktop source |
| Static supporting photos | Workspace + navy portrait + dark portrait references present |
| AA logo and ARANAV brand | PASS |
| Four interactive skill doors | PASS |
| Theme toggle | PASS |
| Contact dialog and form | PASS |
| Internal fragment links | No missing targets |
| Local resource references | No missing local paths in package |
| `premium-v26.css` parse | 47 top-level rules, 0 parse errors |
| `premium-v27.css` parse | 189 top-level rules, 0 parse errors |
| `premium-v28.css` parse | 129 top-level rules, 0 parse errors |
| V26/V27/V28 JavaScript syntax | PASS (`node --check`) |
| Desktop hero MP4 | H.264, 720×900, 24 fps; full decode PASS |
| Mobile hero MP4 | H.264, 480×600, 24 fps; full decode PASS |
| ZIP integrity | PASS after packaging |

## External dependencies and limits

The restored page references the V21 CSS/runtime/photos/résumé from the immutable V21 commit using `raw.githubusercontent.com`. The current GitHub main branch was checked for its V28 CSS/JS, AA assets and hero media paths.

This QA does **not** claim that a GitHub Pages deployment has been changed. The connected GitHub write API rejected branch/file writes with HTTP 403, so the user must upload the recovery files and commit them. A production-origin run, physical Android/iPhone test, Safari/Firefox test and Lighthouse/Core Web Vitals run remain outstanding.
