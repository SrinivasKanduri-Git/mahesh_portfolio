import { useLayoutEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useWorldStore } from '@/store/useWorldStore';
import type { SceneConfig } from '@/types/content';

gsap.registerPlugin(ScrollTrigger);

interface Props {
  scenes: SceneConfig[];
  renderScene: (scene: SceneConfig, index: number) => ReactNode;
}

/**
 * The camera. Mouse-wheel scrolling drives a horizontal translation of the
 * scene track while the viewport is pinned, so the visitor travels through one
 * continuous world. Lenis smooths the input; GSAP ScrollTrigger owns the pin.
 *
 * This component is subject-agnostic: it only knows scene widths.
 */
export function HorizontalWorld({ scenes, renderScene }: Props) {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const registerScrollToScene = useWorldStore((s) => s.registerScrollToScene);
  const setProgress = useWorldStore((s) => s.setProgress);
  const setActiveScene = useWorldStore((s) => s.setActiveScene);

  useLayoutEffect(() => {
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!pin || !track) return;

    const root = document.documentElement;
    root.classList.add('world-horizontal');

    // `prevent` stops Lenis from consuming wheel/touch input that originates
    // inside the assistant palette, so scrolling the chat never drives the
    // horizontal world behind it.
    const lenis = new Lenis({
      lerp: 0.055,
      wheelMultiplier: 0.38,
      touchMultiplier: 0.85,
      smoothWheel: true,
      prevent: (node) => !!node.closest('.palette'),
    });
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const totalWidthVw = scenes.reduce((sum, s) => sum + s.width, 0);
    // Distance (in px) the track must travel: everything beyond the first screen.
    const offsets: number[] = [];
    let acc = 0;
    for (const s of scenes) {
      offsets.push(acc);
      acc += s.width;
    }

    const ctx = gsap.context(() => {
      const getShift = () => track.scrollWidth - window.innerWidth;

      const tween = gsap.to(track, {
        x: () => -getShift(),
        ease: 'none',
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          end: () => `+=${getShift()}`,
          scrub: 1.15,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setProgress(self.progress);
            // Left edge position measured in viewport-widths across the track.
            const leftEdge = self.progress * (totalWidthVw - 1);
            let idx = 0;
            for (let i = 0; i < offsets.length; i++) {
              if (leftEdge + 0.5 >= offsets[i]) idx = i;
            }
            setActiveScene(idx);
          },
        },
      });

      // Imperative navigation: scroll so scene `index` sits at the left edge.
      const scrollToScene = (index: number) => {
        const st = tween.scrollTrigger;
        if (!st) return;
        const target = offsets[Math.max(0, Math.min(index, offsets.length - 1))];
        const p = (target * window.innerWidth) / getShift();
        const y = st.start + p * (st.end - st.start);
        lenis.scrollTo(y, { duration: 1.2 });
      };
      useWorldStore.getState().registerScrollToScene(scrollToScene);
    }, pin);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      gsap.ticker.remove(raf);
      lenis.destroy();
      ctx.revert();
      root.classList.remove('world-horizontal');
    };
  }, [scenes, setProgress, setActiveScene, registerScrollToScene]);

  return (
    <div ref={pinRef} className="world-pin">
      <div ref={trackRef} className="world-track">
        {scenes.map((scene, i) => (
          <section
            key={scene.id}
            id={`scene-${scene.id}`}
            className="scene-panel"
            style={{ width: `${scene.width * 100}vw` }}
            aria-label={scene.title}
          >
            {renderScene(scene, i)}
          </section>
        ))}
      </div>
    </div>
  );
}
