# 0003. Use tailwind-variants for component styling (slots and variants)

- Status: Accepted
- Date: 2026-12-09

## Context

The landing page (feature 02) is designed in Claude Design and then converted into Next.js components with Tailwind CSS 4. The goal is one file per component, built on shared design tokens, with variants (e.g. button primary/secondary) and multi-part components (e.g. a card with base, title and body).

With plain Tailwind, every part gets long `className` strings, and variants turn into conditional class logic in each component. Tailwind itself has no component slots: its `@slot` directive only defines custom variants in CSS (`@custom-variant`).

## Decision

Use the library `tailwind-variants` (`tv()`) for component styling:

- **Slots** for the styling of the parts of a component (`base`, `title`, `body`, ...).
- **Variants** for visual variations (`tone`, `size`, ...), applied to all slots at once.
- **Content** stays plain React: `children` and `ReactNode` props (e.g. `actions={<Button />}`). tv slots only style, they do not insert content.
- **BEM as the mental model**: every component is planned as Block, Element and Modifier and maps 1:1 to tailwind-variants. No BEM class names in the markup; the classes come from the slots.

  | BEM | tailwind-variants | Example |
  |---|---|---|
  | Block `card` | recipe `card = tv({...})` | `card` |
  | Element `card__title` | slot `title` | `title: 'font-display text-xl'` |
  | Modifier `card--highlight` | variant `tone: 'highlight'` | `card({ tone: 'highlight' })` |

- Colors, fonts and spacing come from the design tokens in `@theme` (globals.css). No arbitrary values such as `bg-[#1a2b3c]` in tv recipes.

## Alternatives Considered

- Plain Tailwind classes in `className`: pros: no extra dependency. Cons: long class strings, variant logic repeated in every component, harder to see how a design element maps to code.
- class-variance-authority (cva): pros: small, simple API for variants. Cons: no slots, a multi-part component (card with title and body) would need one recipe per part.
- Classic BEM CSS classes (`.card__title { @apply ... }`): pros: well-known naming convention, readable markup. Cons: styles move away from the component into a separate CSS file, loses much of Tailwind's utility-first approach, tailwind-variants would not be needed.

## Consequences

- One new runtime dependency (`tailwind-variants`). Since v3.3 class conflict resolution is built in, so `tailwind-merge` is not needed separately (check the current version during `/feature plan`).
- Each component has one readable recipe (slots + variants); the design export maps more directly to code.
- TypeScript types for variant props come from `VariantProps<typeof recipe>`.
- The recipe structure (where recipes live, naming) is defined in `context/coding-standards.md` (Phase 1).
- Works only through class names, so it is compatible with the static export (ADR 0002).
