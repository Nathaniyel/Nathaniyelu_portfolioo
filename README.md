# Nathaniyelu Injamuri — Portfolio

A single-page React portfolio built with Vite. Dark theme, automation/pipeline
visual motif, terminal-styled skills list, filterable project grid.

## Run locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## Build for production

```bash
npm run build
```

Outputs static files to `dist/`. Preview the build with:

```bash
npm run preview
```

## Deploy

This is a static Vite app — works on any static host.

**Vercel**
1. Push this folder to a GitHub repo.
2. Import the repo on vercel.com → it auto-detects Vite. No config needed.

**Netlify**
1. Push to GitHub, or drag-and-drop the `dist/` folder after `npm run build` into
   Netlify's deploy UI.
2. Build command: `npm run build`, publish directory: `dist`.

**GitHub Pages**
1. `npm install --save-dev gh-pages`
2. Add to `package.json` scripts: `"deploy": "npm run build && gh-pages -d dist"`
3. Set `base: '/your-repo-name/'` in `vite.config.js`.
4. `npm run deploy`

## Editing content

All copy and data live as plain arrays/objects at the top of each file in
`src/components/` — no content is hardcoded into JSX markup, so updating a
project, skill, or achievement is a one-line edit:

- `src/components/Hero.jsx` — headline, pipeline steps
- `src/components/About.jsx` — bio paragraphs, stat row
- `src/components/Skills.jsx` — skill categories
- `src/components/Projects.jsx` — project cards + tags
- `src/components/Achievements.jsx` — hackathon/LeetCode log
- `src/components/Contact.jsx` — email, LinkedIn, GitHub links

Colors and fonts are CSS variables at the top of `src/index.css` (`:root`) —
change once, applies everywhere.
