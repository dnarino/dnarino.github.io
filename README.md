# David Salinas — personal site

A fast, hand-built personal site for **David Salinas**, full-stack developer and AI engineer.
No frameworks, no build step: one HTML file, one stylesheet, one small JS file.

## Preview

Open `index.html` directly, or serve the folder:

```bash
# Python
python -m http.server 5173

# or Node
npx serve .
```

Then visit `http://localhost:5173`.

## Structure

```
.
├── index.html          # all content
├── styles.css          # design system + layout + responsive rules
├── script.js           # menu, scroll reveals, tilt, clock, active nav
├── assets/
│   ├── avatar.jpg      # pulled from the GitHub profile
│   ├── og.png          # 1200×630 social preview
│   └── favicon.svg
└── robots.txt
```

## Customize

Everything lives in plain HTML/CSS — search for these strings:

| What | Where |
|---|---|
| Email address | `index.html` → `dnarino@gmail.com` (appears twice: `href` and label, plus the JSON-LD block) |
| Availability text | "Open to select collaborations" and "Currently taking on select projects" |
| LinguApp copy / mock | The `.featured` article — headline, bullets, tags, and the chat mock |
| Project cards | `.project-grid` — title, description, tags, and the GitHub URL |
| Links | GitHub, LinkedIn, and the SDD repo links |
| Colors | `styles.css` → `:root` (`--lime`, `--ink`, `--paper`, …) |
| Fonts | Google Fonts `<link>` in `index.html` + `--font-sans`, `--font-serif`, `--font-mono` |
| Photo | Replace `assets/avatar.jpg` (square image works best) |
| Social preview | Replace `assets/og.png`, then change the two `og:image` / `twitter:image` values to absolute URLs once the site has a domain |

The avatar is the public GitHub avatar. For a personal site, a real portrait usually converts better — swap the file and keep the same name.

## Deploy

### GitHub Pages

```bash
git init
git add .
git commit -m "feat: personal site"
git branch -M main
git remote add origin https://github.com/dnarino/<repo>.git
git push -u origin main
```

Then **Settings → Pages → Source: Deploy from a branch → main / root**.
If you use a project page (`username.github.io/repo`), all paths are relative, so it works as-is.

### Vercel / Netlify

Drag the folder into the dashboard, or connect the repo. There is nothing to build:
publish directory is `.` and the build command can stay empty.

## Notes

- Responsive from 360 px to ultrawide.
- Respects `prefers-reduced-motion`.
- Keyboard-accessible menu with `inert` background handling and focus return.
- Semantic landmarks, one `<h1>`, alt text, visible focus rings.
- No trackers, no cookies, no external JS.
- Fonts are loaded from Google Fonts; self-host them if you want zero third-party requests.

The site copy is a starting point based on the public repos (`linguApp-web`, `sdd`, `Meeting_Hub`, `metar-reader`, `RestaurantSimilaritySearch_RAG`, `code_review_crew`). Adjust the LinguApp details to match the real product before publishing.
