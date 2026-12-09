/** Warteliste. Double-Opt-in: Eintrag erst nach Klick auf den Bestätigungslink. */
export const waitlist = {
  meta: {
    title: 'Warteliste: campers-business',
    description: 'Tragen Sie sich ein und erfahren Sie zuerst, wann campers-business startet. Pilotbetriebe nutzen es kostenlos.',
  },
  intro: {
    handnote: 'Schön, dass Sie da sind',
    title: 'Ab auf die Warteliste.',
    lead: 'Wir melden uns, sobald campers-business im Pilotbetrieb läuft. Kein Newsletter-Dauerfeuer, nur die Nachrichten, die Sie betreffen.',
    benefits: [
      { title: 'Pilotphase kostenlos', text: 'Pilotbetriebe nutzen campers-business bis zum Start ohne Kosten.' },
      { title: 'Gründerpreis, 24 Monate garantiert', text: 'Die ersten 20 Betriebe behalten ihren Preis zwei Jahre lang.' },
      { title: 'Mitreden', text: 'Was Ihrem Betrieb fehlt, landet bei uns ganz oben auf dem Zettel.' },
    ],
  },
  form: {
    title: 'Ihre Angaben',
    required: '(Pflicht)',
    fields: {
      email: { label: 'E-Mail-Adresse', required: true, error: 'Bitte eine gültige E-Mail-Adresse eingeben, zum Beispiel name@betrieb.de.' },
      name: { label: 'Ihr Name' },
      business: { label: 'Name des Betriebs' },
      type: {
        legend: 'Was betreiben Sie?',
        options: [
          { value: 'camping', label: 'Campingplatz' },
          { value: 'stellplatz', label: 'Wohnmobilstellplatz' },
          { value: 'beides', label: 'Beides' },
        ],
      },
      size: {
        label: 'Wie viele Stellplätze?',
        placeholder: 'Bitte wählen',
        options: [
          { value: '10', label: 'bis 10' },
          { value: '30', label: '11 bis 30' },
          { value: '80', label: '31 bis 80' },
          { value: '200', label: '81 bis 200' },
          { value: 'mehr', label: 'mehr als 200' },
        ],
      },
      tool: {
        label: 'Womit planen Sie heute?',
        placeholder: 'Bitte wählen',
        options: [
          { value: 'papier', label: 'Papier und Stift' },
          { value: 'excel', label: 'Excel oder Tabellen' },
          { value: 'software', label: 'Mit einer anderen Software' },
        ],
      },
      wish: {
        label: 'Was wünschen Sie sich von campers-business?',
        hint: 'Eine Funktion, die Ihnen fehlt, oder ein Ärgernis, das endlich weg soll.',
      },
      pilot: {
        label: 'Ich möchte Pilotbetrieb werden.',
        text: 'Wir melden uns persönlich bei Ihnen und sprechen über Ihren Platz.',
      },
      consent: {
        required: true,
        text: 'Ich bin einverstanden, dass campers-business mir Nachrichten zum Start schickt. Abmelden geht jederzeit mit einem Klick. Mehr in der',
        linkLabel: 'Datenschutzerklärung',
        linkHref: '/datenschutz',
        error: 'Bitte bestätigen Sie, dass wir Ihnen schreiben dürfen.',
      },
    },
    submit: 'Auf die Warteliste',
    submitting: 'Wird gesendet',
  },
  success: {
    title: 'Fast geschafft.',
    /** {email} wird ersetzt. */
    text: 'Wir haben eine E-Mail an {email} geschickt. Bitte bestätigen Sie dort Ihre Adresse. Erst dann stehen Sie auf der Warteliste.',
    handnote: 'Wir freuen uns auf Sie.',
    back: { label: 'Zurück zur Startseite', href: '/' },
  },
  steps: {
    title: 'So geht es weiter',
    items: [
      { title: 'Eintragen', text: 'Das Formular oben dauert keine Minute.' },
      { title: 'E-Mail bestätigen', text: 'Ein Klick auf den Link in unserer E-Mail, dann sind Sie dabei.' },
      { title: 'Wir melden uns', text: 'Zum Start der Pilotphase und, wenn Sie möchten, vorher persönlich.' },
    ],
  },
} as const;
