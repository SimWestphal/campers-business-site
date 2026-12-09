# Komponenten

Je Komponente: HTML-Element, Props, Slots (`data-slot`), Varianten, Zustände, Barrierefreiheit.
Die Klassen stehen ausschließlich im Rezept (`src/ui/recipes`). Komponenten heißen in PascalCase, Dateien in kebab-case.

**Muster für jede Komponente: src/ui/components/note-card.tsx**
```tsx
import { Check } from 'lucide-react';
import { noteCard, type NoteCardVariants } from '@/ui/recipes';

type NoteCardProps = NoteCardVariants & {
  quote: string;
  title?: string;
  children: React.ReactNode;
};

export function NoteCard({ quote, title, tilt = 'left', children }: NoteCardProps) {
  const s = noteCard({ tilt });
  return (
    <article data-slot="note-card" data-tilt={tilt} className={s.base()}>
      <p data-slot="note-card-quote" className={s.quote()}>„{quote}“</p>
      <div data-slot="note-card-body" className={s.body()}>
        <span data-slot="note-card-icon" aria-hidden="true" className={s.icon()}>
          <Check size={16} strokeWidth={3} />
        </span>
        <div data-slot="note-card-content" className={s.content()}>
          {title && <h3 data-slot="note-card-title" className={s.title()}>{title}</h3>}
          <p data-slot="note-card-text" className={s.text()}>{children}</p>
        </div>
      </div>
    </article>
  );
}
```

Jede Komponente nimmt zusätzlich `className` an und reicht es an den Basis-Slot weiter (`s.base({ className })`), nur für Layout von außen (Abstand, Raster), nie für Farbe.

---

## Button · `button.ts`

| | |
|---|---|
| Element | `<a>` (bzw. `next/link`) bei `href`, sonst `<button type="button">`; Formular: `type="submit"` |
| Props | `variant` primary · secondary · sun, `size` md · lg, `href?`, `loading?`, `disabled?` |
| Slots | `button`, `button-spinner` (nur bei loading), `button-label` |
| Zustände | `loading` → `data-state="loading"` + `aria-busy="true"`; `disabled` → `aria-disabled="true"` (bleibt fokussierbar, Klick abfangen) |
| Regeln | Höchstens ein gefüllter Button je Bereich. `sun` nur auf `bg-night`. |

## Card · `card.ts`

| | |
|---|---|
| Element | `<section>` oder `<article>` (`as`-Prop) |
| Props | `size` md · lg, `elevated`, `eyebrow?`, `title?`, `titleAs?` h2 · h3, `description?`, `footer?` |
| Slots | `card`, `card-header`, `card-eyebrow`, `card-title`, `card-description`, `card-content`, `card-footer` |
| Regeln | **Mit und ohne Titel:** Ohne `title`, `eyebrow`, `description` fällt `card-header` ganz weg. `size="lg"` für Formular- und Bestätigungskarten. |

## NoteCard · `note-card.ts`

| | |
|---|---|
| Element | `<article>` |
| Props | `quote`, `title?`, `children` (Antwort), `tilt` left · right |
| Slots | `note-card`, `-quote`, `-body`, `-icon`, `-content`, `-title`, `-text` |
| Regeln | Im Raster `tilt` abwechseln. Mit Titel wird der Text normal statt halbfett (automatisch über `has-[]`). Keine erfundenen Zitate mit Namen. |

## FeatureCard · `feature-card.ts`

| | |
|---|---|
| Element | `<article>` |
| Props | `icon` (Lucide-Komponente), `title`, `children`, `tone` primary · meadow · sun, `soon?` |
| Slots | `feature-card`, `-header`, `-icon`, `-soon`, `-title`, `-description` |
| Zustände | `soon` → `data-state="soon"`, rendert die Notiz „kommt später“. Verfügbare Funktionen bekommen kein Etikett. |
| Raster | `featureGrid`, `tone` der Reihe nach abwechseln (Index % 3). |

## PriceSign · `price-sign.ts`

| | |
|---|---|
| Element | `<li>` in `<ul>` (Reihe `priceSignRow`) |
| Props | `name`, `price`, `size`, `featured?` |
| Slots | `price-sign`, `-board`, `-name`, `-price`, `-size`, `-post` (aria-hidden) |
| Regeln | Höchstens ein `featured`. Unter der Reihe immer der Hinweis „pro Monat, zuzüglich Umsatzsteuer“. |

## Field · `field.ts`

| | |
|---|---|
| Element | `<div>` mit `<label>`, Control, optional `<p>` Hinweis und `<p>` Fehler |
| Props | `id`, `label`, `required?`, `hint?`, `error?`, `control` input · select · textarea, plus native Attribute |
| Slots | `field`, `-label`, `-required`, `-hint`, `-control`, `-error` |
| Zustände | Fehler: `aria-invalid="true"` am Control, Fehlertext erscheint automatisch. Deaktiviert: `disabled`. |
| A11y | `aria-describedby` = Hinweis-ID + Fehler-ID. `required` nativ setzen, „(Pflicht)“ sichtbar. Passende `autocomplete`-Werte. Kein Platzhalter als Label. |
| Raster | `fieldRow` für Felder nebeneinander. |

## ChoiceGroup und Checkbox · `choice.ts`

| | |
|---|---|
| ChoiceGroup | `<fieldset>` + `<legend>`, Pills sind `<label>` mit verstecktem Radio (`peer sr-only`). Slots `choice-group`, `-legend`, `choice-pill`. |
| Checkbox | `<label>` mit `<input type="checkbox">`, `variant` default · highlight. Slots `checkbox`, `checkbox-error`. |
| Zustände | gewählt `:checked` → `peer-checked:`; Fokus `peer-focus-visible:`; Fehler `aria-invalid="true"` |

## Alert · `alert.ts`

| | |
|---|---|
| Element | `<div role="alert">` bei danger, sonst `role="status"` |
| Props | `variant` danger · success · info, `title?`, `children` |
| Slots | `alert`, `-icon`, `-content`, `-title`, `-description` |
| Regeln | Formularfehler stehen am Feld. Alert nur für Zusammenfassung oder Fehler, die an keinem Feld hängen (z. B. Server nicht erreichbar). |

## Badge und Handnote · `badge.ts`

| | |
|---|---|
| Badge | `<span>`, `variant` info · success · note, optional `dot`. Slots `badge`, `badge-dot`. |
| Handnote | `<p>` (oder `<span>` inline), `tone` meadow · primary · sun · inverse, `tilt` none · left · right, `size` md · sm. Slot `handnote`. Rein ergänzend, nie einzige Information. |

## Accordion · `accordion.ts`

| | |
|---|---|
| Element | `<div>` mit `<details>`/`<summary>` je Eintrag, ohne JavaScript |
| Slots | `accordion`, `-item`, `-trigger`, `-icon` (aria-hidden), `-content` |
| Zustand | offen: Attribut `open` → `group-open/acc:` |

## Divider · `divider.ts` + `illustrations/dividers.ts`

| | |
|---|---|
| Element | `<svg aria-hidden="true" preserveAspectRatio="none">` |
| Props | `variant` hills · wave-top · wave-bottom · meadow-top, `next` background · card · night (nur hills) |
| Einsatz | hills am Ende jedes `bg-hero`-Kopfbereichs, wave-top/-bottom um den Funktionsabschnitt auf `bg-card`, meadow-top vor der Fahrzeugreihe |

## SiteHeader · `site-header.ts`

| | |
|---|---|
| Element | Skip-Link `<a href="#inhalt">`, `<header>`, `<nav aria-label="Hauptnavigation">` |
| Props | `current` (Pfad) → `aria-current="page"` am passenden Link |
| Slots | `skip-link`, `site-header`, `site-header-logo`, `site-nav`, `site-nav-link` |
| Inhalt | Logo (Zelt in `rounded-blob`), Navigation aus `site.nav`, Theme-Umschalter, Button „Auf die Warteliste“ |
| Mobil | Navigation bricht unter das Logo um (`flex-wrap`). Kein Burger-Menü nötig bei drei Links. |

## VehicleRow und SiteFooter · `site-footer.ts` + `illustrations/*.svg`

| | |
|---|---|
| VehicleRow | `<section>` auf `bg-meadow`, Szene als `<div role="img" aria-label>`, darin Baum, Schild, Fahrzeug im Wechsel. SVGs aus `illustrations/` als TSX übernehmen. Fahrzeuge `flex-[0_1_240px]` (Breite je viewBox), Füller `flex-[0_1_60px]` bzw. `48px`. |
| SiteFooter | `<footer>`, Marke + drei Linkgruppen als `<nav aria-label>`, Copyright. Links „Funktionen“/„Preise“ auf `/#funktionen` und `/#preise`. |

## Section und SectionHeading · `section.ts`

| | |
|---|---|
| Section | `<section id aria-labelledby>`, `surface` background · card · hero · night, `width` content · narrow |
| SectionHeading | Optional Handnote, `<h2 id>`, optional Intro. `align` start · center, `inverse` auf night. |
