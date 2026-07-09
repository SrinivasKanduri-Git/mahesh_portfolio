import type { ComponentType } from 'react';
import type { SceneConfig } from '@/types/content';
import { BootScene } from '@/components/scenes/BootScene';
import { HeroScene } from '@/components/scenes/HeroScene';
import { TimelineScene } from '@/components/scenes/TimelineScene';
import { CareerScene } from '@/components/scenes/CareerScene';
import { StatScene } from '@/components/scenes/StatScene';
import { ProjectScene } from '@/components/scenes/ProjectScene';
import { ImpactScene } from '@/components/scenes/ImpactScene';
import { TechScene } from '@/components/scenes/TechScene';
import { QuoteScene } from '@/components/scenes/QuoteScene';
import { ContactScene } from '@/components/scenes/ContactScene';

export interface SceneProps {
  scene: SceneConfig;
  index?: number;
}

/**
 * The engine maps scene *types*, not projects. Adding a new kind of scene means
 * registering one component here; the content decides which type to use.
 */
export const sceneRegistry: Record<string, ComponentType<SceneProps>> = {
  BootScene,
  HeroScene,
  TimelineScene,
  CareerScene,
  StatScene,
  ProjectScene,
  ImpactScene,
  TechScene,
  QuoteScene,
  ContactScene,
};

export function resolveScene(type: string): ComponentType<SceneProps> {
  const Comp = sceneRegistry[type];
  if (!Comp) throw new Error(`No scene component registered for type "${type}"`);
  return Comp;
}
