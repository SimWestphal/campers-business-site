import { tv, type VariantProps } from '../lib/tv';

/**
 * Field: sichtbares Label, optional Hinweis und Fehler.
 * Fehlerzustand: aria-invalid="true" am Control. Der Fehlertext erscheint dann über group-has-[].
 * Hinweis und Fehler sind per aria-describedby mit dem Control verknüpft.
 */
export const field = tv({
  slots: {
    base: 'group/field flex flex-col gap-1.5',
    label: 'text-label text-content-primary',
    required: 'font-normal text-content-muted',
    hint: 'text-small text-content-muted',
    control: 'rounded-md border-2 border-line-input bg-field text-body text-content-primary aria-invalid:border-danger disabled:cursor-not-allowed disabled:opacity-60',
    error: 'hidden text-small text-danger-ink group-has-[[aria-invalid=true]]/field:block',
  },
  variants: {
    control: {
      input: { control: 'h-12 px-3.5' },
      select: { control: 'h-12 px-3' },
      textarea: { control: 'min-h-24 resize-y px-3.5 py-3' },
    },
  },
  defaultVariants: { control: 'input' },
});

/** Mehrere Felder nebeneinander. */
export const fieldRow = 'grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4';

export type FieldVariants = VariantProps<typeof field>;
