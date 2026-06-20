# Aniket Mahangade — Portfolio Website

A fast, responsive single-page portfolio for a **Senior QA Automation Engineer**, built as a static
site (HTML + CSS + vanilla JS) so it deploys anywhere with zero build step.

## Run locally
Just open `index.html` in a browser — or serve it:

```bash
# Python
python -m http.server 8000
# then open http://localhost:8000

# or Node
npx serve .
```

## Deploy (free)

### Option A — GitHub Pages
1. Create a repo (e.g. `portfolio`) and push these files.
2. Repo **Settings → Pages → Build from branch → `main` / root**.
3. Live at `https://<username>.github.io/portfolio/`.

### Option B — Vercel / Netlify
1. Import the repo (or drag-and-drop the folder on Netlify).
2. No build command, output directory = root. Deploy.

## Customize
| What | Where |
|------|-------|
| Name / headline / tagline | `index.html` → `.hero` section |
| About text & stats | `index.html` → `#about` |
| Skills | `index.html` → `#skills` |
| Work history | `index.html` → `#experience` (timeline) |
| Projects | `index.html` → `#projects` |
| Email / phone / links | `index.html` → `#contact` |
| Colors & fonts | `styles.css` → `:root` variables (`--accent` is the teal accent) |

## Files
```
index.html    # all content & structure
styles.css    # design system + responsive layout
script.js     # nav, mobile menu, scroll reveal, active-link spy
```

## Suggested next steps
- Add a profile README at `github.com/Aniket242424` (repo named `Aniket242424`).
- Add a short README + CI badge to each featured repo (see project list).
- Point a custom domain (e.g. via the SwiftScale domain) at this site.
