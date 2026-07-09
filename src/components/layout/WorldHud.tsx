import { AnimatePresence, motion } from 'framer-motion';
import { useConfig } from '@/hooks/useContent';
import { useWorldStore } from '@/store/useWorldStore';
import { Icon } from '@/components/common/Icon';

/**
 * The only "navigation" — no navbar. Top-left names the current mission,
 * top-right shows world progress, bottom hints at travel. Scene dots let the
 * visitor jump without breaking the single-world illusion.
 */
export function WorldHud() {
  const { scenes } = useConfig();
  const active = useWorldStore((s) => s.activeScene);
  const scrollToScene = useWorldStore((s) => s.scrollToScene);
  const scene = scenes[active] ?? scenes[0];

  return (
    <>
      <div className="hud hud-topleft hud-recede">
        <span className="hud-mission">Mission {scene.mission}</span>
        <AnimatePresence mode="wait">
          <motion.span
            key={scene.id}
            className="hud-title"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4 }}
          >
            {scene.title}
          </motion.span>
        </AnimatePresence>
      </div>

      <nav className="hud hud-dots" aria-label="Scenes">
        {scenes.map((s, i) => (
          <button
            key={s.id}
            className={i === active ? 'dot active' : 'dot'}
            onClick={() => scrollToScene(i)}
            aria-label={`Go to ${s.title}`}
            aria-current={i === active}
          />
        ))}
      </nav>

      <AnimatePresence>
        {active === 0 && (
          <motion.div className="hud hud-scrollhint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <span>Scroll to explore</span>
            <Icon name="arrow" size={16} className="hint-arrow" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
