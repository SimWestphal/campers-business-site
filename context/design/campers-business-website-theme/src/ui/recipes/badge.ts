import { tv, type VariantProps } from '../lib/tv';

/** Badge: kurzes Etikett, optional mit Punkt. */
export const badge = tv({
  slots: {
    base: 'inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-small font-semibold',
    dot: 'size-2 rounded-full bg-current',
  },
  variants: {
    variant: {
      /** Auf bg-hero. */
      info: { base: 'bg-card text-primary-strong' },
      success: { base: 'bg-success-tint text-success-ink' },
      note: { base: 'bg-sun-tint text-sun-ink' },
    },
  },
  defaultVariants: { variant: 'info' },
});

/** Handschrift-Notiz. Höchstens ein Satz, nie für Pflichtinformation. */
export const handnote = tv({
  base: 'm-0 inline-block font-hand text-hand',
  variants: {
    tone: {
      meadow: 'text-meadow-strong',
      primary: 'text-primary-strong',
      sun: 'text-sun-ink-strong',
      /** Auf night, meadow oder footer. */
      inverse: 'text-content-inverse',
    },
    tilt: { none: '', left: '-rotate-2', right: 'rotate-2' },
    size: { md: '', sm: 'text-hand-sm' },
  },
  defaultVariants: { tone: 'meadow', tilt: 'none', size: 'md' },
});

export type BadgeVariants = VariantProps<typeof badge>;
export type HandnoteVariants = VariantProps<typeof handnote>;
