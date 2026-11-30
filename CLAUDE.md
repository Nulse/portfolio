@AGENTS.md

# Portfolio — Aurélien Ravier

Personal site of a senior front-end developer and design engineer. French at the root, English under `/en`.

## Stack

- Next.js 16 (App Router, Cache Components, React Compiler, Turbopack), React 19, TypeScript 7 strict (zero `any`)
- Tailwind CSS 4 with hand-written CSS where it reads better
- next-intl 4: routing in `src/i18n/`, locale read from `next/root-params`, no locale detection, no cookie
- Biome for lint and format, pnpm, Node 24
- Check every API against the docs in `node_modules/next/dist/docs/` or Context7 before writing code

## Commands

- `pnpm dev`, `pnpm build`, `pnpm lint`, `pnpm format`
- `pnpm verify:fast` (lint, types, translations, unused CSS, unused code): also run by a Stop hook
- `pnpm verify`: the same, then the production build and the browser tests (axe, overflow, links, keyboard)
- `pnpm capture`: screen-by-screen captures for the reviewing agents

## Rules

- A change takes its dead code with it: no unused variant, style, text or dependency left behind
- Texts in `messages/` and `content/` are not changed without Aurélien's approval
- Accessibility: WCAG 2.2 AA target, keyboard and screen reader checked, `prefers-reduced-motion` respected
- Conventional commits, `feature/` `fix/` `chore/` branches, rebase, never push automatically
- Keep the `Co-Authored-By` line in commits: the history shows how the site was made
- One short dated note per significant choice in `docs/decisions/`
