import { describe, it, expect } from 'vitest';
import { srcset, assetUrl, WIDTHS, backdropStops, backdropOpacity, activeSceneIndex } from './worldMap';
import type { SceneConfig } from '@/types/content';

const scene = (id: string, backdrop: string): SceneConfig => ({
  id, order: 0, mission: '00', type: 'X', title: id, source: 's', width: 1, background: 'x', backdrop,
});

describe('asset urls', () => {
  it('builds a single url', () => {
    expect(assetUrl('glass', 'lens', 1024)).toBe('/assets/glass/lens-1024.webp');
  });
  it('builds a srcset from widths', () => {
    expect(srcset('glass', 'lens', WIDTHS.glass)).toBe(
      '/assets/glass/lens-512.webp 512w, /assets/glass/lens-1024.webp 1024w',
    );
  });
});

describe('activeSceneIndex', () => {
  it('maps progress to index and clamps', () => {
    expect(activeSceneIndex(0, 4)).toBe(0);
    expect(activeSceneIndex(0.49, 4)).toBe(1);
    expect(activeSceneIndex(1, 4)).toBe(3);
  });
});

describe('backdrop crossfade', () => {
  const scenes = [scene('a', 'night'), scene('b', 'sunrise'), scene('c', 'sunrise'), scene('d', 'sunset')];
  const stops = backdropStops(scenes);

  it('places one stop per scene at its center', () => {
    expect(stops.map((s) => s.at)).toEqual([0.125, 0.375, 0.625, 0.875]);
  });
  it('is fully night at the very top', () => {
    expect(backdropOpacity('night', 0, stops)).toBeCloseTo(1, 2);
    expect(backdropOpacity('sunrise', 0, stops)).toBeCloseTo(0, 2);
  });
  it('crossfades night→sunrise between their centers', () => {
    const mid = (0.125 + 0.375) / 2;
    expect(backdropOpacity('night', mid, stops)).toBeCloseTo(0.5, 1);
    expect(backdropOpacity('sunrise', mid, stops)).toBeCloseTo(0.5, 1);
  });
  it('holds sunrise across the two adjacent sunrise scenes', () => {
    expect(backdropOpacity('sunrise', 0.5, stops)).toBeCloseTo(1, 2);
  });
});
