# Abhängigkeiten und Einrichtung

| Paket | Version | Zweck |
|---|---|---|
| `next`, `react`, `react-dom` | aktuelle stabile | Framework |
| `tailwindcss`, `@tailwindcss/postcss` | 4.x | Styles |
| `tailwind-variants` | **3.3.x** | Rezepte mit Slots und Varianten |
| `tailwind-merge` | 3.x | Klassenkonflikte auflösen (Peer von tailwind-variants) |
| `next-themes` | 0.4.x | Hell/Dunkel über `class="dark"` |
| `lucide-react` | aktuell | Icons (Namen stehen in `src/content/home.ts`) |

tailwind-variants 4 bringt eine eigene Merge-Logik und eine andere Konfiguration mit. Das Paket ist auf 3.3 getestet.
Ein Wechsel ist möglich, dann muss `src/ui/lib/tv.ts` angepasst und der Merge-Test wiederholt werden.

## Merge-Test

`tv.ts` ist so konfiguriert, dass eigene Token-Namen nicht kollidieren. Erwartung:

```ts
tv({ base: 'text-body text-content-body rounded-blob' })() // → alle drei Klassen bleiben erhalten
button({ size: 'lg' }).base()                              // → enthält h-13, px-7, text-body (h-12/px-6/text-label entfernt)
```

## Schriften (next/font)

**src/app/fonts.ts**
```ts
import { Bricolage_Grotesque, Caveat, Figtree } from 'next/font/google';

export const figtree = Figtree({ subsets: ['latin'], variable: '--font-figtree', display: 'swap' });
export const bricolage = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage', display: 'swap', weight: ['500', '700', '800'] });
export const caveat = Caveat({ subsets: ['latin'], variable: '--font-caveat', display: 'swap', weight: ['500', '700'] });
```

Die drei Variablen am `<html>` setzen. `globals.css` greift sie in `--font-sans`, `--font-heading`, `--font-hand` auf.

## Hell und Dunkel (next-themes)

**src/app/layout.tsx (Ausschnitt)**
```tsx
<html lang="de" suppressHydrationWarning className={`${figtree.variable} ${bricolage.variable} ${caveat.variable}`}>
  <body>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
    </ThemeProvider>
  </body>
</html>
```

Ein Umschalter (Hell, Dunkel, System) gehört in die Kopfzeile, als `<button>` mit `aria-label` und sichtbarem Zustand.

## Bilder

Plan-Ausschnitt als `<picture>` mit heller und dunkler Version (`media="(prefers-color-scheme: dark)"` reicht nicht, wenn der
Nutzer manuell umschaltet). Daher: zwei `next/image` mit `dark:hidden` bzw. `hidden dark:block`, beide mit demselben `alt`.
