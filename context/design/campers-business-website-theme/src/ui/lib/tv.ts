import { createTV } from 'tailwind-variants';

/**
 * Projektweites `tv` mit bekannten Token-Namen.
 *
 * Ohne diese Konfiguration hält tailwind-merge eigene Namen wie `text-body`
 * (Schriftgröße) und `text-content-primary` (Farbe) für dieselbe Gruppe und
 * wirft eine der beiden Klassen weg. Neue Text-, Radius- oder Schatten-Tokens
 * in globals.css müssen hier ergänzt werden.
 */
export const tv = createTV({
  twMergeConfig: {
    extend: {
      theme: {
        text: ['display', 'h1', 'h2', 'h3', 'title', 'step', 'lead', 'body', 'label', 'small', 'hand', 'hand-sm', 'price'],
        radius: ['sm', 'md', 'lg', 'xl', 'full'],
        shadow: ['card', 'float'],
      },
      classGroups: {
        rounded: [{ rounded: ['blob', 'blob-2', 'blob-3', 'organic', 'note'] }],
      },
    },
  },
});

export type { VariantProps } from 'tailwind-variants';
