import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useStory } from '@/hooks/useContent';
import { useWorldStore } from '@/store/useWorldStore';
import { BackgroundLayer } from '@/components/backgrounds/BackgroundLayer';
import { Icon } from '@/components/common/Icon';
import type { SceneConfig } from '@/types/content';

export function BootScene({ scene }: { scene: SceneConfig }) {
  const { frontmatter } = useStory();
  const boot = frontmatter.boot;
  const reduced = useWorldStore((s) => s.reducedMotion);
  const setBooted = useWorldStore((s) => s.setBooted);

  const [loaded, setLoaded] = useState(reduced ? boot.loading.length : 0);
  const done = loaded >= boot.loading.length;

  useEffect(() => {
    if (reduced) {
      setBooted(true);
      return;
    }
    if (done) {
      setBooted(true);
      return;
    }
    const t = setTimeout(() => setLoaded((n) => n + 1), 420);
    return () => clearTimeout(t);
  }, [loaded, done, reduced, setBooted]);

  const pct = Math.round((loaded / boot.loading.length) * 100);

  return (
    <div className="scene-shell boot-scene">
      <div className="scene-bg">
        <BackgroundLayer name={scene.background} />
      </div>

      {/* terminal panel */}
      <div className="boot-terminal">
        <div className="term-head">
          <span className="term-dot" />
          System initializing
        </div>
        <ul className="term-list">
          {boot.loading.map((line, i) => (
            <li key={line} className={i < loaded ? 'term-line done' : 'term-line'}>
              <span className="term-caret">›</span> {line}
              {i < loaded && <Icon name="check" size={13} className="term-check" />}
            </li>
          ))}
          <li className={done ? 'term-line ready' : 'term-line pending'}>
            <span className="term-caret">›</span> {boot.ready}
          </li>
        </ul>
        <div className="term-bar">
          <motion.span className="term-bar-fill" animate={{ width: `${pct}%` }} transition={{ ease: 'easeOut' }} />
          <span className="term-pct">{pct}%</span>
        </div>
      </div>

      {/* monogram */}
      <motion.div
        className="boot-brand"
        initial={{ opacity: 0, scale: 0.9, filter: 'blur(14px)' }}
        animate={done ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : {}}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="monogram">{boot.monogram}</span>
        <span className="boot-welcome">{boot.welcome}</span>
      </motion.div>

      {/* scroll hint */}
      <motion.div
        className="boot-hint"
        initial={{ opacity: 0 }}
        animate={done ? { opacity: 1 } : {}}
        transition={{ delay: 0.6 }}
      >
        <span>{boot.hint}</span>
        <Icon name="mouse" size={22} className="hint-mouse" />
      </motion.div>
    </div>
  );
}
