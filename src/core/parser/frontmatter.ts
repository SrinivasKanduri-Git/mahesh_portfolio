import matter from 'gray-matter';
import type { ContentDoc } from '@/types/content';

/**
 * Split a Markdown body into named sections using `<!-- scene:id -->` markers.
 * Everything before the first marker is stored under the key `_intro`.
 */
function splitSections(body: string): Record<string, string> {
  const re = /<!--\s*scene:([a-z0-9-]+)\s*-->/gi;
  const sections: Record<string, string> = {};
  let lastKey = '_intro';
  let lastIndex = 0;
  let m: RegExpExecArray | null;

  while ((m = re.exec(body)) !== null) {
    sections[lastKey] = body.slice(lastIndex, m.index).trim();
    lastKey = m[1].toLowerCase();
    lastIndex = re.lastIndex;
  }
  sections[lastKey] = body.slice(lastIndex).trim();
  return sections;
}

/** Strip Markdown to rough plain text for the search index. */
export function toPlainText(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Parse one raw Markdown file into a typed, section-split ContentDoc. */
export function parseDoc<F = Record<string, unknown>>(id: string, raw: string): ContentDoc<F> {
  const { data, content } = matter(raw);
  return {
    id,
    frontmatter: data as F,
    body: content.trim(),
    sections: splitSections(content),
    plain: toPlainText(content),
  };
}
