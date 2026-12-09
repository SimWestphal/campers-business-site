# 02b Landing page: Components

<!-- Phase 2 of 4 of feature 02. Branch: feature/landing-components.
     Load with: /feature load 02b_landing-components. Requires 02a. -->

## Overview

Build one React component per recipe in `src/ui/recipes`, following the pattern in the theme's `docs/components.md`, plus the page frame (header, vehicle row, footer) and a local preview page `/dev/komponenten`.

## Goals

- Every visual building block exists once, as a component on top of its recipe
- All variants and states can be checked on one page, in light and dark

## Acceptance Criteria

- [ ] Components in `src/ui/components/*.tsx` (files kebab-case, components PascalCase): Button, Card, NoteCard, FeatureCard, PriceSign, Alert, Badge, Handnote, Accordion, Divider, Section, SectionHeading, SiteHeader (with theme toggle from 02a), VehicleRow, SiteFooter
- [ ] Form components Field, ChoiceGroup, Checkbox are NOT part of this phase (→ 02d, where they are used)
- [ ] Each component follows the pattern in `docs/components.md`: calls its recipe, sets `data-slot` on every part, outputs variants as `data-variant`/`data-size`/`data-tone`/`data-tilt`/`data-featured`, accepts `className` only for outer layout
- [ ] No class lists outside recipes, no colors outside tokens, optional slots are omitted (not rendered empty)
- [ ] States only via real attributes (`aria-*`, `data-state`, `open`), no state classes built in JS
- [ ] Server Components by default; `'use client'` only where needed (theme toggle)
- [ ] `/dev/komponenten` shows every component with all variants and states; it is only available with `npm run dev` and is NOT in the `out/` export (check: no `out/dev/` after `npm run build`)
- [ ] axe check (via Playwright MCP) of `/dev/komponenten` in light and dark: no violations, or each listed with a reason
- [ ] Comparison with the header and footer mockups (`docs/mockups/header-*.png`, `footer-*.png`): deviations listed
- [ ] lint, typecheck, tests, build pass

## Out of Scope

- Sections and pages (02c, 02d)
- Form components (02d)

## Costs

- Expected: 0 USD.

## Technical Notes

- Branch: `feature/landing-components`
- About 16 component files: more than the usual < 10 files, accepted because every file follows the same pattern.
- How to keep `/dev/komponenten` out of the export: research the Next.js 16 options during `/feature plan` (e.g. dev-only page extension or a build-time check) and propose one.
- Icons: `lucide-react`, names come from `src/content`.
- Known, accepted deviation: in `footer-hell.png` the vehicle details are blue (`primary`); the code uses `night` (navy) in both modes. Decided 2026-12-09: keep `night`, because `primary` turns light blue in dark mode and the details would vanish on the white bodies; strong blue stays reserved for buttons and links. Do not report this as a deviation.

## References

- context/design/campers-business-website-theme/docs/components.md
- context/coding-standards.md (section "Frontend", from 02a)
- docs/decisions/0003-use-tailwind-variants-for-component-styling.md
