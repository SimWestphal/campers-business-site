# 02d Landing page: Form pages, legal pages, 404

<!-- Phase 4 of 4 of feature 02. Branch: feature/landing-forms-legal.
     Load with: /feature load 02d_landing-forms-legal. Requires 02b. -->

## Overview

Build the pages `/warteliste` and `/kontakt` with their forms (UI and client-side validation only), their success states, the legal pages `/impressum` and `/datenschutz` as placeholders and a 404 page. Sending the forms is prepared as an interface without a real target: the backends come in 06 (waitlist) and 07 (contact).

## Goals

- Both forms look and behave like the final version, except that nothing is sent
- Legal pages and 404 exist with a shared text page layout

## Acceptance Criteria

- [ ] Form components in `src/ui/components/`: Field (input, select, textarea), ChoiceGroup, Checkbox, following `docs/components.md`
- [ ] `/warteliste`: header, form fields in the order of `docs/pages.md`, "So geht es weiter" as `<ol>`; success state "Fast geschafft." with focus on the success heading
- [ ] `/kontakt`: header with `mailto:` card, form fields in the order of `docs/pages.md`; success state "Danke, {name}."
- [ ] Success as a state of the same page or as `/…/danke` route: decided in the plan (static export: no server)
- [ ] Validation in the client on blur and on submit: `aria-invalid="true"`, error text via `aria-describedby`, focus on the first invalid field; labels visible, required marked as text "(Pflicht)"
- [ ] Submit button `loading` while sending; server error shown as Alert danger above the button
- [ ] Sending goes through one function per form (e.g. `submitWaitlist(data)`, `submitContact(data)`) in `src/lib/forms/`, typed with Zod schemas shared with the later Lambda; for now a stub that does NOT send anything and is clearly marked
- [ ] Spam protection prepared: honeypot field (hidden visually and for screen readers) and time check in the schema
- [ ] Legal pages `/impressum` and `/datenschutz` with one shared text page component; content from `src/content/legal.ts` as `[IMPRESSUM-TEXT]` and `[DATENSCHUTZ-TEXT]` placeholders. No legal texts written by Claude
- [ ] 404 page (`not-found.tsx`) using the same layout; texts from `src/content`, missing texts as `[PLATZHALTER]` and reported
- [ ] Content loaders per page as in 02c (`getWaitlistContent()`, `getContactContent()`, `getLegalContent()`)
- [ ] axe check of all new pages in light and dark (Playwright MCP), including the error states of the forms
- [ ] Comparison with `docs/mockups/warteliste-hell.png` and `kontakt-hell.png`: deviations listed
- [ ] lint, typecheck, tests, build pass

## Out of Scope

- Real form backends: waitlist with double opt-in (06), contact via e-mail (07)
- Real legal texts (from me; required before 03 makes the site public)
- Cookie banner, terms (AGB), accessibility statement

## Costs

- Expected: 0 USD.

## Technical Notes

- Branch: `feature/landing-forms-legal`
- Zod is a new dependency (CLAUDE.md requires Zod for validation): confirm in the plan.
- Static export: no Server Actions, no API routes. The stub keeps the interface the real fetch to API Gateway will use later.
- Probably more than 10 files: if the plan shows too many, split into 02d-1 (forms) and 02d-2 (legal + 404).

## Follow-ups (for later features)

- 03: acceptance criterion "real Impressum and Datenschutz, no `[PLACEHOLDERS]` left" before the site goes public
- 06/07: extend the privacy policy with the form data processing (AWS, eu-central-1)

## References

- context/design/campers-business-website-theme/docs/pages.md (sections "Warteliste", "Kontakt", "Formulare")
- context/design/campers-business-website-theme/src/content/waitlist.ts, contact.ts, site.ts
