# ARANAV — Final Fixed Website Recovery (V29)

## Root cause

The current GitHub `main` commit (`a52f976`, message `V28`) replaced the published root with upgrade-kit files and removed the root `index.html`. GitHub Pages therefore serves the custom `404.html` instead of the portfolio homepage.

This V29 recovery restores the real homepage and keeps the V28.1 design system:

- Restores a root-level `index.html`.
- Official AA monogram and ARANAV wordmark.
- Exactly one video, in the hero section only.
- Original workspace, navy-suit and dark-suit photos remain still images in About.
- Responsive mobile-first / desktop-fallback hero video sources.
- Midnight Sapphire / Champagne dark theme and White / Crimson light theme.
- Four interactive skill doors, case studies, experience timeline, theme switch, contact dialog and résumé link retained.
- Updated privacy and 404 pages.

## Why some older resources use a pinned GitHub URL

The V28 `main` commit no longer includes the V21 core stylesheet/runtime, original supporting photographs or résumé. Those files still exist in the last complete V21 commit:

`a44f9b323eea7da6bf4a7de63fc79f2b15c91f84`

The restored homepage loads the V21 core CSS/JS, original photos and résumé from that immutable commit via `raw.githubusercontent.com`. This is an emergency compatibility bridge; it avoids asking you to restore the old photo library manually. The V26/V27/V28 theme layers, AA logo and hero video assets are included locally in this recovery kit.

## Android installation

1. Download and extract `Aranav-Final-Fixed-Website-Recovery.zip`.
2. Open the repository upload page: `https://github.com/ARANAVas/Aranav-Digital-Portfolio/upload/main`.
3. In the repository root, upload these root files from the extracted folder: `index.html`, `privacy.html`, `404.html`, `premium-v26.css`, `premium-v26.js`, `premium-v27.css`, `premium-v27.js`.
4. Commit with message: `Restore ARANAV homepage — final recovery V29`.
5. The current V28 branch already contains `premium-v28.css`, `premium-v28.js`, AA logo/favicon and hero video files at the expected paths. Keep those existing assets. The ZIP also contains backup copies in case any are missing; upload the `assets/` folder contents only if those paths are absent.
6. Open `https://aranavas.github.io/Aranav-Digital-Portfolio/` and refresh after GitHub Pages finishes publishing.

## Important

- Upload this package as an **overlay** into the existing repository. Do not delete the current V28 files.
- `index.html` must be in the repository publishing root, not inside a subfolder.
- Do not rename the hero MP4, poster, CSS or JS files.
- The V21 CSS/JS and photos are referenced from the pinned V21 commit; no photo removal or replacement occurs.
