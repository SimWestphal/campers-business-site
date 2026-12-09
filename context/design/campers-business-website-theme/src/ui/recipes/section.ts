import { tv, type VariantProps } from '../lib/tv';

/** Seitenabschnitt mit Fläche und Inhaltsbreite. Übergänge setzt <Divider> davor oder danach. */
export const section = tv({
  slots: {
    base: 'scroll-mt-6',
    inner: 'mx-auto flex max-w-content flex-col gap-10 px-gutter py-16 sm:py-20',
  },
  variants: {
    surface: {
      background: { base: 'bg-background' },
      card: { base: 'bg-card' },
      hero: { base: 'bg-hero' },
      /** Pilot-Band, Nachtszene. Text in content-inverse. */
      night: { base: 'bg-night text-content-inverse' },
    },
    width: {
      content: {},
      narrow: { inner: 'max-w-3xl' },
    },
  },
  defaultVariants: { surface: 'background', width: 'content' },
});

/** Überschriftenblock eines Abschnitts: optionale Handnotiz, H2, optionaler Intro-Text. */
export const sectionHeading = tv({
  slots: {
    base: 'flex max-w-3xl flex-col gap-3',
    title: 'text-h2',
    intro: 'text-lead text-content-body',
  },
  variants: {
    align: { start: {}, center: { base: 'mx-auto items-center text-center' } },
    inverse: { true: { title: 'text-content-inverse', intro: 'text-content-inverse-muted' } },
  },
  defaultVariants: { align: 'start', inverse: false },
});

export type SectionVariants = VariantProps<typeof section>;
export type SectionHeadingVariants = VariantProps<typeof sectionHeading>;
