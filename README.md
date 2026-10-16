# Sachi Rokadia — Pixel Portfolio

A retro 8-bit / 16-bit video-game themed single-page portfolio. Each section is
a full-viewport "game screen": title screen, "are you ready?" dialog, main menu,
about, character-select skills, rules, quest-log education, project levels,
trophy room, and a "game over" contact screen.

**Stack:** React + TypeScript + Vite · Tailwind CSS · Motion (framer-motion API)
· fully static, no backend. All pixel art is original inline SVG / CSS drawn on
a pixel grid — no external images.

## Quick start

```bash
npm install
npm run dev      # local dev server (http://localhost:5173)
npm run build    # production build -> dist/
npm run preview  # serve the production build locally
```

## Editing content

Everything editable lives in **one file**: `src/data/content.ts`

- Profile, about text, skills, rules, projects, achievements, certifications,
  contact links — all there.
- Projects 5 & 6 (SignSpeak-AI, StudyGen-AI) are rendered as **LOCKED LEVEL**
  cards until you fill in their `tech` + `bullets` and set `locked: false`.

## Resume button

The main-menu **RESUME** button downloads `/resume.pdf`. Drop your resume PDF at
`public/resume.pdf` (it is served as-is from the site root after build).

## Deploy

**Vercel** (recommended): import the repo, framework preset "Vite", build
command `npm run build`, output dir `dist`. Done.

**Netlify**: build command `npm run build`, publish directory `dist`.

**GitHub Pages**: `npm run build`, then publish `dist/`. If deploying to a
project sub-path (e.g. `user.github.io/repo/`), set `base: '/repo/'` in
`vite.config.ts` before building.

## Accessibility & performance notes

- Keyboard: `↑`/`↓` (or `←`/`→`) move between screens, `Enter`/`Space`
  activate pixel buttons, visible yellow focus ring everywhere.
- `prefers-reduced-motion` disables sprite animation, cloud drift, neon
  flicker, typewriter, wipe transitions and the countdown gag.
- Sound effects are OFF by default (toggle in the top-right HUD); audio is
  synthesized with WebAudio, never autoplays.
