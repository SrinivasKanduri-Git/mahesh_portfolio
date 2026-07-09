import { getDoc, config } from '@/core/content/loader';
import { diceSimilarity, expandSynonyms, terms } from './nlp';

export interface FAQEntry {
  id: number;
  category: string;
  question: string;
  answer: string;
  tags: string[];
  /** Precomputed, stemmed search terms for this entry. */
  index: string[];
}

export interface SearchResult {
  entry: FAQEntry;
  score: number;
}

/**
 * Parse faq.md into structured Q/A entries. Format per entry:
 *   ## Category
 *   ### Question text?
 *   Answer paragraph.
 *   `tags: a, b, c`
 */
function parseFAQ(): FAQEntry[] {
  const body = getDoc('faq').body;
  const entries: FAQEntry[] = [];
  let category = 'General';
  let id = 0;

  // Split into blocks on headings, keeping track of the current H2 category.
  const lines = body.split('\n');
  let current: { q: string; a: string[]; tags: string[] } | null = null;

  const flush = () => {
    if (current && current.q) {
      const answer = current.a.join(' ').trim();
      const idxSource = `${current.q} ${answer} ${current.tags.join(' ')}`;
      entries.push({
        id: id++,
        category,
        question: current.q,
        answer,
        tags: current.tags,
        index: terms(idxSource),
      });
    }
    current = null;
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (line.startsWith('## ')) {
      flush();
      category = line.slice(3).trim();
    } else if (line.startsWith('### ')) {
      flush();
      current = { q: line.slice(4).trim(), a: [], tags: [] };
    } else if (current) {
      const tagMatch = line.match(/`tags:\s*([^`]+)`/i);
      if (tagMatch) {
        current.tags = tagMatch[1].split(',').map((t) => t.trim()).filter(Boolean);
      } else if (line && !line.startsWith('#')) {
        current.a.push(line);
      }
    }
  }
  flush();
  return entries;
}

let cachedIndex: FAQEntry[] | null = null;
export function getIndex(): FAQEntry[] {
  if (!cachedIndex) cachedIndex = parseFAQ();
  return cachedIndex;
}

/**
 * Score every entry against the query using keyword overlap (with synonym
 * expansion) plus fuzzy similarity for typo tolerance. Returns ranked matches.
 */
export function search(query: string, limit = 4): SearchResult[] {
  const index = getIndex();
  const qTerms = terms(query);
  if (qTerms.length === 0) return [];
  const expanded = expandSynonyms(qTerms, config.assistant.engine.synonyms);

  const results: SearchResult[] = index.map((entry) => {
    let score = 0;
    const entrySet = new Set(entry.index);
    const tagSet = new Set(entry.tags.flatMap((t) => terms(t)));

    for (const q of expanded) {
      if (tagSet.has(q)) score += 3.5; // tags are curated → strong signal
      if (entrySet.has(q)) score += 2;
      // fuzzy fallback for near-misses / typos
      let best = 0;
      for (const term of entrySet) {
        const sim = diceSimilarity(q, term);
        if (sim > best) best = sim;
      }
      if (best > 0.82) score += best;
    }

    // small boost when the raw query substring appears in the question
    if (entry.question.toLowerCase().includes(query.toLowerCase().trim())) score += 2.5;

    return { entry, score };
  });

  return results
    .filter((r) => r.score > 1.2)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
