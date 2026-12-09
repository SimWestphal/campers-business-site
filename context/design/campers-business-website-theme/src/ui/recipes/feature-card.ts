import { tv, type VariantProps } from '../lib/tv';

/** FeatureCard: Icon in Blob-Form, Titel, Beschreibung; noch nicht verfügbare Funktionen mit Notiz „kommt später“. */
export const featureCard = tv({
  slots: {
    base: 'flex flex-col gap-3',
    header: 'flex items-center gap-3',
    icon: 'grid h-[54px] w-[58px] place-items-center',
    soon: '-rotate-3 font-hand text-hand-sm text-sun-ink-strong',
    title: 'text-h3',
    description: 'text-body text-content-body',
  },
  variants: {
    /** Im Raster der Reihe nach abwechseln: primary, meadow, sun. */
    tone: {
      primary: { icon: 'rounded-blob bg-primary-tint text-primary' },
      meadow: { icon: 'rounded-blob-2 bg-hill text-meadow-strong' },
      sun: { icon: 'rounded-blob-3 bg-sun-tint text-sun-ink-strong' },
    },
  },
  defaultVariants: { tone: 'primary' },
});

/** Raster für FeatureCards. */
export const featureGrid = 'grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-x-7 gap-y-9';

export type FeatureCardVariants = VariantProps<typeof featureCard>;
