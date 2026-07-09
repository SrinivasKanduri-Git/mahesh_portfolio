import { useConfig } from '@/hooks/useContent';
import { useIsMobile } from '@/hooks/useMediaQuery';
import { useReducedMotionSync } from '@/hooks/useReducedMotion';
import { CinematicWorld } from '@/core/scene-engine/CinematicWorld';
import { resolveScene } from '@/core/scene-engine/sceneRegistry';
import { CinematicBackground } from '@/components/backgrounds/CinematicBackground';
import { GlassField } from '@/components/backgrounds/GlassField';
import { LoadingSequence } from '@/components/layout/LoadingSequence';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { WorldHud } from '@/components/layout/WorldHud';
import { CommandPalette } from '@/components/assistant/CommandPalette';
import type { SceneConfig } from '@/types/content';

export default function App() {
  const { scenes } = useConfig();
  const reduced = useReducedMotionSync();
  const isMobile = useIsMobile();

  const renderScene = (scene: SceneConfig, index: number) => {
    const Scene = resolveScene(scene.type);
    return <Scene key={scene.id} scene={scene} index={index} />;
  };

  return (
    <main className="app-root">
      <a href="#scene-contact" className="skip-link">
        Skip to contact
      </a>
      <LoadingSequence />
      <CinematicBackground />
      <GlassField />
      <CinematicWorld scenes={scenes} renderScene={renderScene} smooth={!reduced && !isMobile} />
      <ScrollProgress />
      <WorldHud />
      <CommandPalette />
    </main>
  );
}
