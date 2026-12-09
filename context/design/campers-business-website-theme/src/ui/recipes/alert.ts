import { tv, type VariantProps } from '../lib/tv';

/** Alert: role="alert" bei danger, sonst role="status". Titel optional. */
export const alert = tv({
  slots: {
    base: 'flex items-start gap-2.5 rounded-md border px-3.5 py-3 text-label font-normal',
    icon: 'mt-0.5 size-[18px] flex-none',
    content: 'flex flex-col gap-0.5',
    title: 'font-semibold',
    description: '',
  },
  variants: {
    variant: {
      danger: { base: 'border-danger-line bg-danger-tint text-danger-ink' },
      success: { base: 'border-success-line bg-success-tint text-success-ink' },
      info: { base: 'border-transparent bg-primary-tint text-primary-strong' },
    },
  },
  defaultVariants: { variant: 'info' },
});

export type AlertVariants = VariantProps<typeof alert>;
