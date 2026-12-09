import { tv } from '../lib/tv';

/** Wiesenband mit Fahrzeugen und darunter der Footer. */
export const vehicleRow = tv({
  slots: {
    base: 'bg-meadow',
    inner: 'mx-auto flex max-w-content flex-col gap-4 px-gutter pt-1',
    note: 'm-0 text-center font-hand text-hand text-content-inverse',
    scene: 'flex items-end justify-between gap-1.5 overflow-hidden',
    vehicle: 'h-auto min-w-0',
    filler: 'h-auto min-w-5',
    spacer: 'h-[18px]',
  },
});

export const siteFooter = tv({
  slots: {
    base: 'bg-footer text-content-inverse-muted',
    inner: 'mx-auto grid max-w-content gap-10 px-gutter py-12 md:grid-cols-[1.4fr_repeat(3,1fr)]',
    brand: 'flex flex-col gap-3',
    brandText: 'max-w-[34ch] text-small',
    group: 'flex flex-col gap-2',
    groupTitle: 'text-label text-content-inverse',
    link: 'text-small text-content-inverse-muted underline-offset-4 hover:text-content-inverse hover:underline',
    bottom: 'mx-auto max-w-content border-t border-white/10 px-gutter py-5 text-small',
  },
});
