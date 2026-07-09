import { motion } from 'framer-motion';
import { useProjects } from '@/hooks/useContent';
import { useWorldStore } from '@/store/useWorldStore';
import { SceneShell } from '@/components/layout/SceneShell';
import { BackgroundLayer } from '@/components/backgrounds/BackgroundLayer';
import { Reveal } from '@/components/common/Reveal';
import { Icon } from '@/components/common/Icon';
import { stagger, revealUp } from '@/core/animation/presets';
import type { SceneConfig } from '@/types/content';

export function ProjectScene({ scene }: { scene: SceneConfig }) {
  const { frontmatter } = useProjects();
  const d = frontmatter.docucaine;
  const toggleAssistant = useWorldStore((s) => s.setAssistant);

  return (
    <SceneShell mission={scene.mission} title={scene.title} background={<BackgroundLayer name={scene.background} />}>
      <div className="project-scene">
        <div className="project-copy">
          <Reveal>
            <h2 className="project-title text-accent">{scene.title}</h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="project-tagline">{d.tagline}</p>
          </Reveal>

          <motion.ul
            className="feature-row"
            variants={stagger(0.08, 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
          >
            {d.features.map((f) => (
              <motion.li key={f.label} className="feature-chip" variants={revealUp}>
                <span className="feature-icon">
                  <Icon name={f.icon} size={20} />
                </span>
                <span className="feature-label">{f.label}</span>
              </motion.li>
            ))}
          </motion.ul>

          <Reveal delay={0.3}>
            <button className="btn-ghost" onClick={() => toggleAssistant(true)}>
              Explore project <Icon name="arrow" size={17} />
            </button>
          </Reveal>
        </div>

        <motion.div
          className="app-window"
          initial={{ opacity: 0, y: 40, rotateX: 8 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <header className="win-bar">
            <span className="win-dot" />
            <span className="win-dot" />
            <span className="win-dot" />
            <span className="win-title">{d.window.title}</span>
            <span className="win-search">
              <Icon name="search" size={13} /> Search
            </span>
          </header>
          <div className="win-body">
            <nav className="win-side">
              {d.window.sidebar.map((s, i) => (
                <span key={s} className={i === 1 ? 'side-item active' : 'side-item'}>
                  <span className="side-dot" /> {s}
                </span>
              ))}
            </nav>
            <div className="win-main">
              <p className="win-workspace">{d.window.workspace}</p>
              <div className="win-files">
                {d.window.files.map((f, i) => (
                  <motion.div
                    key={f}
                    className="win-file"
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.12 }}
                  >
                    <Icon name={i === 0 ? 'pdf' : 'doc'} size={22} />
                    <span>{f}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            <aside className="win-assistant">
              <span className="win-ai-head">
                <Icon name="spark" size={14} /> AI Assistant
              </span>
              <span className="win-ai-prompt">{d.window.assistant}</span>
              <span className="win-ai-bar" />
            </aside>
          </div>
        </motion.div>
      </div>
    </SceneShell>
  );
}
