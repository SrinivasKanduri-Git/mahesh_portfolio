import { motion } from 'framer-motion';
import { useProjects } from '@/hooks/useContent';
import { useWorldStore } from '@/store/useWorldStore';
import { Icon } from '@/components/common/Icon';
import { stagger, revealUp } from '@/core/animation/presets';
import type { ProjectDetail, ProjectsFrontmatter, SceneConfig } from '@/types/content';

export function ProjectScene({ scene }: { scene: SceneConfig }) {
  const { frontmatter } = useProjects();
  const id = (scene.projectId ?? 'docucaine') as keyof ProjectsFrontmatter;
  const p = frontmatter[id] as unknown as ProjectDetail;
  const setAssistant = useWorldStore((s) => s.setAssistant);

  return (
    <div className="project-showcase">
      <motion.p className="eyebrow" variants={revealUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }}>
        <span className="eyebrow-num">{scene.mission}</span>
        <span className="eyebrow-title">Project</span>
      </motion.p>
      <motion.h2 className="display-xl" variants={revealUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.5 }}>
        {scene.title}
      </motion.h2>
      <motion.p className="lede" variants={revealUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }}>
        {p.tagline}
      </motion.p>

      {p.metric && (
        <motion.p className="project-metric" variants={revealUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }}>
          <span className="metric-value">{p.metric.value}</span>
          <span className="metric-label">{p.metric.label}</span>
        </motion.p>
      )}

      <motion.ul className="project-highlights" variants={stagger(0.09, 0.1)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
        {p.highlights.map((h) => (
          <motion.li key={h} variants={revealUp}>
            {h}
          </motion.li>
        ))}
      </motion.ul>

      {p.stack && (
        <motion.ul className="project-stack" variants={stagger(0.05)} initial="hidden" whileInView="show" viewport={{ once: true }}>
          {p.stack.map((s) => (
            <motion.li key={s} variants={revealUp}>
              {s}
            </motion.li>
          ))}
        </motion.ul>
      )}

      <motion.button className="btn-ghost" onClick={() => setAssistant(true)} variants={revealUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
        Ask about {scene.title} <Icon name="arrow" size={17} />
      </motion.button>
    </div>
  );
}
