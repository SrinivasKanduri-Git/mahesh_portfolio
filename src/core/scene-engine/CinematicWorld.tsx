import { useEffect, useRef, type ReactNode } from 'react';
import Lenis from 'lenis';
import { useWorldStore } from '@/store/useWorldStore';
import { activeSceneIndex } from '@/core/world/worldMap';
import type { SceneConfig } from '@/types/content';

interface Props {
  scenes: SceneConfig[];
  renderScene: (scene: SceneConfig, index: number) => ReactNode;
  smooth: boolean;
}

/**
 * The V2 camera: one vertical scroll through a stack of full-height scenes.
 * Publishes global progress (0..1), active scene, and pointer to the store so
 * the fixed CinematicBackground and GlassField can react. Lenis smooths input
 * unless reduced motion is set.
 */
export function CinematicWorld({ scenes, renderScene, smooth }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const setProgress = useWorldStore((s) => s.setProgress);
  const setActiveScene = useWorldStore((s) => s.setActiveScene);
  const setPointer = useWorldStore((s) => s.setPointer);

  useEffect(() => {
    let lenis: Lenis | undefined;
    let rafId = 0;

    if (smooth) {
      lenis = new Lenis({ lerp: 0.09, smoothWheel: true, prevent: (n) => !!n.closest('.palette') });
      const raf = (t: number) => {
        lenis!.raf(t);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    }

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      setProgress(p);
      setActiveScene(activeSceneIndex(p, scenes.length));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const onPointer = (e: PointerEvent) => {
      setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    useWorldStore.getState().registerScrollToScene((index) => {
      const el = document.getElementById(`scene-${scenes[index]?.id}`);
      if (!el) return;
      if (lenis) lenis.scrollTo(el, { duration: 1.1 });
      else el.scrollIntoView({ behavior: 'smooth' });
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointer);
      if (rafId) cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, [scenes, smooth, setProgress, setActiveScene, setPointer]);

  return (
    <div ref={rootRef} className="cine-world">
      {scenes.map((scene, i) => (
        <section key={scene.id} id={`scene-${scene.id}`} data-scene-index={i} className="cine-scene" aria-label={scene.title}>
          {renderScene(scene, i)}
        </section>
      ))}
    </div>
  );
}
