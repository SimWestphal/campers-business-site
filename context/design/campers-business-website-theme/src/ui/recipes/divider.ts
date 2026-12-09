import { tv, type VariantProps } from '../lib/tv';

/** Organische Übergänge. Pfade in ../illustrations/dividers.ts. */
export const divider = tv({
  slots: {
    base: 'block w-full',
    back: 'fill-hill',
    front: '',
  },
  variants: {
    variant: {
      hills: { base: 'h-28' },
      'wave-top': { base: 'h-12', front: 'fill-card' },
      'wave-bottom': { base: 'h-12', front: 'fill-card' },
      'meadow-top': { base: 'h-16', front: 'fill-meadow' },
    },
    /** Nur bei hills: Farbe des folgenden Abschnitts. */
    next: {
      background: { front: 'fill-background' },
      card: { front: 'fill-card' },
      night: { front: 'fill-night' },
    },
  },
  defaultVariants: { variant: 'hills', next: 'background' },
});

export type DividerVariants = VariantProps<typeof divider>;
