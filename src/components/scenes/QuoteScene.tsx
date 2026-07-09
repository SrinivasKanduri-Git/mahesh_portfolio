import { motion } from 'framer-motion';
import { usePhilosophy } from '@/hooks/useContent';
import { SceneShell } from '@/components/layout/SceneShell';
import { BackgroundLayer } from '@/components/backgrounds/BackgroundLayer';
import { AnimatedHeading } from '@/components/common/AnimatedHeading';
import { Icon } from '@/components/common/Icon';
import { stagger, revealUp } from '@/core/animation/presets';
import type { SceneConfig } from '@/types/content';

export function QuoteScene({ scene }: { scene: SceneConfig }) {
  const { frontmatter } = usePhilosophy();
  const { heading, tenets } = frontmatter;

  return (
    <SceneShell mission={scene.mission} title={scene.title} background={<BackgroundLayer name={scene.background} />}>
      <div className="quote-scene">
        <AnimatedHeading lines={heading} className="section-heading philosophy-heading" />

        <motion.div
          className="tenet-row"
          variants={stagger(0.12, 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          {tenets.map((t) => (
            <motion.div key={t.title} className="tenet-card" variants={revealUp}>
              <span className="tenet-icon">
                <Icon name={t.icon} size={24} />
              </span>
              <p className="tenet-title">{t.title}</p>
              <p className="tenet-body">{t.body}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SceneShell>
  );
}
