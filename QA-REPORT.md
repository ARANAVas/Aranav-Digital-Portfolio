# V28.1 Core Audit QA Report

## Finding fixed

The V28 hero `<video>` markup had the unconditional desktop source before the mobile source. Since browsers select the first source whose media/type are eligible, mobile devices could select the larger desktop asset. V28.1 places the mobile source first (`max-width: 760px`) and uses the desktop source as the fallback. The installer and runtime both enforce this order. Chromium was also given the actual MP4 renditions as data URLs: a 390px viewport selected 480×600, and a 1280px viewport selected 720×900.

## Validation

- CSS parsing: all V25–V28 stylesheets parsed without errors.
- JavaScript syntax: V26–V28 scripts passed `node --check`.
- HTML parsing: installer, privacy and 404 documents parsed.
- Installer in Chromium: V27-to-V28.1 and V28.0-to-V28.1 flows both generated a file; both verified a single hero video, correct source order, three supporting photographs, AA brand, four doors, theme, contact and résumé.
- In-memory Chromium layout fixture: 38 combinations (19 widths × 2 themes); overflow, column overlap, text/card overflow, image visibility and browser errors checked.
- Theme switch and mobile menu open/Escape-close tested.
- Contrast: all measured token text pairs exceed 4.5:1.
- Media: poster decoded; both MP4 renditions fully decoded by FFmpeg; responsive source choice was verified in Chromium at phone and desktop widths.

## Responsive widths

320, 350, 360, 375, 390, 414, 430, 600, 760, 768, 820, 900, 1024, 1100, 1280, 1440, 1600, 1920, 2560 CSS px in dark and light themes.

## Limitations

The in-memory browser fixture used placeholder supporting photos to check geometry; it is not a live GitHub Pages test. Physical Android/iPhone, Firefox/Safari, hosting headers and Lighthouse/Core Web Vitals remain outstanding.
