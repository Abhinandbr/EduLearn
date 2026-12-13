# EduLearn — Phase 1 Changelog

## [1.1.0 — Phase 1: Foundation & Polish] — 2026-12-13

### Architecture & Performance
- Split the monolithic 1.45 MB `index.html` into a 4.7 KB semantic HTML shell, 4 modular CSS stylesheets (`css/tokens.css`, `css/base.css`, `css/components.css`, `css/responsive.css`), and 6 JavaScript modules (`js/data.js`, `js/theme.js`, `js/router.js`, `js/carousel.js`, `js/views.js`, `js/app.js`).
- Extracted all 17 inline base64 images into `assets/images/{hero,study-zone,batches,placeholders}/` as optimized WebP files (1,044 KB → 844 KB binary, -19.1%) with `loading="lazy"` and `decoding="async"`.
- Preserved `README.md` and `.github/workflows/pages.yml` unchanged.

### Bug Fixes
- **Hero Carousel Click Bug**: Fixed clicking hero slides opening stale or blank `#blankPage` content; slides now route cleanly to their target batch or courses view.
- **Dark Mode Contrast & Sync**: Fixed dark-mode contrast for `.section-heading`, course headings, `.study-card`, and `.batch-item`; preserved the animated shimmer on the `EduLearn` wordmark in dark mode; fixed one-way sync so toggling dark mode in the topbar also updates the Settings switch.
- **Theme Persistence**: Added `localStorage` persistence (`edulearn_theme`) with `prefers-color-scheme: dark` fallback.
- **Interactive Controls**: Made all 5 *My Batches* items clickable `<button>` elements, wired *Batches for You* `›` buttons to Batch Detail views, wired `Buy Now`, `Log out`, *Help & support*, and *About EduLearn*, and made the `EduLearn` logo clickable to return home.
- **Empty Views**: Replaced blank *My History* and *My Downloads* screens with styled empty states.
- **My Doubts Assistant**: Updated stale replies (now includes Settings in menu help) and added quick navigation action buttons inside bot responses.

### Responsive & Accessibility Improvements
- Mobile (`<= 480px`): Balanced 2×2 *My Study Zone* grid and improved *My Batches* thumbnail sizing for longer titles.
- Tablet (`481–1100px`) & Desktop (`>= 1101px`): 4-column *My Study Zone*, 2-column *Batches for You* grid, constrained hero carousel height (`max-height: 400px`), pagination dots, desktop Prev/Next arrows, and auto-slide pause on hover/touch/focus.
- Routing & A11y: Added URL hash routing (`#home`, `#batches`, `#course/<slug>`, `#batch/<slug>`, `#history`, `#downloads`, `#doubts`, `#settings`, `#profile`), multi-level Back navigation, a single `<main>` landmark, and focus management on route transitions.
