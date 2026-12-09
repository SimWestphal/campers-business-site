import { tv, type VariantProps } from '../lib/tv';

/** PriceSign: Paket als Stellplatzschild mit Pfosten. Höchstens ein `featured` pro Reihe. */
export const priceSign = tv({
  slots: {
    base: 'flex flex-col items-center',
    board: 'flex w-full flex-col items-center gap-1 rounded-lg bg-card px-3 pt-[22px] pb-5 text-center text-content-primary shadow-card transition-smooth',
    name: 'font-heading text-lg font-bold',
    price: 'font-heading text-price tabular-nums',
    size: 'text-small text-content-muted',
    post: 'h-[26px] w-2 rounded-b-sm bg-hill',
  },
  variants: {
    featured: {
      true: {
        board: '-translate-y-2.5 bg-primary text-primary-foreground',
        size: 'text-primary-tint',
        post: 'h-9 bg-primary',
      },
    },
  },
  defaultVariants: { featured: false },
});

/** Reihe der Schilder. */
export const priceSignRow = 'grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] items-end gap-4';

export type PriceSignVariants = VariantProps<typeof priceSign>;
