# Grokxhat — Prompt Builder

A 100% offline, dependency-free prompt builder for **Grok / Flux** and **Midjourney**.
Click chips, watch a live preview, hit copy. Bilingual UI (English / Norsk) — but the
generated prompt is always in English so models behave consistently.

## Features

- **Two output modes** — Flux (natural sentence) or Midjourney (comma-separated tags with `--ar 16:9 --v 6`)
- **Chip-based UI** across five SFW categories: Style, Lighting, Camera, Colors, Mood
- **Live preview** — the prompt updates as you type and click
- **Randomize** — one-click rolls a fresh combination
- **Preset templates** — Tips & Tricks section drops in ready-made prompts
- **Copy to clipboard** with a tiny confirmation
- **Bilingual UI** — toggle EN ↔ NO; language preference and mode are remembered
- **Zero dependencies** — pure HTML, CSS, JS. No build step. No tracking.

## Run locally

It's a static site — any way you serve `index.html` works.

```bash
# Option 1: just open it
open index.html

# Option 2: a tiny local server
npx --yes serve . -l 4173
# then visit http://localhost:4173
```

## Deploy

The repo includes a `vercel.json`, so deploying to Vercel is one click — point Vercel
at this repo and ship. Any static host (Netlify, GitHub Pages, Cloudflare Pages) works
just as well; there is nothing to build.

## Bilingual notes / Tospråklig

- **English** — Use the **EN / NO** toggle in the header to switch the UI. Chip labels
  change with the language, but the prompt that gets copied is always English.
- **Norsk** — Bruk **EN / NO**-bryteren øverst for å bytte språk. Chip-etikettene
  følger språket, men selve prompten som kopieres er alltid på engelsk.

## Repo

Source: <https://github.com/datman1998/claude>
