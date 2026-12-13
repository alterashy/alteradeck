# Altera Deck

Personal portfolio and project showcase, built with Astro 7 and Tailwind CSS 4.

## Features

- **Portfolio & Experience:** Overview, work history, categorized technical stack, and contact links.
- **Project Showcases:** Dedicated showcase pages with interactive screenshot galleries, full-size lightbox previews, architecture notes, and grouped tech stacks.
- **Deck Spectrum Tuner:** Live 4-color accent theme switcher (`Cyan`, `Amber`, `Emerald`, `Orange`) with pause control and `T` keyboard shortcut.
- **Static Deployment:** Builds cleanly for both root hosting and GitHub Pages.

## Commands

| Command        | Action                                            |
| :------------- | :------------------------------------------------ |
| `pnpm install` | Install dependencies                              |
| `pnpm dev`     | Start local dev server at `http://localhost:4321` |
| `pnpm build`   | Build static production site to `./dist/`         |
| `pnpm preview` | Preview the built site locally                    |

## Deployment

Pushes to `main` automatically build with `GITHUB_PAGES=true` and deploy `./dist` to GitHub Pages via `.github/workflows/deploy.yml`.
