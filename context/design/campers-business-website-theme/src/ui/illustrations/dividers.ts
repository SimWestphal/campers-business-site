/**
 * Pfade der organischen Übergänge. Dekorativ (aria-hidden), preserveAspectRatio="none".
 * Verwendet vom Rezept `divider` und der Komponente <Divider variant="…" />.
 */
export const dividerPaths = {
  hills: {
    viewBox: '0 0 1440 140',
    back: 'M0 70 C180 20 360 30 520 62 C700 98 880 40 1060 46 C1220 52 1340 86 1440 60 V140 H0 Z',
    front: 'M0 104 C220 76 420 92 640 108 C860 124 1080 86 1260 92 C1340 95 1400 104 1440 100 V140 H0 Z',
  },
  waveTop: { viewBox: '0 0 1440 60', path: 'M0 60 V34 C240 4 480 6 720 26 C960 46 1200 44 1440 16 V60 Z' },
  waveBottom: { viewBox: '0 0 1440 60', path: 'M0 0 V26 C260 56 520 52 760 30 C1000 8 1220 10 1440 40 V0 Z' },
  meadowTop: {
    viewBox: '0 0 1440 90',
    path: 'M0 90 V52 C200 10 420 6 640 34 C860 62 1080 58 1260 30 C1340 18 1400 22 1440 30 V90 Z',
  },
} as const;
