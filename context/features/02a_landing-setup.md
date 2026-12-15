# 02a Landing page: Setup

<!-- Phase 1 of 4 of feature 02 (landing page, local). Branch: feature/landing-setup.
     Load with: /feature load 02a_landing-setup -->

## Overview

Prepare the Next.js app for the website theme package in `context/design/campers-business-website-theme/`: `src/` structure, dependencies, design tokens, fonts, light/dark theme with toggle and static export. No visible pages yet besides a minimal test page.

## Goals

- The app builds as a static export with the theme's tokens, fonts and dark mode
- The project rules from the theme package are part of the project's own standards
- The theme package stays untouched as the handoff reference; `src/` is the only source from now on

## Acceptance Criteria

- [ ] `app/` moved to `src/app/`; alias `@/*` points to `./src/*`
- [ ] Theme files copied (not moved) to `src/`: `styles/globals.css`, `ui/lib/tv.ts`, `ui/recipes/*`, `ui/illustrations/*`, `content/*`
- [ ] `context/design/campers-business-website-theme/README.md` has a note at the top: "Handoff reference, do not maintain. Source of truth is `src/`."
- [ ] The theme's `CLAUDE.md` is NOT copied to the repo root. Its rules (layers, hard rules, a11y, language) are in `context/coding-standards.md` (section "Frontend")
- [ ] Dependencies installed as in the theme's `docs/dependencies.md`: `tailwind-variants` 3.3.x, `next-themes` 0.4.x, `lucide-react`; `tailwind-merge` only if the merge test needs it (see Technical Notes). No `@tailwindcss/postcss`: the project keeps `@tailwindcss/turbopack`
- [ ] ADR written (via `/adr`, next free number; 0004 (Terraform) and 0005 (account structure) come from 00) for `next-themes` and `lucide-react` and the `src/` layer structure, accepted by me before install
- [ ] Fonts via `next/font/google` (Figtree, Bricolage Grotesque, Caveat) in `src/app/fonts.ts`, variables on `<html>`, no Google CDN link anywhere
- [ ] `layout.tsx`: `lang="de"`, metadata from `src/content/site.ts`, `ThemeProvider` (class, default `system`), skip link, `<main id="inhalt">`
- [ ] Theme toggle (light, dark, system) as a client component: `<button>` with `aria-label` and visible state
- [ ] `next.config.ts`: `output: 'export'`, images `unoptimized`; compatibility with `cacheComponents` checked in the Next.js 16 docs
- [ ] Merge test from `docs/dependencies.md` passes (both expectations) as a real Vitest test (e.g. `src/ui/lib/tv.test.ts`)
- [ ] `vitest.config.ts` resolves the alias `@/`; `--passWithNoTests` removed from the `test` script (set temporarily in 01)
- [ ] Create Next App leftovers removed (Geist fonts, default page content, unused SVGs in `public/`), only after asking
- [ ] lint, typecheck, build pass; `out/` is created

## Out of Scope

- Components, sections, pages (02b–02d)
- Hosting and deploy (03, 04)
- Automated a11y tests (later, own feature)

## Costs

- Expected: 0 USD. No AWS resources.
- Cost risks / limits: none.

## Technical Notes

- Branch: `feature/landing-setup`
- Look up via Context7 BEFORE writing code: tailwind-variants 3.3 (`createTV`, is `tailwind-merge` still a separate dependency?), next-themes 0.4 (App Router, `suppressHydrationWarning`), Next.js 16 (`output: 'export'` together with `cacheComponents` and `partialPrefetching`, `next/font` with static export).
- ADR 0003 says merge is built into tailwind-variants ≥ 3.3; the theme says `tailwind-merge` 3 is a peer. The merge test decides; record the result in ADR 0003's consequences if it differs.
- Moving `app/` to `src/app/` is a structural change: approved by me on 2026-12-09.

## References

- context/design/campers-business-website-theme/README.md, CLAUDE.md, docs/dependencies.md
- docs/decisions/0002-host-nextjs-as-static-export-on-s3-cloudfront.md
- docs/decisions/0003-use-tailwind-variants-for-component-styling.md
