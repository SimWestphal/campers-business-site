# 02c Landing page: Home page

<!-- Phase 3 of 4 of feature 02. Branch: feature/landing-home.
     Load with: /feature load 02c_landing-home. Requires 02b. -->

## Overview

Build the sections of the home page in `src/sections` and assemble the page `/` as described in the theme's `docs/pages.md`. All texts come from `src/content/home.ts` through a content loader, so a CMS (Sanity) can replace it later.

## Goals

- The home page matches the mockup in light and dark
- Content is fully separated from markup and loaded through one function

## Acceptance Criteria

- [ ] Content loader `getHomeContent()` (e.g. `src/content/get-home-content.ts`) returns the typed content from `home.ts`; sections and the page only use this function, never import `home.ts` directly
- [ ] Sections in `src/sections/`: Hero, Anders (`#anders`), Funktionen (`#funktionen`), Preise (`#preise`), Pilot (`#pilot`), FAQ (`#faq`), in the order of `docs/pages.md`
- [ ] Each section is a `<section aria-labelledby>`; exactly one `<h1>` on the page, no heading level jumps
- [ ] Page `src/app/page.tsx` only lists sections plus metadata, no styling
- [ ] Plan preview in the hero as two images (light/dark) from `public/img/plan-light.png` and `plan-dark.png` (1120 × 656, paths and size from `home.ts`), same `alt`, switched with `dark:hidden` / `hidden dark:block`
- [ ] Decorative SVGs have `aria-hidden="true"`
- [ ] No invented texts; placeholders in `[BRACKETS]` stay and are listed
- [ ] axe check of `/` in light and dark (Playwright MCP): no violations
- [ ] Comparison with `docs/mockups/startseite-hell.png` and `startseite-dunkel.png`: deviations listed
- [ ] lint, typecheck, tests, build pass

## Out of Scope

- Form pages, legal pages, 404 (02d)
- CMS integration (later feature, own ADR)

## Costs

- Expected: 0 USD.

## Technical Notes

- Branch: `feature/landing-home`
- Mockup PNGs are in `context/design/campers-business-website-theme/docs/mockups/` (delivered 2026-12-09).
- Plan images: in the theme package under `public/img/` (updated package version from 2026-12-09); copy to the project's `public/img/` in this phase. Converting to webp is optional (files are ~70 KB).
- Content loader shape: think of future Sanity documents (one document per section). Keep types in one place.

## References

- context/design/campers-business-website-theme/docs/pages.md (section "Startseite")
- context/design/campers-business-website-theme/src/content/home.ts
