# ARANAV Portfolio — V28.1 Core Audit Hotfix (Hinglish)

## Ek real playback issue mila aur fix hua

V28 markup mein desktop `<source>` pehle tha aur us par koi `media` condition nahi thi. Browser pehle eligible source ko select karta hai, isliye mobile screen par bhi desktop MP4 select ho sakta tha. V28.1 is order ko fix karta hai:

1. Mobile source first: `(max-width: 760px)`.
2. Desktop source second: fallback for wider screens.

Runtime JavaScript startup par isi order ko dobara normalize karta hai, taaki markup accidentally reverse ho tab bhi correction ho.

## Install kaise karein

1. Current GitHub repository ka ZIP download karo.
2. `apply-v28.1.html` Chrome mein kholo.
3. Current V27 `index.html` select karo. Agar V28.0 already apply hai, toh current V28 `index.html` bhi select kar sakte ho.
4. `index-v28.1.html` download hoga; ise `index.html` rename karo.
5. `premium-v28.css` aur `premium-v28.js` repository root mein upload/replace karo.
6. `privacy.html` aur `404.html` package copies se replace karo.
7. Existing `assets/photos/` delete mat karna. Working-desk, portrait-blue, portrait-dark photos aur V25 hero MP4/poster wahi rehne chahiye.
8. GitHub par commit/push aur Pages deploy karo.

Installer V27/V28 markers, one-hero-video rule, AA mark, 4 skill doors, theme switch, contact dialog, resume, three photo references aur responsive source order verify karta hai. Expected structure match nahi hua toh output generate nahi karega.

## Media rule
- Hero: ek video element only.
- Mobile: 480×600 rendition up to 760 CSS px.
- Desktop: 720×900 rendition above 760 CSS px.
- About: working-desk + blue suit + dark suit original static photos.

## Testing status
HTML/CSS/JS validation, in-memory Chromium layout tests (19 widths × 2 themes), installer tests for V27 and V28.0 inputs, MP4 decode and responsive source selection, contrast calculations and ZIP integrity `QA-REPORT.md` mein listed hain. Physical Android/iPhone and live GitHub Pages verification abhi pending hain.
