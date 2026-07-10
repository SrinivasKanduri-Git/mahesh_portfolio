import { motion } from 'framer-motion';
import { useStory } from '@/hooks/useContent';
import { SceneShell } from '@/components/layout/SceneShell';
import { BackgroundLayer } from '@/components/backgrounds/BackgroundLayer';
import { AnimatedHeading } from '@/components/common/AnimatedHeading';
import { Reveal } from '@/components/common/Reveal';
import { TimelineNodeIcon } from '@/components/common/TimelineNodeIcon';
import { stagger, revealScale } from '@/core/animation/presets';
import type { SceneConfig } from '@/types/content';

export function TimelineScene({ scene }: { scene: SceneConfig }) {
  const { frontmatter } = useStory();
  const origin = frontmatter.origin;

  return (
    <SceneShell mission={scene.mission} title={scene.title} background={<BackgroundLayer name={scene.background} />}>
      <div className="timeline-scene">
        <div className="timeline-intro">
          <AnimatedHeading lines={origin.heading} className="section-heading" />
          <Reveal delay={0.4}>
            <p className="lede">{origin.blurb}</p>
          </Reveal>
        </div>

        <motion.ol
          className="timeline-rail"
          variants={stagger(0.16, 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          <span className="timeline-line" aria-hidden />
          {origin.timeline.map((node) => (
            <motion.li key={node.id} className="timeline-node" variants={revealScale}>
              <span className="node-dot" aria-hidden />
              <span className="node-icon">
                <TimelineNodeIcon node={node} />
              </span>
              <span className="node-year">{node.year}</span>
              <span className="node-label">{node.label}</span>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </SceneShell>
  );
}
