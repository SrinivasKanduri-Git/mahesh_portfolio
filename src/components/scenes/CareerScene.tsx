import { motion } from 'framer-motion';
import { useExperience } from '@/hooks/useContent';
import { SceneShell } from '@/components/layout/SceneShell';
import { BackgroundLayer } from '@/components/backgrounds/BackgroundLayer';
import { AnimatedHeading } from '@/components/common/AnimatedHeading';
import { stagger, revealUp } from '@/core/animation/presets';
import type { SceneConfig } from '@/types/content';

export function CareerScene({ scene }: { scene: SceneConfig }) {
  const { frontmatter } = useExperience();
  const { heading, companies } = frontmatter;

  return (
    <SceneShell mission={scene.mission} title={scene.title} background={<BackgroundLayer name={scene.background} />}>
      <div className="career-scene">
        <AnimatedHeading lines={heading} className="section-heading tight" />

        <motion.div
          className="career-track"
          variants={stagger(0.2, 0.15)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          {companies.map((c, i) => (
            <motion.article key={c.id} className="company-card" variants={revealUp}>
              <span className="company-glyph" style={{ ['--accent' as string]: c.accent }}>
                {c.glyph}
              </span>
              <div className="company-body">
                <h3 className="company-name">{c.name}</h3>
                <p className="company-role">{c.role}</p>
                <p className="company-period">{c.period}</p>
                {c.current && <span className="company-current">Current</span>}
              </div>
              {i < companies.length - 1 && <span className="company-link" aria-hidden />}
            </motion.article>
          ))}
        </motion.div>
      </div>
    </SceneShell>
  );
}
