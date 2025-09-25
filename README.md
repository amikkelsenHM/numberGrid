# Number Grid

Fill a Tetris-like grid to match a random target number. Click number buttons to toggle them on/off:

- Selected numbers add to the sum and fill white squares from the bottom-left.
- If you go above the target, overflow squares appear in red above the goal cells.
- Reach the exact target to win.

## Development

```bash
npm start
```

Runs the app at http://localhost:3000/numberGrid (path depends on homepage).

## Build

```bash
npm run build
```

Outputs a production build in `build/`.

## Deploy to GitHub Pages

Configured for GitHub Pages with:

- `homepage` set to `https://amikkelsenhm.github.io/numberGrid` in `package.json`.
- `predeploy`/`deploy` scripts using `gh-pages`.

First install the dev dependency:

```bash
npm i -D gh-pages
```

Then deploy:

```bash
npm run deploy
```

This publishes the `build/` folder to the `gh-pages` branch. The site will be live at:

https://amikkelsenhm.github.io/numberGrid
