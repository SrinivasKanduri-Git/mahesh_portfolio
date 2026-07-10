import { motion } from 'framer-motion';
import { useStory, useConfig } from '@/hooks/useContent';
import { useWorldStore } from '@/store/useWorldStore';
import { SceneShell } from '@/components/layout/SceneShell';
import { AnimatedHeading } from '@/components/common/AnimatedHeading';
import { Reveal } from '@/components/common/Reveal';
import { Icon } from '@/components/common/Icon';
import { ScenePhoto } from '@/components/common/ScenePhoto';
import type { SceneConfig } from '@/types/content';

export function HeroScene({ scene }: { scene: SceneConfig }) {
  const { frontmatter } = useStory();
  const intro = frontmatter.intro;
  const { person } = useConfig();
  const scrollToScene = useWorldStore((s) => s.scrollToScene);
  const images = intro.images;

  return (
    <SceneShell
      mission={scene.mission}
      title={scene.title}
      background={
        images?.background ? (
          <div className="scene-photo-bg">
            <ScenePhoto src={images.background} priority className="scene-photo-bg-img" />
            <div className="scene-photo-scrim" aria-hidden />
          </div>
        ) : undefined
      }
    >
      <div className={`hero-grid${images?.card ? '' : ' hero-grid--solo'}`}>
        <div className="hero-copy">
          <AnimatedHeading as="h1" lines={intro.headline} emphasis={intro.emphasis} className="hero-headline" />
          <Reveal delay={0.5} className="hero-id">
            <p className="hero-name">{person.name}</p>
            <p className="hero-title">{person.title}</p>
            <p className="hero-subtitle">{person.subtitle}</p>
          </Reveal>
          <Reveal delay={0.7}>
            <button className="btn-ghost" onClick={() => scrollToScene(2)}>
              {intro.cta.label} <Icon name="arrow" size={17} />
            </button>
          </Reveal>
        </div>

        {images?.card && (
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 1.08 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <ScenePhoto src={images.card} className="hero-photo" />
          </motion.div>
        )}
      </div>
    </SceneShell>
  );
}
