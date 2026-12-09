import { tv, type VariantProps } from '../lib/tv';

/**
 * Button: <a> für Navigation, <button> für Aktionen.
 * Zustände über Attribute: aria-disabled="true", data-state="loading" + aria-busy="true".
 */
export const button = tv({
  slots: {
    base: 'group/button inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-label font-bold no-underline transition-smooth aria-disabled:pointer-events-none aria-disabled:border-transparent aria-disabled:bg-line-strong aria-disabled:text-content-muted data-[state=loading]:cursor-progress',
    spinner: 'hidden size-4 animate-spin rounded-full border-2 border-current border-r-transparent group-data-[state=loading]/button:inline-block',
    label: '',
  },
  variants: {
    variant: {
      primary: { base: 'bg-primary text-primary-foreground hover:bg-primary-hover' },
      secondary: { base: 'border-2 border-primary text-primary-strong hover:bg-card' },
      /** Nur auf bg-night (Pilot-Band). */
      sun: { base: 'bg-sun text-sun-foreground hover:bg-sun-hover' },
    },
    size: {
      md: {},
      lg: { base: 'h-13 px-7 text-body' },
    },
  },
  defaultVariants: { variant: 'primary', size: 'md' },
});

export type ButtonVariants = VariantProps<typeof button>;
