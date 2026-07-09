import { useStory, useConfig } from '@/hooks/useContent';
import { useWorldStore } from '@/store/useWorldStore';
import { AnimatedHeading } from '@/components/common/AnimatedHeading';
import { Reveal } from '@/components/common/Reveal';
import { Icon } from '@/components/common/Icon';
import type { SceneConfig } from '@/types/content';

export function HeroScene({ scene }: { scene: SceneConfig }) {
  const { frontmatter } = useStory();
  const intro = frontmatter.intro;
  const { person } = useConfig();
  const scrollToScene = useWorldStore((s) => s.scrollToScene);

  return (
    <div className="hero">
      <p className="eyebrow">
        <span className="eyebrow-num">{scene.mission}</span>
        <span className="eyebrow-title">{person.title}</span>
      </p>
      <AnimatedHeading as="h1" lines={intro.headline} emphasis={intro.emphasis} className="display-xl hero-headline" />
      <Reveal delay={0.4}>
        <p className="lede">{person.tagline}</p>
      </Reveal>
      <Reveal delay={0.6}>
        <button className="btn-primary" onClick={() => scrollToScene(2)}>
          {intro.cta.label} <Icon name="arrow" size={18} />
        </button>
      </Reveal>
    </div>
  );
}
