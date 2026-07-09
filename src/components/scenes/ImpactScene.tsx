import { motion } from 'framer-motion';
import { useStats } from '@/hooks/useContent';
import { SceneShell } from '@/components/layout/SceneShell';
import { BackgroundLayer } from '@/components/backgrounds/BackgroundLayer';
import { AnimatedHeading } from '@/components/common/AnimatedHeading';
import { Icon } from '@/components/common/Icon';
import { stagger, revealUp } from '@/core/animation/presets';
import type { SceneConfig } from '@/types/content';

export function ImpactScene({ scene }: { scene: SceneConfig }) {
  const { frontmatter } = useStats();
  const { impactHeading, impact } = frontmatter;

  return (
    <SceneShell mission={scene.mission} title={scene.title} background={<BackgroundLayer name={scene.background} />}>
      <div className="impact-scene">
        <AnimatedHeading lines={impactHeading} className="section-heading tight" />

        <motion.div
          className="impact-row"
          variants={stagger(0.13, 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          {impact.map((item) => (
            <motion.div key={item.label} className="impact-item" variants={revealUp}>
              <span className="impact-icon">
                <Icon name={item.icon} size={26} />
              </span>
              <span className="impact-label">{item.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SceneShell>
  );
}
