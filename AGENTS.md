# AGENTS.md -- Portfolio Website

This is the portfolio website project for Clayton Clostio (Hannadio).

## First Run

Before doing anything else:
1. `cd /home/hannadio/ctclostio.github.io`
2. `npm install` (first time only)
3. `npm run build` to verify the project compiles
4. `npm run check` to verify TypeScript passes

## Stack

- React + TypeScript + Vite
- GitHub Pages deployment via `.github/workflows/pages.yml`
- All JSX lives in `src/main.tsx`; `Page` picks what to render from the URL path
- `scripts/prerender.mjs` writes one HTML file per page after the Vite build. Published
  posts are included automatically; any other new page needs an entry there too, or its
  URL returns the 404 page on GitHub Pages
- Single stylesheet at `src/styles.css`
- Project data in `src/data/projects.ts`; blog posts in `content/blog/`

## Conventions

- Always run `npm run check` before committing
- Always run `npm run build` before pushing
- Push to `main` triggers auto-deploy via GitHub Pages

## AI-assisted blog writing

Before drafting, rewriting, or proposing a blog post (including its title and
description), read and follow `content/AGENTS.md`. That file defines the blog's
voice. `BLOGGING.md` covers the mechanics of creating and publishing posts.
Keep writing instructions out of published post content and site assets.
