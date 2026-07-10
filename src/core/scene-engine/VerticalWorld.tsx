import { useEffect, useRef, type ReactNode } from 'react';
import Lenis from 'lenis';
import { useWorldStore } from '@/store/useWorldStore';
import type { SceneConfig } from '@/types/content';

interface Props {
  scenes: SceneConfig[];
  renderScene: (scene: SceneConfig, index: number) => ReactNode;
  smooth?: boolean;
}

/**
 * Mobile / reduced-motion experience: a deliberately vertical journey. Scenes
 * stack top-to-bottom at natural height. We never fake horizontal scrolling
 * here — the layout is genuinely redesigned for the axis.
 */
export function VerticalWorld({ scenes, renderScene, smooth = true }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const setProgress = useWorldStore((s) => s.setProgress);
  const setActiveScene = useWorldStore((s) => s.setActiveScene);

  useEffect(() => {
    let lenis: Lenis | undefined;
    let rafId = 0;

    if (smooth) {
      // Ignore input inside the assistant palette so its chat scrolls
      // independently instead of moving the page behind it.
      lenis = new Lenis({
        lerp: 0.07,
        wheelMultiplier: 0.45,
        smoothWheel: true,
        prevent: (node) => !!node.closest('.palette'),
      });
      const raf = (t: number) => {
        lenis!.raf(t);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    }

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const panels = rootRef.current?.querySelectorAll('[data-scene-index]') ?? [];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const i = Number((e.target as HTMLElement).dataset.sceneIndex);
            setActiveScene(i);
          }
        }
      },
      { threshold: 0.5 },
    );
    panels.forEach((p) => io.observe(p));

    // Register a scroll-to for the mobile assistant navigation.
    useWorldStore.getState().registerScrollToScene((index) => {
      const el = document.getElementById(`scene-${scenes[index]?.id}`);
      if (!el) return;
      if (lenis) lenis.scrollTo(el, { duration: 1 });
      else el.scrollIntoView({ behavior: 'smooth' });
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, [scenes, smooth, setProgress, setActiveScene]);

  return (
    <div ref={rootRef} className="world-vertical">
      {scenes.map((scene, i) => (
        <section
          key={scene.id}
          id={`scene-${scene.id}`}
          data-scene-index={i}
          className="scene-panel-vertical"
          aria-label={scene.title}
        >
          {renderScene(scene, i)}
        </section>
      ))}
    </div>
  );
}
