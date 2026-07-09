import type { JSX, SVGProps } from 'react';

/**
 * A single, consistent line-icon system. Using one visual language across
 * every glyph (tech, brand, action) reads far more premium than a grid of
 * mismatched official logos. Icons inherit `currentColor`.
 */

type Glyph = (p: SVGProps<SVGSVGElement>) => JSX.Element;

const S = (children: React.ReactNode): Glyph => (p) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...p}
  >
    {children}
  </svg>
);

const icons: Record<string, Glyph> = {
  // brand / contact
  github: S(<><path d="M9 19c-4 1.4-4-2.1-5.5-2.5M15 21v-3.3a3 3 0 0 0-.8-2.3c2.7-.3 5.5-1.3 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C10 1.4 9 1.7 9 1.7a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 7.5 8c0 4.7 2.8 5.7 5.5 6a3 3 0 0 0-.8 2.3V21" /></>),
  linkedin: S(<><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 17v-7" /></>),
  mail: S(<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>),
  phone: S(<path d="M5 3h3l2 5-2.5 1.5a12 12 0 0 0 6 6L18 14l5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z" />),
  pin: S(<><path d="M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10Z" /><circle cx="12" cy="11" r="2.2" /></>),
  // timeline
  sprout: S(<><path d="M12 20v-8" /><path d="M12 12c0-3-2-5-6-5 0 3 2 5 6 5Z" /><path d="M12 12c0-2.5 2-4.5 5-4.5 0 2.5-2 4.5-5 4.5Z" /></>),
  code: S(<><path d="m9 8-4 4 4 4M15 8l4 4-4 4" /></>),
  server: S(<><rect x="3" y="4" width="18" height="7" rx="1.5" /><rect x="3" y="13" width="18" height="7" rx="1.5" /><path d="M7 7.5v.01M7 16.5v.01" /></>),
  cap: S(<><path d="m3 9 9-4 9 4-9 4-9-4Z" /><path d="M7 11v4c0 1 2.5 2.5 5 2.5s5-1.5 5-2.5v-4" /></>),
  rocket: S(<><path d="M12 3c3 1 5 4 5 8l-2.5 2.5h-5L7 11c0-4 2-7 5-8Z" /><path d="M9.5 13.5 7 16m0 0-2 2m2-2 2 2M12 9v.01" /></>),
  // stats
  api: S(<><path d="M4 8h4l2 8h4l2-8h4" /><circle cx="4" cy="8" r="1.4" /><circle cx="20" cy="8" r="1.4" /></>),
  deploy: S(<><path d="M12 3v12M8 11l4 4 4-4" /><path d="M5 19h14" /></>),
  bolt: S(<path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />),
  bot: S(<><rect x="5" y="8" width="14" height="10" rx="3" /><path d="M12 8V5M9 13v.01M15 13v.01M2 13h3M19 13h3" /></>),
  shield: S(<><path d="M12 3 5 6v5c0 4 3 7 7 9 4-2 7-5 7-9V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></>),
  globe: S(<><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>),
  layers: S(<><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 13 9 5 9-5M3 16.5l9 5 9-5" /></>),
  gauge: S(<><path d="M4 18a8 8 0 1 1 16 0" /><path d="m12 14 4-4" /></>),
  // philosophy
  loop: S(<><path d="M4 9a8 8 0 0 1 14-4l2 2M20 15a8 8 0 0 1-14 4l-2-2" /><path d="M18 3v4h-4M6 21v-4h4" /></>),
  wrench: S(<path d="M15 3a5 5 0 0 0-4.5 7L3 17.5 6.5 21l7.5-7.5A5 5 0 1 0 15 3Z" />),
  gem: S(<><path d="M6 3h12l3 5-9 13L3 8l3-5Z" /><path d="M3 8h18M9 3l3 18M15 3l-3 18" /></>),
  wand: S(<><path d="m15 4 5 5L9 20l-5-5L15 4Z" /><path d="M14 5 12 3M19 10l2 2M8 15l-2-2" /></>),
  // product / features
  pdf: S(<><path d="M6 3h8l4 4v14H6V3Z" /><path d="M14 3v4h4" /><path d="M9 13h1.5a1.5 1.5 0 0 1 0 3H9v-3ZM9 16v2" /></>),
  doc: S(<><path d="M6 3h8l4 4v14H6V3Z" /><path d="M14 3v4h4M9 12h6M9 15h6M9 18h4" /></>),
  spark: S(<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />),
  users: S(<><circle cx="9" cy="8" r="3" /><path d="M3 20a6 6 0 0 1 12 0" /><path d="M16 6a3 3 0 0 1 0 6M21 20a6 6 0 0 0-3.5-5.5" /></>),
  canvas: S(<><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M3 9h18M9 4v14" /></>),
  more: S(<><circle cx="5" cy="12" r="1.4" /><circle cx="12" cy="12" r="1.4" /><circle cx="19" cy="12" r="1.4" /></>),
  // tech (stylized, monochrome)
  ruby: S(<><path d="M6 4h12l3 6-9 11L3 10l3-6Z" /><path d="M3 10h18M12 4l-3 6 3 11 3-11-3-6Z" /></>),
  javascript: S(<><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 10v5a1.5 1.5 0 0 1-3 0M14 15a1.7 1.7 0 0 0 3 .3c.4-1-.6-1.6-1.6-2s-1.6-1-1.2-2a1.7 1.7 0 0 1 2.8 0" /></>),
  python: S(<><path d="M12 3c-3 0-4 1-4 3v2h5M8 8H6c-2 0-3 1-3 4s1 4 3 4h2" /><path d="M12 21c3 0 4-1 4-3v-2h-5M16 16h2c2 0 3-1 3-4s-1-4-3-4h-2" /><path d="M9 6v.01M15 18v.01" /></>),
  node: S(<><path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z" /><path d="M12 8v8M9 10v3.5a1.5 1.5 0 0 0 3 0M15 10a1.5 1.5 0 0 0-3 0c0 2 3 1 3 3a1.5 1.5 0 0 1-3 0" /></>),
  rails: S(<><path d="M4 18c0-7 5-12 12-12M4 18h4c0-4 3-7 7-7" /><circle cx="6" cy="18" r="1" /></>),
  fastapi: S(<><circle cx="12" cy="12" r="9" /><path d="M13 6 8 13h4l-1 5 5-7h-4l1-5Z" /></>),
  postgres: S(<><path d="M6 18.5c-2-1.4-2.8-4.4-1.8-7.3C5.4 7 9.3 5 13 6c2.9.8 4.6 3.2 4 6.3" /><path d="M17.4 11.2c1.4.5 1.9 2 1.1 3.3-.6 1.1-.5 2.3.3 3.1" /><path d="M7 8.6C5.3 8.1 4.1 9.2 4.5 10.9" /><circle cx="10" cy="10.6" r="1" fill="currentColor" stroke="none" /></>),
  mysql: S(<><path d="M3 17c3.5-.5 6-2.5 7.2-6C11.6 6.4 15 4.3 19 5.2c-2 .4-3.2 1.9-3.7 4" /><path d="M15.5 4.2c2.2 1.4 2.9 4 1.4 6.2-1.6 2.3-4.6 3.2-7.7 2.6" /><path d="M3 17c1.6 1 3.2 1.2 4.8.7" /><circle cx="15" cy="6.8" r=".8" fill="currentColor" stroke="none" /></>),
  redis: S(<><path d="M3 7l9-3 9 3-9 3-9-3Z" /><path d="M3 12l9 3 9-3M3 17l9 3 9-3" /></>),
  aws: S(<><path d="M3.5 12c4.6 3.3 12.4 3.3 17 0" /><path d="M15.3 9.4 20.6 12l-5.3 2.6" /></>),
  docker: S(<><rect x="4" y="10" width="3" height="3" /><rect x="8" y="10" width="3" height="3" /><rect x="12" y="10" width="3" height="3" /><rect x="8" y="6" width="3" height="3" /><path d="M3 13c0 4 3 6 7 6 5 0 8-2 9-6 2 0 3-1 3-2-1-1-2-1-3 0" /></>),
  cloudflare: S(<><path d="M8 15a4 4 0 0 1 4-6 4 4 0 0 1 3.8 3H18a3 3 0 0 1 0 6H6a3 3 0 0 1-.5-6" /></>),
  cicd: S(<><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="12" r="2.5" /><path d="M8.5 12h7M15.5 9l2.5 3-2.5 3" /></>),
  graphql: S(<><circle cx="12" cy="4" r="1.4" /><circle cx="5" cy="17" r="1.4" /><circle cx="19" cy="17" r="1.4" /><path d="M12 5 5 16h14L12 5ZM12 4v.01" /></>),
  // ui
  mouse: S(<><rect x="8" y="3" width="8" height="18" rx="4" /><path d="M12 7v3" /></>),
  arrow: S(<path d="M5 12h14M13 6l6 6-6 6" />),
  check: S(<path d="m5 13 4 4 10-11" />),
  cmd: S(<><rect x="4" y="4" width="16" height="16" rx="3" /><path d="m9 9 3 3-3 3M13 15h3" /></>),
  search: S(<><circle cx="11" cy="11" r="6" /><path d="m20 20-3.5-3.5" /></>),
  close: S(<path d="M6 6l12 12M18 6 6 18" />),
};

export type IconName = keyof typeof icons;

interface IconProps extends SVGProps<SVGSVGElement> {
  name: string;
  size?: number;
}

export function Icon({ name, size = 24, ...rest }: IconProps) {
  const Glyph = icons[name] ?? icons.more;
  return <Glyph width={size} height={size} {...rest} />;
}
