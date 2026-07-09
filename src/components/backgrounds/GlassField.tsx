import { useMemo } from 'react';
import { useConfig } from '@/hooks/useContent';
import { useWorldStore } from '@/store/useWorldStore';
import { Picture } from '@/components/common/Picture';

interface GlassItem { name: string; scene: number; x: number; y: number; size: number; depth: number; }

// Deterministic pseudo-random placement so layout is stable across renders.
function place(seed: number) {
  const r = (n: number) => (Math.sin(seed * 999 + n * 57.3) + 1) / 2;
  return { x: 12 + r(1) * 70, y: 18 + r(2) * 55, size: 200 + r(3) * 220, depth: 0.3 + r(4) * 0.9 };
}

export function GlassField() {
  const { scenes } = useConfig();
  const progress = useWorldStore((s) => s.progress);
  const pointer = useWorldStore((s) => s.pointer);
  const reduced = useWorldStore((s) => s.reducedMotion);

  const items = useMemo<GlassItem[]>(() => {
    const list: GlassItem[] = [];
    scenes.forEach((s, i) =>
      (s.glass ?? []).forEach((name, k) => {
        const p = place(i * 10 + k);
        list.push({ name, scene: i, ...p });
      }),
    );
    return list;
  }, [scenes]);

  if (reduced) return null;

  return (
    <div className="glass-field" aria-hidden>
      {items.map((it, idx) => {
        const center = (it.scene + 0.5) / scenes.length;
        const dist = Math.abs(progress - center);
        const opacity = Math.max(0, 0.9 - dist * 3.4);
        const par = (progress - center) * 260 * it.depth; // scroll parallax (px)
        const mx = pointer.x * 26 * it.depth;
        const my = pointer.y * 20 * it.depth;
        return (
          <div
            key={`${it.name}-${idx}`}
            className="glass-obj"
            style={{
              left: `${it.x}%`,
              top: `${it.y}%`,
              width: it.size,
              height: it.size,
              opacity,
              transform: `translate3d(${mx}px, ${par + my}px, 0)`,
              animationDelay: `${idx * -3.1}s`,
            }}
          >
            <Picture kind="glass" name={it.name} className="glass-img" />
          </div>
        );
      })}
    </div>
  );
}
