# Seiten

Jede Seite: `SiteHeader` → `<main id="inhalt">` → `VehicleRow` → `SiteFooter`. Texte aus `src/content`.
Kopfbereiche liegen auf `bg-hero` (Himmel) mit der Sonne als dekorativem Kreis (`bg-sun`, `aria-hidden`) und enden mit `<Divider variant="hills" />`.

## Routen

| Route | Inhalt | Content |
|---|---|---|
| `/` | Startseite | `home.ts` |
| `/warteliste` | Formular Warteliste | `waitlist.ts` |
| `/warteliste/danke` | Bestätigung „Fast geschafft.“ (oder Zustand derselben Seite) | `waitlist.success` |
| `/kontakt` | Kontaktformular | `contact.ts` |
| `/kontakt/danke` | Bestätigung „Danke, {name}.“ | `contact.success` |
| `/impressum`, `/datenschutz` | Rechtstexte | **fehlen noch**, Platzhalterseite mit Hinweis anlegen |

Metadaten je Seite aus `meta` (Next.js `generateMetadata` oder `export const metadata`).

## Startseite `/`

| # | Abschnitt | Fläche | Bausteine |
|---|---|---|---|
| 1 | Hero | hero | Handnote, H1 mit drei Zeilen (je Satz ein `<span class="block">`), Lead, Button primary lg + secondary lg, Hinweis, Plan-Ausschnitt rechts (Bild, leicht gedreht `rotate-[1.5deg]`, `rounded-xl shadow-float`) mit Handnote „Orange heißt: heute kümmern“ und Bildunterschrift. Ende: Divider hills → background |
| 2 | Was wir anders machen `#anders` | background | SectionHeading + Raster aus 6 NoteCards (`tilt` abwechselnd), Raster `grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-x-7 gap-y-10` |
| 3 | Funktionen `#funktionen` | card | Divider wave-top davor, wave-bottom danach. SectionHeading + 8 FeatureCards, die letzten zwei mit `soon` |
| 4 | Preise `#preise` | background | Zwei Spalten: links H2 + Liste „included“ (Häkchen-Icons, `<ul>`), rechts Reihe aus 4 PriceSigns, darunter Hinweis (`text-small`) und Handnote |
| 5 | Pilot `#pilot` | night | Nachtszene: Sterne, Zelt und Lagerfeuer als dekoratives SVG (`aria-hidden`), H2, Text, Button `sun` |
| 6 | FAQ `#faq` | background | SectionHeading + Accordion, schmal (`width="narrow"`) |

Der Plan-Ausschnitt ist ein **Bild** (hell und dunkel, siehe `home.hero.planPreview`), kein nachgebautes Raster.

## Warteliste `/warteliste`

1. **Kopf** (hero, zweispaltig): links Handnote, H1, Lead, drei Vorteile als `<ul>` mit Icons. Rechts die Formular-Card (`size="lg"`, Titel „Ihre Angaben“).
2. **Formularfelder** in dieser Reihenfolge: E-Mail (Pflicht, `type="email"`, `autocomplete="email"`), Name (`autocomplete="name"`) und Betrieb (`autocomplete="organization"`) nebeneinander, ChoiceGroup „Was betreiben Sie?“, Selects Stellplätze und Werkzeug nebeneinander, Textarea Wunsch mit Hinweis (ohne Platzhalter), Checkbox Pilot (`variant="highlight"`), Checkbox Einwilligung (Pflicht), Submit-Button primary lg über volle Breite.
3. **Divider** hills → background.
4. **So geht es weiter:** drei Cards mit `eyebrow` 1, 2, 3 als geordnete Liste (`<ol>`).

Erfolg: Card mit Alert success „Fast geschafft.“, Text mit E-Mail, Handnote, Button secondary „Zurück zur Startseite“. Fokus nach dem Absenden auf die Erfolgsüberschrift setzen.

## Kontakt `/kontakt`

1. **Kopf** (hero, zweispaltig): links Handnote, H1, Lead, Card „Lieber direkt per E-Mail?“ mit `mailto:`-Link. Rechts Formular-Card „Ihre Nachricht“.
2. **Felder:** Name (Pflicht) und E-Mail (Pflicht) nebeneinander, Betrieb, Select „Worum geht es?“, Textarea Nachricht (Pflicht), Checkbox Einwilligung (Pflicht), Button „Nachricht senden“.
3. Divider hills → background.

## Formulare (beide)

- `<form method="post" noValidate>` mit Server Action oder API-Route. **Ziel noch offen** (E-Mail-Dienst bzw. Newsletter-Tool mit Double-Opt-in), als Schnittstelle vorbereiten und nachfragen.
- Validierung auf dem Server, zusätzlich beim Verlassen des Felds und beim Absenden im Client. Fehler: `aria-invalid="true"` + Fehlertext am Feld, Fokus auf das erste fehlerhafte Feld.
- Beim Senden: Button `loading`. Serverfehler als Alert danger über dem Button.
- Spam-Schutz ohne Captcha bevorzugen (Honeypot-Feld, visuell und für Screenreader versteckt, plus Zeitprüfung).
- Warteliste: Eintrag erst nach Bestätigung des Links (Double-Opt-in). Einwilligungstext mit Zeitstempel speichern.

## Dunkelmodus

Alle Seiten funktionieren in Hell und Dunkel nur über Tokens. Startwert ist die Systemeinstellung, der Umschalter überschreibt sie.
Mockups dazu: `docs/mockups/*-dunkel.png`.
