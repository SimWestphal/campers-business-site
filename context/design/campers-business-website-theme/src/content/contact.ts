/** Kontaktseite. */
export const contact = {
  meta: {
    title: 'Kontakt: campers-business',
    description: 'Fragen, Ideen oder Kritik zu campers-business? Schreiben Sie uns. Wir antworten in der Regel innerhalb eines Werktags.',
  },
  intro: {
    handnote: 'Fragen, Ideen, Kritik: alles willkommen',
    title: 'Schreiben Sie uns.',
    lead: 'Sie haben eine Frage zu campers-business, möchten Pilotbetrieb werden oder einfach erzählen, was auf Ihrem Platz schiefläuft? Wir lesen jede Nachricht selbst und antworten in der Regel innerhalb eines Werktags.',
    direct: { label: 'Lieber direkt per E-Mail?', email: '[E-MAIL-ADRESSE]' },
  },
  form: {
    title: 'Ihre Nachricht',
    required: '(Pflicht)',
    fields: {
      name: { label: 'Ihr Name', required: true, error: 'Bitte geben Sie Ihren Namen ein.' },
      email: { label: 'E-Mail-Adresse', required: true, error: 'Bitte eine gültige E-Mail-Adresse eingeben, zum Beispiel name@betrieb.de.' },
      business: { label: 'Name des Betriebs' },
      topic: {
        label: 'Worum geht es?',
        options: [
          { value: 'frage', label: 'Frage zu campers-business' },
          { value: 'pilot', label: 'Pilotbetrieb werden' },
          { value: 'idee', label: 'Idee oder Kritik' },
          { value: 'presse', label: 'Presse' },
          { value: 'anderes', label: 'Etwas anderes' },
        ],
      },
      message: { label: 'Nachricht', required: true, error: 'Bitte schreiben Sie uns kurz, worum es geht.' },
      consent: {
        required: true,
        text: 'Ich bin einverstanden, dass meine Angaben zur Beantwortung meiner Nachricht gespeichert werden. Mehr in der',
        linkLabel: 'Datenschutzerklärung',
        linkHref: '/datenschutz',
        error: 'Bitte bestätigen Sie, dass wir Ihre Angaben speichern dürfen.',
      },
    },
    submit: 'Nachricht senden',
    submitting: 'Wird gesendet',
  },
  success: {
    /** {name} und {email} werden ersetzt. */
    title: 'Danke, {name}.',
    text: 'Ihre Nachricht ist bei uns angekommen. Wir antworten an {email}, in der Regel innerhalb eines Werktags.',
    back: { label: 'Zurück zur Startseite', href: '/' },
  },
} as const;
