import { motion } from 'framer-motion';
import { useStats } from '@/hooks/useContent';
import { SceneShell } from '@/components/layout/SceneShell';
import { BackgroundLayer } from '@/components/backgrounds/BackgroundLayer';
import { AnimatedHeading } from '@/components/common/AnimatedHeading';
import { Counter } from '@/components/common/Counter';
import { Icon } from '@/components/common/Icon';
import { stagger, revealUp } from '@/core/animation/presets';
import type { Metric, SceneConfig } from '@/types/content';

function MetricValue({ m }: { m: Metric }) {
  if (m.kind === 'counter' && typeof m.value === 'number') {
    const suffix = m.display?.includes('+') ? '+' : '';
    return (
      <span className="metric-value">
        <Counter to={m.value} suffix={suffix} />
      </span>
    );
  }
  return <span className="metric-value">{m.display ?? String(m.value)}</span>;
}

export function StatScene({ scene }: { scene: SceneConfig }) {
  const { frontmatter } = useStats();
  const { enterpriseHeading, metrics } = frontmatter;

  return (
    <SceneShell mission={scene.mission} title={scene.title} background={<BackgroundLayer name={scene.background} />}>
      <div className="stat-scene">
        <AnimatedHeading lines={enterpriseHeading} className="section-heading tight" />

        <motion.div
          className="metric-grid"
          variants={stagger(0.1, 0.15)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          {metrics.map((m) => (
            <motion.div key={m.label} className={`metric-card ${m.kind === 'fact' ? 'metric-fact' : ''}`} variants={revealUp}>
              <span className="metric-icon">
                <Icon name={m.icon} size={22} />
              </span>
              <MetricValue m={m} />
              <span className="metric-label">{m.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SceneShell>
  );
}
