import { act, renderHook } from '@testing-library/react';
import { useRef, useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import type { DrawingData, DrawingRow, PixelLayer } from '@/types';
import { useLayers } from './useLayers';

const layer = (id: string): PixelLayer => ({ id, name: id, pixels: {}, opacity: 1, visible: true });

function setup(activeLayerId: string) {
  const data = { width: 8, height: 8, layers: [layer('a'), layer('b'), layer('c')] } as DrawingData;
  return renderHook(() => {
    const [drawing, setDrawing] = useState<DrawingRow | null>({ data } as DrawingRow);
    const [active, setActiveLayerId] = useState(activeLayerId);
    const latestDataRef = useRef<DrawingData | null>(data);
    const api = useLayers({
      setDrawing,
      activeLayerId: active,
      setActiveLayerId,
      scheduleSave: vi.fn(),
      pushHistory: vi.fn(),
      latestDataRef,
    });
    return { api, drawing, active };
  });
}

describe('handleLayerAdd', () => {
  it('insère le nouveau calque juste au-dessus du calque actif et le sélectionne', () => {
    const { result } = setup('a');
    act(() => result.current.api.handleLayerAdd());
    const ids = result.current.drawing?.data.layers.map(l => l.id);
    expect(ids).toHaveLength(4);
    expect(ids?.[0]).toBe('a');
    expect(ids?.[1]).toBe(result.current.active);
    expect(ids?.slice(2)).toEqual(['b', 'c']);
  });

  it('ajoute tout en haut si le calque actif est introuvable', () => {
    const { result } = setup('inconnu');
    act(() => result.current.api.handleLayerAdd());
    const ids = result.current.drawing?.data.layers.map(l => l.id);
    expect(ids?.slice(0, 3)).toEqual(['a', 'b', 'c']);
    expect(ids?.[3]).toBe(result.current.active);
  });
});
