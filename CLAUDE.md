# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Dibslist is a single-page pre-launch landing site for dibslist.org ("object-aware checkout for the internet"). It is a Next.js 15 App Router project (React 19, TypeScript strict) configured for **static export** (`output: "export"` in `next.config.mjs`) — there is no server runtime, no API routes, and no dynamic rendering. The build emits plain HTML/CSS to `out/`.

## Commands

```bash
npm install        # install dependencies
npm run dev        # dev server at http://localhost:3000
npm run build      # static export to out/ — use this to verify changes compile
npm run lint       # next lint
```

There are no tests.

## Deployment

Pushes to `main` trigger `.github/workflows/nextjs.yml`, which runs `next build` and deploys `out/` to GitHub Pages at https://dibslist.org (custom domain set via `public/CNAME` — do not remove that file). Anything merged to `main` goes live.

## Structure and conventions

The entire site is three files in `app/`:

- `app/page.tsx` — all landing-page copy and markup. The early-access signup is a Google Form linked via the `FORM_URL` constant at the top of the file.
- `app/layout.tsx` — metadata/OpenGraph tags and the Google Font (Stint Ultra Expanded, exposed as `--font-stint`, used only for the `h1` logo).
- `app/globals.css` — all styling. Plain CSS (no Tailwind/CSS modules) with design tokens in `:root` (`--bg`, `--ink`, `--accent`, etc.). The aesthetic is deliberately minimal/retro: Times New Roman body text, cream background, burnt-orange accent. Match existing class-based styles rather than introducing inline styles or a CSS framework.

Because of static export, `images` are unoptimized and `trailingSlash: true` is set — keep both when touching `next.config.mjs`, as GitHub Pages depends on them.

Copy style on the page is intentionally lowercase (headings like "how it works"); keep that voice when editing content.
