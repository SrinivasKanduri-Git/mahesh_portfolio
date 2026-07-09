import { useEffect, useState } from 'react';
import { useConfig } from '@/hooks/useContent';
import { useWorldStore } from '@/store/useWorldStore';
import { assetUrl, WIDTHS } from '@/core/world/worldMap';

/** Cinematic preloader: hold on a dark veil until the hero backdrop is ready. */
export function LoadingSequence() {
  const { scenes, person } = useConfig();
  const booted = useWorldStore((s) => s.booted);
  const setBooted = useWorldStore((s) => s.setBooted);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const hero = scenes[1]?.backdrop ?? 'desert_sunrise';
    const img = new Image();
    img.src = assetUrl('backgrounds', hero, WIDTHS.backgrounds[1]);
    const done = () => setBooted(true);
    img.onload = done;
    img.onerror = done;
    const cap = setTimeout(done, 2500);
    return () => clearTimeout(cap);
  }, [scenes, setBooted]);

  useEffect(() => {
    if (!booted) return;
    const t = setTimeout(() => setGone(true), 700);
    return () => clearTimeout(t);
  }, [booted]);

  if (gone) return null;
  return (
    <div className={`loader ${booted ? 'loader-out' : ''}`} aria-hidden={booted}>
      <span className="loader-mono">{person.shortName}</span>
      <span className="loader-bar">
        <span className="loader-fill" />
      </span>
    </div>
  );
}
