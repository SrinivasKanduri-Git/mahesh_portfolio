import { useConfig } from '@/hooks/useContent';
import { useIsMobile } from '@/hooks/useMediaQuery';
import { useReducedMotionSync } from '@/hooks/useReducedMotion';
import { HorizontalWorld } from '@/core/scene-engine/HorizontalWorld';
import { VerticalWorld } from '@/core/scene-engine/VerticalWorld';
import { resolveScene } from '@/core/scene-engine/sceneRegistry';
import { WorldHud } from '@/components/layout/WorldHud';
import { CommandPalette } from '@/components/assistant/CommandPalette';
import type { SceneConfig } from '@/types/content';

export default function App() {
  const { scenes } = useConfig();
  const reduced = useReducedMotionSync();
  const isMobile = useIsMobile();

  // Desktop with motion allowed → cinematic horizontal world.
  // Mobile or reduced-motion → genuine vertical journey.
  const vertical = isMobile || reduced;

  const renderScene = (scene: SceneConfig, index: number) => {
    const Scene = resolveScene(scene.type);
    return <Scene key={scene.id} scene={scene} index={index} />;
  };

  return (
    <main className="app-root">
      <a href="#scene-contact" className="skip-link">
        Skip to contact
      </a>

      {vertical ? (
        <VerticalWorld scenes={scenes} renderScene={renderScene} smooth={!reduced} />
      ) : (
        <HorizontalWorld scenes={scenes} renderScene={renderScene} />
      )}

      <WorldHud />
      <CommandPalette />
    </main>
  );
}
