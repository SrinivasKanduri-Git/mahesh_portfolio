import { useMemo, type CSSProperties } from 'react';
import { useConfig } from '@/hooks/useContent';
import { useWorldStore } from '@/store/useWorldStore';
import { backdropStops, backdropOpacity } from '@/core/world/worldMap';
import { Picture } from '@/components/common/Picture';

/**
 * One fixed, full-viewport background shared by the whole world. Backdrops
 * crossfade as global scroll progress moves through the day cycle; a lighting
 * gradient and atmospheric overlays tie the scenes into a single space.
 */
export function CinematicBackground() {
  const { scenes } = useConfig();
  const progress = useWorldStore((s) => s.progress);
  const pointer = useWorldStore((s) => s.pointer);
  const reduced = useWorldStore((s) => s.reducedMotion);

  const stops = useMemo(() => backdropStops(scenes), [scenes]);
  const backdrops = useMemo(
    () => Array.from(new Set(scenes.map((s) => s.backdrop).filter(Boolean))) as string[],
    [scenes],
  );
  const overlays = useMemo(
    () => Array.from(new Set(scenes.map((s) => s.overlay).filter(Boolean))) as string[],
    [scenes],
  );

  // Parallax: backdrop drifts slightly with scroll + pointer. GPU transform only.
  const drift = reduced ? 0 : progress * 40; // px vertical
  const px = reduced ? 0 : pointer.x * 14;
  const py = reduced ? 0 : pointer.y * 10;

  return (
    <div className="cine-bg" aria-hidden>
      <div
        className="cine-backdrops"
        style={{ transform: `translate3d(${px}px, ${-drift + py}px, 0) scale(1.08)` }}
      >
        {backdrops.map((name) => (
          <div
            key={name}
            className="cine-layer"
            style={{ opacity: reduced ? (name === scenes[0].backdrop ? 1 : 0) : backdropOpacity(name, progress, stops) }}
          >
            <Picture kind="backgrounds" name={name} sizes="100vw" eager={name === scenes[1]?.backdrop} className="cine-img" />
          </div>
        ))}
      </div>

      {/* Lighting gradient driven by progress hue/brightness. */}
      <div className="cine-lighting" style={{ '--p': progress } as CSSProperties} />

      {/* Atmospheric overlays: opacity peaks near the scene that declares them. */}
      {!reduced &&
        overlays.map((name, i) => {
          const owner = scenes.findIndex((s) => s.overlay === name);
          const center = (owner + 0.5) / scenes.length;
          const dist = Math.abs(progress - center);
          const op = Math.max(0, 0.5 - dist * 2.2);
          return (
            <div key={name} className={`cine-overlay cine-overlay-${i % 3}`} style={{ opacity: op }}>
              <Picture kind="overlays" name={name} sizes="100vw" className="cine-img" />
            </div>
          );
        })}

      {/* Global dust + vignette are pure CSS, cheap, always on. */}
      <div className="cine-vignette" />
    </div>
  );
}
