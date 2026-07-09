import { parseDoc } from '@/core/parser/frontmatter';
import type { ContentDoc, PortfolioConfig } from '@/types/content';
import configJson from '@content/config.json';

/**
 * Eagerly load every Markdown file in /content as a raw string, parse it once,
 * and cache the result. Nothing here knows anything about the portfolio's
 * subject — it simply discovers whatever `.md` files exist.
 */
const rawDocs = import.meta.glob('/content/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function filenameToId(path: string): string {
  return path.split('/').pop()!.replace(/\.md$/, '');
}

const docCache = new Map<string, ContentDoc>();

for (const [path, raw] of Object.entries(rawDocs)) {
  const id = filenameToId(path);
  docCache.set(id, parseDoc(id, raw));
}

export const config = configJson as unknown as PortfolioConfig;

/** Get a parsed document by id (filename without extension). */
export function getDoc<F = Record<string, unknown>>(id: string): ContentDoc<F> {
  const doc = docCache.get(id);
  if (!doc) throw new Error(`Content document "${id}" not found in /content`);
  return doc as ContentDoc<F>;
}

/** All parsed documents — used to build the assistant search index. */
export function allDocs(): ContentDoc[] {
  return [...docCache.values()];
}
