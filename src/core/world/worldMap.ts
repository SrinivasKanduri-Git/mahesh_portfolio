import type { SceneConfig } from '@/types/content';

export type AssetKind = 'backgrounds' | 'glass' | 'overlays';

export const WIDTHS: Record<AssetKind, number[]> = {
  backgrounds: [1280, 1920, 2560],
  glass: [512, 1024],
  overlays: [1024, 1536],
};

export function assetUrl(kind: AssetKind, name: string, width: number): string {
  return `/assets/${kind}/${name}-${width}.webp`;
}

export function srcset(kind: AssetKind, name: string, widths: number[]): string {
  return widths.map((w) => `${assetUrl(kind, name, w)} ${w}w`).join(', ');
}

export function activeSceneIndex(progress: number, count: number): number {
  return Math.max(0, Math.min(count - 1, Math.floor(progress * count)));
}

export interface BackdropStop {
  name: string;
  at: number;
}

export function backdropStops(scenes: SceneConfig[]): BackdropStop[] {
  const n = scenes.length;
  return scenes.map((s, i) => ({ name: s.backdrop ?? 'desert_night', at: (i + 0.5) / n }));
}

/**
 * Opacity 0..1 for one backdrop layer at global `progress`. Each stop owns a
 * center; between two stops of DIFFERENT names we crossfade linearly, so exactly
 * two layers are partly visible during a transition and their opacities sum to 1.
 * Runs of the SAME name hold at full opacity across their whole span.
 */
export function backdropOpacity(name: string, progress: number, stops: BackdropStop[]): number {
  if (stops.length === 0) return 0;
  const p = Math.max(0, Math.min(1, progress));
  // Before first / after last stop: nearest stop owns the screen.
  if (p <= stops[0].at) return stops[0].name === name ? 1 : 0;
  if (p >= stops[stops.length - 1].at) return stops[stops.length - 1].name === name ? 1 : 0;

  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    if (p >= a.at && p <= b.at) {
      if (a.name === b.name) return a.name === name ? 1 : 0; // hold
      const t = (p - a.at) / (b.at - a.at);
      if (name === a.name) return 1 - t;
      if (name === b.name) return t;
      return 0;
    }
  }
  return 0;
}
