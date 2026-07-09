import { motion } from 'framer-motion';
import { useContact } from '@/hooks/useContent';
import { SceneShell } from '@/components/layout/SceneShell';
import { BackgroundLayer } from '@/components/backgrounds/BackgroundLayer';
import { AnimatedHeading } from '@/components/common/AnimatedHeading';
import { Icon } from '@/components/common/Icon';
import { stagger, revealUp } from '@/core/animation/presets';
import type { SceneConfig } from '@/types/content';

export function ContactScene({ scene }: { scene: SceneConfig }) {
  const { frontmatter } = useContact();
  const { heading, pills } = frontmatter;

  return (
    <SceneShell mission={scene.mission} title={scene.title} background={<BackgroundLayer name={scene.background} />}>
      <div className="contact-scene">
        <AnimatedHeading lines={heading} className="section-heading contact-heading" />

        <motion.div
          className="contact-pills"
          variants={stagger(0.1, 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          {pills.map((p) => {
            const Wrap = p.url ? motion.a : motion.div;
            return (
              <Wrap
                key={p.label}
                className="contact-pill"
                variants={revealUp}
                {...(p.url ? { href: p.url, target: p.url.startsWith('http') ? '_blank' : undefined, rel: 'noreferrer' } : {})}
              >
                <span className="pill-icon">
                  <Icon name={p.icon} size={20} />
                </span>
                <span className="pill-label">{p.label}</span>
              </Wrap>
            );
          })}
        </motion.div>

        <motion.p
          className="contact-outro"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          End of the world — thanks for walking through it.
        </motion.p>
      </div>
    </SceneShell>
  );
}
