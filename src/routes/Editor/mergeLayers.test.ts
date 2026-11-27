import { describe, expect, it } from 'vitest';
import type { PixelLayer } from '@/types';
import { mergeLayerDown } from './mergeLayers';

const layer = (id: string, pixels: PixelLayer['pixels']): PixelLayer => ({ id, name: id, pixels, opacity: 1, visible: true });

describe('mergeLayerDown', () => {
  it('fusionne dans le calque inférieur, le dessus recouvrant le dessous', () => {
    const layers = [
      layer('bottom', {}),
      layer('lower', { '0,0': '#000000', '1,0': '#111111' }),
      layer('upper', { '1,0': '#ff0000', '2,0': '#00ff00' }),
      layer('top', {}),
    ];
    const out = mergeLayerDown(layers, 'upper');
    expect(out?.map(l => l.id)).toEqual(['bottom', 'lower', 'top']);
    expect(out?.[1]?.pixels).toEqual({ '0,0': '#000000', '1,0': '#ff0000', '2,0': '#00ff00' });
    expect(layers[1]?.pixels).toEqual({ '0,0': '#000000', '1,0': '#111111' });
  });

  it('rend null pour le calque du fond ou un id inconnu', () => {
    const layers = [layer('a', {}), layer('b', {})];
    expect(mergeLayerDown(layers, 'a')).toBeNull();
    expect(mergeLayerDown(layers, 'zzz')).toBeNull();
  });
});
