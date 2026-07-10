/**
 * Content types. These describe the *shape* of the Markdown frontmatter and
 * config.json — never the actual portfolio data. The engine is generic: swap
 * the /content files for another person and these types still hold.
 */

export interface LinkItem {
  label: string;
  handle?: string;
  url: string;
  icon?: string;
}

export interface ThemeColors {
  [token: string]: string;
}

export interface ThemeConfig {
  mode: 'dark' | 'light';
  colors: ThemeColors;
  type: { display: string; body: string; mono: string };
  motion: { ease: number[]; sceneTransitionMs: number; respectReducedMotion: boolean };
}

/** A scene descriptor. `type` names the component; `source` points at content. */
export interface SceneConfig {
  id: string;
  order: number;
  mission: string;
  type: string;
  title: string;
  source: string;
  /** Scene width as a multiple of the viewport, used by the horizontal world. */
  width: number;
  background: string;
}

export interface AssistantCommand {
  cmd: string;
  desc: string;
}

export interface AssistantConfig {
  mode: string;
  position: string;
  hotkey: string;
  placeholder: string;
  greeting: string;
  engine: {
    type: string;
    sources: string[];
    fuzzy: boolean;
    keywordMatch: boolean;
    synonyms: Record<string, string[]>;
  };
  commands: AssistantCommand[];
}

export interface PortfolioConfig {
  meta: { version: string; generated: string; description: string };
  person: {
    name: string;
    shortName: string;
    title: string;
    subtitle: string;
    location: string;
    experienceYears: string;
    tagline: string;
    available: boolean;
  };
  contact: { email: string; phone: string; links: LinkItem[] };
  theme: ThemeConfig;
  scenes: SceneConfig[];
  assistant: AssistantConfig;
}

/** A parsed Markdown document: typed frontmatter + body + rendered sections. */
export interface ContentDoc<Frontmatter = Record<string, unknown>> {
  id: string;
  frontmatter: Frontmatter;
  body: string;
  /** Body split by `<!-- scene:id -->` markers, keyed by scene id. */
  sections: Record<string, string>;
  /** Plain-text form of the body, used by the search index. */
  plain: string;
}

/* ---- Frontmatter shapes per document (for typed hooks) ---- */

export interface TimelineNode {
  id: string;
  year: string;
  label: string;
  icon: string;
  image?: string;
}

export interface StoryFrontmatter {
  boot: { loading: string[]; ready: string; monogram: string; welcome: string; hint: string };
  intro: {
    headline: string[];
    emphasis: string[];
    cta: { label: string; target: string };
    images?: { background: string; card?: string };
  };
  origin: {
    heading: string[];
    blurb: string;
    cta: { label: string; target: string };
    timeline: TimelineNode[];
  };
}

export interface Company {
  id: string;
  name: string;
  role: string;
  period: string;
  accent: string;
  glyph: string;
  stack?: string[];
  products?: string[];
  product?: string;
  current?: boolean;
}

export interface ExperienceFrontmatter {
  heading: string[];
  companies: Company[];
}

export interface Feature {
  label: string;
  icon: string;
}

export interface ProjectsFrontmatter {
  docucaine: {
    tagline: string;
    features: Feature[];
    window: {
      title: string;
      sidebar: string[];
      workspace: string;
      files: string[];
      assistant: string;
    };
  };
}

export interface ArsenalGroup {
  group: string;
  items: { name: string; icon: string }[];
}

export interface SkillsFrontmatter {
  heading: string[];
  arsenal: ArsenalGroup[];
  groups: Record<string, string[]>;
}

export interface Metric {
  label: string;
  value: number | string;
  display?: string;
  kind: 'counter' | 'transform' | 'fact';
  icon: string;
}

export interface StatsFrontmatter {
  enterpriseHeading: string[];
  impactHeading: string[];
  metrics: Metric[];
  impact: Feature[];
  badges: string[];
}

export interface Tenet {
  icon: string;
  title: string;
  body: string;
}

export interface PhilosophyFrontmatter {
  heading: string[];
  tenets: Tenet[];
  principles: string[];
  creed: string;
}

export interface ContactPill {
  icon: string;
  label: string;
  url: string;
}

export interface ContactFrontmatter {
  heading: string[];
  cta: { label: string; target: string };
  email: string;
  phone: string;
  location: string;
  pills: ContactPill[];
  links: { github: string; linkedin: string };
}
