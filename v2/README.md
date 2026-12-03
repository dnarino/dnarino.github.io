# David Salinas — Liquid Glass v2

An alternate version of the personal site based on the iOS 26 Liquid Glass
design patterns.

## Preview

Open `index.html` directly, or serve the repository root:

```bash
python -m http.server 5173
```

Then visit `http://localhost:5173/v2/`.

## Design translation

- Shared glass containers instead of stacking independent blur effects.
- Glass is reserved for navigation, controls, featured surfaces, and grouped cards.
- Interactive feedback appears only on links, buttons, and selectable controls.
- Light, dark, and tinted appearances are available from the toolbar and persist locally.
- The appearance indicator morphs between its three states.
- The LinguApp lesson retains its ES/EN interaction.

## Files

- `index.html` — content and metadata
- `styles.css` — glass material, appearances, layout, and responsive rules
- `script.js` — appearance switch, language toggle, mobile menu, clock, and active navigation
- `assets/` — portrait, favicon, and 1200×630 social preview

The original site in the repository root remains unchanged.
