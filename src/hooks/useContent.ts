import { useMemo } from 'react';
import { config, getDoc } from '@/core/content/loader';
import type {
  ContactFrontmatter,
  ContentDoc,
  ExperienceFrontmatter,
  PhilosophyFrontmatter,
  PortfolioConfig,
  ProjectsFrontmatter,
  SkillsFrontmatter,
  StatsFrontmatter,
  StoryFrontmatter,
} from '@/types/content';

/**
 * Typed content hooks. Each returns a parsed, memoized document. Components
 * receive data only — they never import content files directly.
 */

export function useConfig(): PortfolioConfig {
  return config;
}

function useDoc<F>(id: string): ContentDoc<F> {
  return useMemo(() => getDoc<F>(id), [id]);
}

export const useStory = () => useDoc<StoryFrontmatter>('story');
export const useExperience = () => useDoc<ExperienceFrontmatter>('experience');
export const useProjects = () => useDoc<ProjectsFrontmatter>('projects');
export const useSkills = () => useDoc<SkillsFrontmatter>('skills');
export const useStats = () => useDoc<StatsFrontmatter>('stats');
export const usePhilosophy = () => useDoc<PhilosophyFrontmatter>('philosophy');
export const useContact = () => useDoc<ContactFrontmatter>('contact');
export const useFAQ = () => useDoc('faq');
