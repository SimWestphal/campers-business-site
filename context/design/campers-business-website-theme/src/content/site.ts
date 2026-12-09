/** Seitenweite Texte: Navigation, Footer, Meta. Platzhalter in [ECKIGEN KLAMMERN] vor dem Livegang ersetzen. */
export const site = {
  name: 'campers-business',
  description: 'Belegungsplanung für Camping- und Stellplätze',
  email: '[E-MAIL-ADRESSE]',
  skipLink: 'Zum Inhalt springen',
  logoLabel: 'campers-business, zur Startseite',
  nav: [
    { label: 'Funktionen', href: '/#funktionen' },
    { label: 'Preise', href: '/#preise' },
    { label: 'Kontakt', href: '/kontakt' },
  ],
  cta: { label: 'Auf die Warteliste', href: '/warteliste' },
  vehicleRow: {
    note: 'Für jeden ein Platz. Vom Zelt bis zum Wohnmobil.',
    sceneLabel:
      'Ein Wohnmobil, ein Wohnwagen, ein Bus und ein Hochdachkombi stehen zwischen Bäumen auf den Stellplätzen A-01 bis A-04.',
    signs: ['A-01', 'A-02', 'A-03', 'A-04'],
  },
  footer: {
    brandText: 'Belegungsplanung für Camping- und Stellplätze. Mit Liebe gebaut, gerade noch in Entwicklung.',
    groups: [
      {
        title: 'Produkt',
        links: [
          { label: 'Funktionen', href: '/#funktionen' },
          { label: 'Preise', href: '/#preise' },
          { label: 'Warteliste', href: '/warteliste' },
        ],
      },
      {
        title: 'Kontakt',
        links: [
          { label: 'Kontaktformular', href: '/kontakt' },
          { label: '[E-MAIL-ADRESSE]', href: 'mailto:[E-MAIL-ADRESSE]' },
        ],
      },
      {
        title: 'Rechtliches',
        links: [
          { label: 'Impressum', href: '/impressum' },
          { label: 'Datenschutz', href: '/datenschutz' },
        ],
      },
    ],
    copyright: '© 2026 campers-business',
  },
} as const;
