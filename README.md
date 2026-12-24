<p align="center">
  <img src="public/n-dr-symbol.png" alt="n.dr symbol" width="160" />
</p>

<h1 align="center">Nicolas Del Rosario — Portfolio</h1>

<p align="center">
  A bilingual, static portfolio for software development work, experience, and writing.
</p>

<p align="center">
  <a href="https://www.nicolasdelrosario.com">Live site</a> ·
  <a href="https://github.com/nicolasdelrosario">GitHub</a> ·
  <a href="https://www.linkedin.com/in/nicolasdelrosario/">LinkedIn</a>
</p>

## Overview

This portfolio is built with Astro and presents the work, professional experience, and technical writing of Nicolas Del Rosario. Spanish is available at `/`; the English version lives at `/en/`.

## Stack

- Astro
- TypeScript
- CSS with shared design tokens
- Static generation with localized routes and sitemap support

## Development

```bash
npm install
npm run dev
npm run build
```

## Project structure

| Path | Purpose |
| --- | --- |
| `src/pages/` | Localized routes, RSS feeds and the 404 page |
| `src/components/` | Page bodies shared by both languages, navigation, projects, timeline and post lists |
| `src/layouts/BaseLayout.astro` | Document head, SEO metadata, theme bootstrap, navigation and footer |
| `src/data/content.ts` | All interface copy and factual portfolio data, per language |
| `src/content/blog/` | Articles in Markdown, one folder per language |
| `src/lib/` | Blog queries, dates, reading time and RSS |
| `src/styles/global.css` | Layout, components and motion |
| `tokens.css` | Colors, typography, spacing, and design tokens |
| `public/` | Favicon, app icons, social images, CVs, and static files |
| `brand/` | Original brand artwork, not deployed |

## Writing an article

Add the same file name to `src/content/blog/es/` and `src/content/blog/en/`, and point each `alternate` to the other version. Articles are public by default; set `published: false` to hide one.

The project uses Astro without a UI framework or additional runtime dependencies.
