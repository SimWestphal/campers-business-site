import { tv, type VariantProps } from '../lib/tv';

/**
 * NoteCard („Was wir anders machen“): gelber Zettel mit dem Ärgernis, darunter die Antwort.
 * Titel optional. Ist er da, wird der Text normal statt halbfett (über has-[]).
 */
export const noteCard = tv({
  slots: {
    base: 'group/note flex flex-col',
    quote: 'relative z-0 mx-3 -mb-3.5 rounded-note bg-sun-tint px-5 pt-[18px] pb-[26px] font-hand text-hand font-medium text-sun-ink',
    body: 'relative z-10 flex gap-3 rounded-lg bg-card p-[22px] shadow-card',
    icon: 'grid size-[30px] flex-none place-items-center rounded-full bg-meadow text-content-inverse',
    content: 'flex flex-col gap-1',
    title: 'text-h3',
    text: 'text-body font-medium text-content-primary group-has-[[data-slot=note-card-title]]/note:font-normal group-has-[[data-slot=note-card-title]]/note:text-content-body',
  },
  variants: {
    /** Im Raster abwechseln. */
    tilt: {
      left: { quote: '-rotate-[1.6deg]' },
      right: { quote: 'rotate-[1.2deg]' },
    },
  },
  defaultVariants: { tilt: 'left' },
});

export type NoteCardVariants = VariantProps<typeof noteCard>;
