# Running & Deploying EduLearn (Phase 1)

## 1. Run Locally (Preview Before Deploying)

Unzip `EduLearn-phase-1.zip` and use either method:

- **Direct browser open**: Double-click `index.html` (all scripts use standard relative `<script defer>` tags, so it works directly over `file://`).
- **Local HTTP server** (recommended to match GitHub Pages):
  ```bash
  cd EduLearn
  python3 -m http.server 8000
  ```
  Then open `http://localhost:8000` in your browser.

## 2. Deploy to GitHub Pages (`Abhinandbr/EduLearn`)

All asset paths in `index.html`, CSS, and JS are strictly relative (`css/...`, `js/...`, `assets/...`), so the site works cleanly from the GitHub Pages `/EduLearn/` subdirectory without any configuration changes.

### Option A — Via Git CLI (Recommended)
1. Copy the unzipped contents into your local `Abhinandbr/EduLearn` repository folder (replacing `index.html` and adding `css/`, `js/`, `assets/`, `CHANGELOG.md`, `DEPLOY.md`; `README.md` and `.github/workflows/pages.yml` remain unchanged).
2. Commit and push to `main`:
   ```bash
   git add .
   git commit -m "Phase 1: Modularize EduLearn and optimize assets"
   git push origin main
   ```
3. GitHub Actions (`.github/workflows/pages.yml`) will automatically publish the updated site to `https://abhinandbr.github.io/EduLearn/`.

### Option B — Via GitHub Web UI / GitHub Desktop
1. Open `Abhinandbr/EduLearn` in GitHub Desktop (or GitHub Codespaces).
2. Replace the project files with the unzipped `EduLearn` contents, review the diff, and commit + push to `main`.
