import { tv } from '../lib/tv';

/** Accordion auf Basis von <details>/<summary>. Offen: Attribut `open`, Variante group-open/acc. */
export const accordion = tv({
  slots: {
    base: 'flex flex-col gap-3',
    item: 'group/acc rounded-lg bg-card px-[22px]',
    trigger: 'flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-bold text-content-primary [&::-webkit-details-marker]:hidden',
    icon: 'grid size-8 flex-none place-items-center rounded-full bg-primary-tint text-[22px] leading-none text-primary transition-smooth group-open/acc:rotate-45',
    content: 'pb-5 text-body text-content-body',
  },
});
