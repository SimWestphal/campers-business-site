/** Startseite. Reihenfolge der Abschnitte siehe docs/pages.md. Icons: Namen aus lucide-react. */
export const home = {
  meta: {
    title: 'campers-business: Belegungsplanung für Camping- und Stellplätze',
    description:
      'Belegungsplan, Tagesliste für die Rezeption und faire Preise für kleine und mittlere Camping- und Stellplätze. Jetzt auf die Warteliste.',
  },
  hero: {
    handnote: 'Für alle, die Plätze lieber planen als suchen',
    titleLines: ['Wer steht wo.', 'Wer kommt heute.', 'Was ist zu tun.'],
    lead:
      'campers-business ist die Belegungsplanung für kleine und mittlere Camping- und Stellplätze. Ein Plan, der auf einen Blick zeigt, was los ist. Eine Liste, die der Rezeption den Tag sortiert. Und Preise, die fair bleiben.',
    primary: { label: 'Auf die Warteliste', href: '/warteliste' },
    secondary: { label: 'Was es kann', href: '#funktionen' },
    note: 'Ab 9 € im Monat. Unbegrenzt viele Nutzer, keine Einrichtungsgebühr.',
    planPreview: {
      srcLight: '/img/plan-light.png',
      srcDark: '/img/plan-dark.png',
      width: 1120,
      height: 656,
      alt: 'Ausschnitt aus dem Belegungsplan: sechs Stellplätze über eine Woche. Farbige Balken zeigen reservierte, eingecheckte und gesperrte Plätze, heute fällige sind orange markiert.',
      caption: 'Reserviert hell, eingecheckt kräftig, gesperrt schraffiert.',
      handnote: 'Orange heißt: heute kümmern',
    },
  },
  pains: {
    id: 'anders',
    title: 'Was an Platzsoftware oft nervt. Und was wir anders machen.',
    intro:
      'Bevor wir losgelegt haben, haben wir rund 170 Bewertungen von Campingplatz-Software gelesen. Ein paar Sätze tauchten immer wieder auf. Die haben wir uns aufgeschrieben, und hier sind sie, jeweils mit unserer Antwort.',
    items: [
      { quote: 'Im Plan sieht man nicht, wer schon da ist.', answer: 'Jeder Status hat Farbe, Muster und Symbol. Was heute fällig oder überfällig ist, fällt sofort auf.' },
      { quote: 'Umbuchen dauert ewig.', answer: 'Belegungen im Plan verschieben. Platzwechsel mitten im Aufenthalt, ohne neue Buchung.' },
      { quote: 'Die Dauercamper stehen in einer Excel-Liste.', answer: 'Saison- und Jahrespauschalen mit Raten. Bis wann bezahlt ist, rechnet das System selbst.' },
      { quote: 'Jede Person im Team kostet extra.', answer: 'Unbegrenzt viele Nutzer. Die Rezeption sieht Gäste, der Platzwart nur die Belegung.' },
      { quote: 'Im Winter zahlen wir für einen leeren Platz.', answer: 'Saisonpause: Monate, in denen Sie geschlossen haben, kosten nichts.' },
      { quote: 'Erst steigt der Preis, dann kommen die Daten nicht raus.', answer: 'Gründerpreis mit 24 Monaten Garantie. Export als CSV jederzeit, auch nach der Kündigung.' },
    ],
  },
  features: {
    id: 'funktionen',
    title: 'Alles für Planung und Rezeption. Nichts, was Sie nicht brauchen.',
    soonLabel: 'kommt später',
    items: [
      { icon: 'CalendarRange', title: 'Belegungsplan', text: 'Alle Stellplätze auf einer Zeitachse, nach Bereichen gruppiert. Komfortabel oder kompakt, mit freien Plätzen je Nacht.' },
      { icon: 'Tablet', title: 'Heute an der Rezeption', text: 'Anreisen, Abreisen und Überfälliges als Liste. Einchecken mit einem Tipp, auch am Tablet.' },
      { icon: 'Lock', title: 'Sperrzeiten', text: 'Wartung, Saisonschluss oder Eigennutzung: Gesperrte Plätze blockieren den Plan wie eine Belegung.' },
      { icon: 'TriangleAlert', title: 'Passt der Platz?', text: 'Fahrzeuglänge, Strom und Wasser werden geprüft. Unpassendes gibt eine Warnung, die man bewusst bestätigt.' },
      { icon: 'Users', title: 'Rollen und Rechte', text: 'Rollen je Campingplatz. Wer keine Gastdaten sehen darf, sieht im Plan nur „Belegt“.' },
      { icon: 'FileUp', title: 'Umzug aus Excel', text: 'Stellplätze per CSV übernehmen, Belegungen jederzeit als CSV exportieren.' },
      { icon: 'Move', title: 'Ziehen und Zuweisen', text: 'Belegungen per Ziehen verschieben, Gäste ohne Platz zuweisen, Wunschplätze fixieren.', soon: true },
      { icon: 'Tag', title: 'Tarife und Pauschalen', text: 'Saisons, Staffelpreise nach Aufenthaltsdauer und Jahrespauschalen mit Raten, nachvollziehbar aufgeschlüsselt.', soon: true },
    ],
  },
  pricing: {
    id: 'preise',
    title: 'Bezahlt wird nach Platzgröße. Der Rest ist drin.',
    included: [
      'Unbegrenzt viele Nutzer und Rollen',
      'Alle Funktionen in jedem Paket',
      'Keine Einrichtungsgebühr, keine Provision',
      'Geschlossene Monate kosten nichts',
      'Monatlich kündbar, Export jederzeit',
    ],
    plans: [
      { name: 'Mini', price: '9 €', size: 'bis 10 Stellplätze' },
      { name: 'Klein', price: '19 €', size: 'bis 30 Stellplätze', featured: true },
      { name: 'Mittel', price: '39 €', size: 'bis 80 Stellplätze' },
      { name: 'Groß', price: '79 €', size: 'bis 200 Stellplätze' },
    ],
    note: 'Geplante Preise zum Start, pro Monat, zuzüglich Umsatzsteuer. Über 200 Stellplätze auf Anfrage. Die ersten 20 Betriebe behalten ihren Preis 24 Monate lang.',
    handnote: 'Im Winter geschlossen? Dann zahlen Sie in der Zeit nichts.',
  },
  pilot: {
    id: 'pilot',
    title: 'Pilotbetriebe gesucht',
    text: 'Sie nutzen campers-business in der Pilotphase kostenlos, sagen uns, was im Betrieb fehlt, und behalten danach den Gründerpreis. Wir bauen das mit Ihnen, nicht für eine Schublade.',
    cta: { label: 'Auf die Warteliste', href: '/warteliste' },
  },
  faq: {
    id: 'faq',
    title: 'Was oft gefragt wird',
    items: [
      { q: 'Wann geht es los?', a: 'Sobald die erste Version im Pilotbetrieb stabil läuft. Wer auf der Warteliste steht, erfährt es zuerst und bekommt den Gründerpreis.' },
      { q: 'Brauche ich besondere Hardware?', a: 'Nein. campers-business läuft im Browser am Computer und am Tablet. Für die Rezeption reicht ein handelsübliches Tablet.' },
      { q: 'Kann ich meine Stellplätze aus Excel übernehmen?', a: 'Ja. Bereiche und Stellplätze lassen sich per CSV importieren. Vor dem Übernehmen zeigt eine Vorschau, welche Zeilen nicht passen.' },
      { q: 'Können Gäste online buchen?', a: 'Noch nicht. Wir kümmern uns zuerst um Planung und Rezeption. Online-Buchung ist für später geplant und wird dann klar ausgewiesen angeboten.' },
    ],
  },
} as const;
