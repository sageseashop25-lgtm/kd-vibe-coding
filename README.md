# Developing Taste in Vibe Coding

An interactive 19-slide workshop deck by KD, teaching beginners that AI amplifies taste rather than creating it.

## Run locally

```bash
python3 -m http.server 8765
```

Open `http://localhost:8765`. Navigate with ← / → or click the dots. Press `C` for the contents grid.

## Deploy

This is a static site — no build step.

**Source repo:** https://github.com/sageseashop25-lgtm/kd-vibe-coding
**Production branch:** `main` (this repo has no `master` branch)

For Cloudflare Pages:

- **Framework preset:** None
- **Root directory:** leave empty
- **Build command:** leave empty
- **Build output directory:** `.`
- **Production branch:** `main`
- **Environment variables:** none

Or upload `kd-vibe-coding-cloudflare.zip` as a Direct Upload. Deep links like `#p12` work via `_redirects`.

## Structure

- `index.html` — all 22 slides
- `presenter-script.html` — full bilingual presenter run sheet (readable version)
- `presenter-script.md` — same script, raw Markdown source
- `prompt-log.html` — KD's prompts from the planning chat, shared for the team
- `cohost.html` — co-host brief with the live build-session flow and paste-ready Discord messages
- `css/styles.css` — design system (Dusty Lavender `#C9A0DC`, Light Academia × Japandi × Bento)
- `css/components.css` — interactive widgets
- `js/deck.js` — navigation, quizzes, mood board, fit-to-viewport engine
- `assets/brand/` — KD wordmark (recolored to lavender, geometry untouched)
- `assets/images/` — good/bad UX comparison screenshots
- `assets/fonts/` — self-hosted Instrument Serif / Sans, Geist Mono
