import type { PixelLayer } from '@/types';

/**
 * Fusionne le calque `layerId` dans celui juste en dessous (index − 1, `layers[0]` étant le fond).
 * Les pixels du dessus recouvrent ceux du dessous ; le calque du dessous garde son id, son nom
 * et sa visibilité. Rend `null` si le calque est introuvable ou déjà tout en bas.
 * shortcut: l'opacité du calque du dessus est ignorée (toujours 1 dans l'éditeur) ; à mélanger
 * si une opacité par calque devient réglable.
 */
export function mergeLayerDown(layers: PixelLayer[], layerId: string): PixelLayer[] | null {
  const idx = layers.findIndex(l => l.id === layerId);
  const upper = layers[idx];
  const lower = layers[idx - 1];
  if (!upper || !lower) return null;
  const merged: PixelLayer = { ...lower, pixels: { ...lower.pixels, ...upper.pixels } };
  return [...layers.slice(0, idx - 1), merged, ...layers.slice(idx + 1)];
}
