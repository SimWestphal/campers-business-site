import { tv, type VariantProps } from '../lib/tv';

/** Auswahl-Pills (Radio in <fieldset>). Gewählt und Fokus über peer-checked / peer-focus-visible. */
export const choiceGroup = tv({
  slots: {
    base: 'm-0 flex flex-col gap-2 border-0 p-0',
    legend: 'mb-2 p-0 text-label text-content-primary',
    options: 'flex flex-wrap gap-2',
    pill: 'relative inline-flex cursor-pointer',
    input: 'peer sr-only',
    pillLabel: 'inline-flex h-11 items-center rounded-full border-2 border-line-input px-4 text-label text-content-primary transition-smooth peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus',
  },
});

/** Checkbox mit Text. Fehler: aria-invalid="true" an der Checkbox. */
export const checkbox = tv({
  slots: {
    base: 'group/checkbox flex flex-col gap-1.5',
    label: 'flex cursor-pointer items-start gap-3 text-small text-content-body',
    input: 'mt-0.5 size-5 flex-none accent-primary aria-invalid:outline-2 aria-invalid:outline-offset-2 aria-invalid:outline-danger',
    error: 'hidden text-small text-danger-ink group-has-[[aria-invalid=true]]/checkbox:block',
  },
  variants: {
    variant: {
      default: {},
      /** Gelber Kasten, z. B. „Ich möchte Pilotbetrieb werden.“ */
      highlight: { label: 'rounded-lg bg-sun-tint px-4 py-3.5 text-label font-normal text-sun-ink' },
    },
  },
  defaultVariants: { variant: 'default' },
});

export type CheckboxVariants = VariantProps<typeof checkbox>;
