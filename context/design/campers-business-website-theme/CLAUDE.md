# CLAUDE.md · campers-business Website

Marketingseite für campers-business (Belegungsplanung für Camping- und Stellplätze).
Dieses Paket ist die **Theme-Schicht**: Tokens, Rezepte, Texte und Specs. Die Seiten baust du daraus.

## Stack

- Next.js (App Router), React, TypeScript strict
- Tailwind CSS v4 (`@import 'tailwindcss'`, kein `tailwind.config.js`)
- tailwind-variants **3.3.x** mit tailwind-merge 3 (nicht auf v4 heben ohne Rückfrage)
- next-themes für Hell/Dunkel, next/font für Schriften, lucide-react für Icons
- Versionen und Einrichtung: `docs/dependencies.md`

## Schichten (von unten nach oben)

| Schicht | Ort | Regel |
|---|---|---|
| Tokens | `src/styles/globals.css` | Einzige Quelle für Farben, Schrift, Radien, Schatten. |
| Rezepte | `src/ui/recipes/*.ts` | Ein `tv()`-Rezept je Komponente, Slots und Varianten. Immer `tv` aus `src/ui/lib/tv.ts` importieren. |
| Komponenten | `src/ui/components/*.tsx` | Rufen das Rezept auf, setzen `data-slot` und Zustandsattribute. Keine eigenen Klassenlisten. |
| Abschnitte | `src/sections/*.tsx` | Setzen Komponenten zu Seitenabschnitten zusammen. Texte kommen als Props aus `src/content`. |
| Seiten | `src/app/**/page.tsx` | Nur Abschnitte in Reihenfolge plus Metadaten. Kein Markup-Styling. |
| Texte | `src/content/*.ts` | Alle sichtbaren Texte. Keine Texte fest in Komponenten. |

## Harte Regeln

1. **Keine Farbwerte im Markup.** Kein Hex, kein `rgb()`, keine Arbitrary Colors wie `bg-[#…]`. Nur Token-Klassen (`bg-card`, `text-content-body`, `fill-meadow` …). Ausnahme: `fill-white`/`stroke-white` an den Fahrzeugen und `border-white/10` im Footer.
2. **Kein doppelter Code.** Eine Klassenliste existiert genau einmal, im Rezept. Wiederholtes Markup wird Komponente.
3. **Neues Token?** Erst in `globals.css` (`:root` und `.dark`, Kontrast prüfen), dann in `@theme inline`, bei Text/Radius/Schatten auch in `src/ui/lib/tv.ts`.
4. **Slots:** Jeder Teil trägt `data-slot="komponente-teil"` (kebab-case, z. B. `note-card-quote`). Namen siehe `docs/components.md`.
5. **Varianten** sind Props der Komponente und werden zusätzlich als `data-variant`, `data-size`, `data-tone`, `data-tilt`, `data-featured` ausgegeben (für Tests und Debugging).
6. **Zustände** laufen über echte Attribute: `aria-invalid`, `aria-disabled`, `aria-current`, `aria-busy`, `data-state`, `open`, `:checked`. Die Optik hängt per Tailwind-Variante daran (`aria-invalid:`, `group-data-[state=loading]/button:`, `peer-checked:`, `group-open/acc:`). Keine Zustandsklassen per JS zusammenbauen.
7. **Optionale Slots** werden weggelassen, nicht leer gerendert. Abstände kommen aus `gap`.
8. **Server Components zuerst.** `'use client'` nur für Formulare und den Theme-Umschalter.

## Semantisches HTML und Barrierefreiheit (WCAG 2.2 AA)

- Jede Seite: Skip-Link → `<header>` → `<main id="inhalt">` → `<footer>`. `lang="de"` am `<html>`.
- Eine `<h1>` pro Seite, Überschriften ohne Sprünge. Abschnitte als `<section aria-labelledby>`.
- Links für Navigation (`<a>`/`next/link`), `<button>` für Aktionen. Nie `disabled` an Links, sondern `aria-disabled="true"`.
- Formulare: sichtbares `<label>` je Feld, Pflicht als Text „(Pflicht)“, Hinweis und Fehler per `aria-describedby`, Fehler am Feld mit Ursache und Ausweg. Radio-Gruppen in `<fieldset>` mit `<legend>`.
- Kontrast: Text ≥ 4,5:1, Bedienelemente und Ränder ≥ 3:1, in Hell **und** Dunkel. Die Tokens erfüllen das, eigene Kombinationen prüfen.
- Status nie nur über Farbe. Dekorative SVGs `aria-hidden="true"`, inhaltliche Grafiken mit Textalternative.
- Klickflächen mindestens 44 px (`h-11`, Token `target`). Sichtbarer Fokus kommt aus `globals.css`, nicht entfernen.
- `prefers-reduced-motion` ist in `globals.css` berücksichtigt.

## Sprache und Texte

- Deutsch, Anrede „Sie“, kurze Sätze, freundlich und konkret.
- **Keine langen Gedankenstriche** (– oder —) in sichtbaren Texten. Stattdessen Punkt, Komma oder Doppelpunkt.
- Buttons sagen, was passiert („Auf die Warteliste“, „Nachricht senden“), nie „OK“ oder „Absenden“.
- Handschrift (`font-hand`) höchstens ein Satz und nie für Pflichtinformation.
- Platzhalter in `[ECKIGEN KLAMMERN]` nicht erfinden, sondern stehen lassen und melden.

## Arbeitsweise

- Vor dem Bauen einer Seite `docs/pages.md` und die Screenshots in `docs/mockups/` ansehen.
- Nach Änderungen: `npm run lint`, `npm run typecheck`, `npm run build`. Barrierefreiheit mit axe (z. B. `@axe-core/playwright`) in Hell und Dunkel prüfen.
- Im Zweifel nachfragen statt raten, vor allem bei Texten, Rechtlichem und Datenschutz.
