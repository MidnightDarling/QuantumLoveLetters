# Contributing Guide

Welcome to the project. This repository is a mixed collection of art pieces built with
HTML/JS/CSS and a React + Three.js application (`Dialogue-Constellation`).

## 1) Development setup for HTML/JS art projects

These projects live as standalone files (for example under `ASCII Dream/`) and are treated as
render-first works. Keep setup minimal and reproducible.

### 1.1. Requirements
- Node.js 18+ and npm (optional for local server tooling).
- Modern browser with WebGL 2.0 for any canvas/WebGPU experiments.
- Git configured with your display name/email.

### 1.2. Local run workflow
- Place HTML entry file under an art directory with a descriptive name.
- Start with a static server (recommended):
  - `cd "ASCII Dream"` (replace with the target folder)
  - `npx serve .`
  - open the printed local URL
- If the page uses ES modules, ensure relative imports target browser-runnable files (`./xxx.js`).
- If you author in TypeScript/TSX, compile first and import the built JavaScript output.
- For quick iteration, prefer:
  - `npx lite-server`
  - `python3 -m http.server 5173`

### 1.3. Coding conventions
- Keep assets close to the art piece folder:
  - `images/`, `audio/`, `fonts/`, `data/`.
- Use UTF-8 files, 2-space indentation, and semicolon-consistent style.
- Use stable IDs for interactions (`id` fields, test hooks, anchors).
- Add short inline comments only for non-obvious logic.
- Avoid embedding secrets (API keys, tokens, private URLs).

## 2) Adding new art pieces

When adding a new piece, create or update these files together:

1. Add or update the file in the correct folder.
2. Add a short README note in the same folder describing intent and controls.
3. Update root `README.md` if the piece changes project scope.

### 2.1. Naming and organization
- Use clear directory names in English or bilingual titles (`snake-case` preferred).
- Entry file should be discoverable as `index.html` or clearly named (e.g. `my-piece.html`).
- For interactive works with dependencies, keep one folder per piece.

### 2.2. Metadata checklist
- Title
- Author/creator
- Date created
- Controls/instructions
- Browser requirements
- Dependencies (if any)

### 2.3. Asset and dependency policy
- Prefer no external runtime dependencies; if needed, pin versions.
- Keep media files reasonably sized.
- Check accessibility of external links and fallback gracefully if remote assets fail.

### 2.4. Self-review before commit
- Confirm page loads and interaction works in:
  - Chromium (desktop)
  - Safari (desktop)
  - Mobile Safari/Chrome if touch interaction is used
- Confirm there are no console-critical errors.
- Confirm file names and paths are case-consistent.

## 3) Three.js development guide for Dialogue-Constellation

`Dialogue-Constellation` is a Vite + React + Three.js project.

### 3.1. Environment and setup
- `cd Dialogue-Constellation`
- `npm install`
- `npm run dev` (local dev server)
- `npm run build` (type-check + production build)
- `npm run lint` (lint pass before commit)
- `npm run preview` (post-build verification)

### 3.2. Project map
- `src/main.tsx` — app bootstrap.
- `src/App.tsx` — scene composition and camera/controls.
- `src/dialogues.ts` — canonical dialogue data, emotion palette, lines.
- `src/components/*` — render nodes, lines, and visual effects.
- `src/constants.ts` — project-wide constants.

### 3.3. Adding a new dialogue node
Edit `src/dialogues.ts`.
- Add an object to `SAMSARA_DIALOGUES` with:
  - unique `id`
  - clear `text`
  - optional `emotion` (must exist in `EMOTION_COLORS`)
  - optional `coordinates` (2D source coordinates)
  - optional `glitch` boolean when intentional effects are needed
- If introducing a new emotion:
  - add matching color in `EMOTION_COLORS`
  - consider adding a readable visual style in UI components if needed

### 3.4. Adding constellation relations
Update `DIALOGUE_CONNECTIONS` with `[fromId, toId]` pairs.
- Ensure both IDs exist in `SAMSARA_DIALOGUES`.
- Keep semantic meaning in pairings; avoid creating accidental dense noise.

### 3.5. Rendering and performance notes
- Prefer small scene changes first (`npm run dev` hot reload).
- Keep frame-sensitive effects conservative:
  - bloom/chromatic settings in `App.tsx`
  - star count in `Stars` component
- Use `useMemo` for derived arrays/mappings used by render loops.
- If adding heavy assets, consider lazy loading and memoized geometry/materials.

### 3.6. Data and art acceptance rules
- New node content should remain in UTF-8 and avoid platform-specific glyph issues.
- New emotional states should be deterministic and testable in local interaction.
- Keep coordinates meaningful (no accidental overlap where possible).

## 4) Pull Request process

1. Branch from `main`.
2. Use a clear branch name:
   - `feat/art-piece-name`
   - `fix/dialogue-node-bug`
3. Keep commits focused; avoid mixing unrelated cleanup with visual changes.
4. PR title format:
   - `feat: add X art piece`
   - `fix: improve dialogue constellation rendering`
5. PR body must include:
   - Summary of changes
   - Setup and test commands run
   - What changed visually (if relevant)
   - Screenshots or short recording for visual pieces
   - Notes on performance/browser impact

### 4.1. Required checks before review
- If adding art HTML/JS: confirm local run command + screenshot/short note.
- If touching `Dialogue-Constellation`: run at least `npm run lint` and `npm run build`.
- Mention any skipped checks with reason.

### 4.2. Review expectations
- Prefer deterministic output and clear naming.
- Keep PRs small and descriptive.
- Resolve comments before merge.

## 5) Repository guardrails
- Do not delete or modify:
  - `.claude/`
  - `CLAUDE.md`
  - `.obsidian/`
- Do not add hard-coded credentials or local absolute paths.
- Keep generated/build artifacts out of version control unless explicitly requested.
