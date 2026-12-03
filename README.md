# David Salinas — personal site

A hand-built personal site for **David Salinas**, full-stack developer and AI engineer.
No frameworks, no build step: one HTML file, one stylesheet, one small JS file.

The design is a bilingual field edition: paper, ink, and one cobalt accent, with
Spanish margin notes, figure plates, and a colophon. The featured specimen is a
working ES/EN lesson mock for LinguApp.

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
├── script.js           # menu, ES/EN specimen, clock, active nav
├── assets/
│   ├── avatar.jpg      # portrait plate in About
│   ├── og.png          # 1200×630 social preview
│   └── favicon.svg
└── robots.txt
```

## Customize

Everything lives in plain HTML/CSS — search for these strings:

| What | Where |
|---|---|
| Email address | `index.html` → `dnarino@gmail.com` (appears twice: `href` and label, plus the JSON-LD block) |
| Availability text | "Open to select collaborations" and "Open to select projects" |
| LinguApp copy | The `.featured` article — headline, bullets, spec sheet, and links |
| Lesson specimen | `#specimen` — each translatable line carries `data-es` and `data-en` |
| Project entries | `.entry` rows — title, description, stack, figure, and GitHub URL |
| Links | GitHub, LinkedIn, and the SDD repo links |
| Colors | `styles.css` → `:root` (`--paper`, `--ink`, `--cobalt`, …) |
| Fonts | Google Fonts `<link>` in `index.html` + `--font-display`, `--font-serif`, `--font-mono` |
| Photo | Replace `assets/avatar.jpg`; the About plate crops to 3:5 on desktop and 1:1 on mobile |
| Social preview | Replace `assets/og.png`; the two `og:image` / `twitter:image` values already point to `https://dnarino.github.io/assets/og.png` |

The specimen is the only interactive element on the page. To change its default
language, set `lang="en"` on `#specimen`, mark the EN button `aria-pressed="true"`,
and translate the initial text in the markup.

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
- Respects `prefers-reduced-motion`; the single load sequence is the only motion.
- Keyboard-accessible menu with `inert` background handling and focus return.
- Semantic landmarks, one `<h1>`, alt text, visible focus rings.
- No trackers, no cookies, no external JS.
- Fonts (Bricolage Grotesque, Newsreader, IBM Plex Mono) load from Google Fonts;
  self-host them if you want zero third-party requests.

The site copy is a starting point based on the public repos (`linguApp-web`, `sdd`,
`Meeting_Hub`, `metar-reader`, `RestaurantSimilaritySearch_RAG`, `code_review_crew`).
The LinguApp lesson and spec sheet are illustrative interpretations of the public
repo's spec-driven workflow — adjust them to match the real product before publishing.
