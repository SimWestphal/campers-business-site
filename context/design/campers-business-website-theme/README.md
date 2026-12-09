# campers-business-website-theme

Übergabepaket für Claude Code: die Theme-Schicht der Marketingseite von campers-business.
Die Gestaltung stammt aus dem Canvas-Mockup und dem Website-Styleguide. Gebaut wird in Next.js mit Tailwind v4 und tailwind-variants.

## Inhalt

```
CLAUDE.md                     Regeln für Claude Code (zuerst lesen)
src/styles/globals.css        Tokens Hell/Dunkel, Schriften, Textstile, Utilities, Base
src/ui/lib/tv.ts              tailwind-variants mit Merge-Konfiguration für die eigenen Tokens
src/ui/recipes/*.ts           Ein Rezept je Komponente (Slots + Varianten)
src/ui/illustrations/         Fahrzeuge, Bäume, Schild, Logo, Divider-Pfade
src/content/*.ts              Alle Texte aus dem Mockup
docs/components.md            Je Komponente: Element, Props, Slots, Varianten, Zustände, A11y
docs/pages.md                 Routen, Abschnittsreihenfolge, Formulare, Metadaten
docs/dependencies.md          Pakete, Versionen, Einrichtung (Fonts, Theme)
docs/mockups/                  Hier die Screenshots aus dem Canvas ablegen
```

## So übergibst du es an Claude Code

1. Neues Next.js-Projekt anlegen oder bestehendes öffnen.
2. Den Inhalt dieses Ordners ins Projekt kopieren (`CLAUDE.md` ins Wurzelverzeichnis).
3. Screenshots aus dem Canvas exportieren und nach `docs/mockups/` legen (siehe dort).
4. Erster Prompt an Claude Code:

> Lies CLAUDE.md, docs/dependencies.md, docs/components.md und docs/pages.md und sieh dir die Bilder in docs/mockups an.
> Richte zuerst die Abhängigkeiten, Schriften und den Theme-Umschalter ein. Baue dann die Komponenten aus src/ui/recipes als
> React-Komponenten in src/ui/components, danach die Abschnitte und zuletzt die Seiten /, /warteliste und /kontakt.
> Zeig mir nach jedem Schritt kurz, was entstanden ist, bevor du weitermachst.
