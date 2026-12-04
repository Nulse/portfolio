# ravier.dev

Personal site of Aurélien Ravier, design engineer and senior front-end developer, in French and English.

I directed it: goals, facts, choices and refusals. Claude Code wrote the code. The `/ai-agents` page tells how, including what went wrong, and the commit history keeps the co-author lines.

## Stack

Next.js 16 (App Router, Cache Components, React Compiler), React 19, TypeScript strict, Tailwind CSS 4, CVA, next-intl, Biome, Playwright with axe, pnpm. Why: [`docs/decisions`](docs/decisions).

## Design system

| Where                      | What                                                                                                                                                                                   |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/styles/theme.css`     | Tokens: colours in OKLCH, text sizes, fluid spacing, easings, one breakpoint. Tailwind defaults for colours, sizes and breakpoints are removed, so an off-system class does not exist. |
| `src/styles/utilities.css` | The few patterns used everywhere: page grid, display type, drawn links, scroll reveal.                                                                                                 |
| `src/styles/components`    | Hand-written CSS, only for what utilities say badly: arrow loop, sliding marker, glass header, canvas masks.                                                                           |
| `src/components/ui`        | Typed primitives (`Heading`, `Label`, `Lede`, `TextLink`, `ActionLink`, `Section`, `DetailList`…). `className` is for placement; the look belongs to the variants.                     |
| `src/components/study`     | Template of every page other than the home page: header, sections, next study.                                                                                                         |
| `src/components/home`      | Sections of the home page, built from the primitives.                                                                                                                                  |

## Commands

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm verify:fast  # lint, types, translations, unused CSS and code
pnpm verify       # the same, then the build and the browser tests
```

The browser tests run on the production build, on every page, in both languages and at four widths: no horizontal overflow, no axe violation (WCAG 2.2 AA), no dead link, keyboard use of the interactive parts. axe finds only part of the accessibility problems.

`SITE_INDEXED=true`, at build time, opens the site to search engines. `pnpm capture:share` remakes the preview of a shared link and the icon of the phone home screen.
