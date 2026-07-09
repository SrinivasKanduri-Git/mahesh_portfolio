import { motion } from 'framer-motion';
import { useSkills } from '@/hooks/useContent';
import { SceneShell } from '@/components/layout/SceneShell';
import { BackgroundLayer } from '@/components/backgrounds/BackgroundLayer';
import { AnimatedHeading } from '@/components/common/AnimatedHeading';
import { Icon } from '@/components/common/Icon';
import { stagger, revealUp } from '@/core/animation/presets';
import type { SceneConfig } from '@/types/content';

export function TechScene({ scene }: { scene: SceneConfig }) {
  const { frontmatter } = useSkills();
  const { heading, arsenal } = frontmatter;

  return (
    <SceneShell mission={scene.mission} title={scene.title} background={<BackgroundLayer name={scene.background} />}>
      <div className="tech-scene">
        <AnimatedHeading lines={heading} className="section-heading tight" />

        <motion.div
          className="arsenal"
          variants={stagger(0.1, 0.15)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
        >
          {arsenal.map((group) => (
            <motion.div key={group.group} className="arsenal-group" variants={revealUp}>
              <p className="arsenal-label text-accent">{group.group}</p>
              <div className="arsenal-items">
                {group.items.map((item) => (
                  <div key={item.name} className="tech-tile" title={item.name}>
                    <Icon name={item.icon} size={30} />
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SceneShell>
  );
}
