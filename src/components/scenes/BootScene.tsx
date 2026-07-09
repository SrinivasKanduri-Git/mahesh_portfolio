import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useStory } from '@/hooks/useContent';
import { useWorldStore } from '@/store/useWorldStore';
import type { SceneConfig } from '@/types/content';

export function BootScene({ scene }: { scene: SceneConfig }) {
  void scene;
  const { frontmatter } = useStory();
  const boot = frontmatter.boot;
  const reduced = useWorldStore((s) => s.reducedMotion);
  const setBooted = useWorldStore((s) => s.setBooted);

  const [loaded, setLoaded] = useState(reduced ? boot.loading.length : 0);
  const done = loaded >= boot.loading.length;

  useEffect(() => {
    if (reduced || done) {
      setBooted(true);
      return;
    }
    const t = setTimeout(() => setLoaded((n) => n + 1), 340);
    return () => clearTimeout(t);
  }, [loaded, done, reduced, setBooted]);

  return (
    <div className="boot">
      <motion.span
        className="monogram"
        initial={{ opacity: 0, filter: 'blur(16px)' }}
        animate={{ opacity: 1, filter: 'blur(0px)' }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        {boot.monogram}
      </motion.span>

      <ul className="boot-ticker">
        {boot.loading.map((line, i) => (
          <li key={line} className={i < loaded ? 'boot-tick done' : 'boot-tick'}>
            {line}
          </li>
        ))}
        <li className={done ? 'boot-tick ready' : 'boot-tick'}>{boot.ready}</li>
      </ul>

      <motion.p className="boot-welcome lede" animate={{ opacity: done ? 1 : 0.35 }} transition={{ duration: 0.6 }}>
        {boot.welcome}
      </motion.p>
    </div>
  );
}
