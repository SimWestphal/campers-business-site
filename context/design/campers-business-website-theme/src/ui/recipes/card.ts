import { tv, type VariantProps } from '../lib/tv';

/** Card: Kopf, Eyebrow, Titel, Beschreibung und Fuß sind optional. Abstände kommen aus gap. */
export const card = tv({
  slots: {
    base: 'flex flex-col gap-4 rounded-lg bg-card p-6 text-content-body',
    header: 'flex flex-col gap-1.5',
    eyebrow: 'font-heading text-step text-primary',
    title: 'text-h3',
    description: 'text-small text-content-muted',
    content: 'text-body',
    footer: 'flex flex-wrap items-center gap-3 text-small text-content-muted',
  },
  variants: {
    size: {
      md: {},
      /** Formular- und Bestätigungskarte. */
      lg: { base: 'gap-5 rounded-xl p-9 shadow-float', title: 'text-title' },
    },
    elevated: { true: { base: 'shadow-card' } },
  },
  defaultVariants: { size: 'md', elevated: false },
});

export type CardVariants = VariantProps<typeof card>;
