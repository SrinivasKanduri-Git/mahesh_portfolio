/**
 * Tiny, dependency-free NLP for the offline assistant. No AI, no network — just
 * tokenizing, light stemming, synonym expansion, and fuzzy string distance.
 */

const STOP = new Set([
  'the', 'a', 'an', 'is', 'are', 'was', 'were', 'to', 'of', 'and', 'or', 'in',
  'on', 'for', 'with', 'about', 'me', 'my', 'you', 'your', 'i', 'do', 'does',
  'what', 'whats', 'who', 'how', 'tell', 'show', 'give', 'can', 'have', 'has',
  'that', 'this', 'it', 'be', 'at', 'as', 'his', 'her', 'their',
]);

/** Crude suffix stemmer — enough to match plural/verb variants. */
export function stem(word: string): string {
  let w = word;
  if (w.length > 4) {
    w = w.replace(/(ies)$/, 'y').replace(/(sses)$/, 'ss');
    w = w.replace(/(ing|edly|ed|ly|es|s)$/, '');
  }
  return w;
}

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s/+.-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

/** Content words, stemmed, with stop-words removed. */
export function terms(text: string): string[] {
  const out: string[] = [];
  for (const t of tokenize(text)) {
    const clean = t.replace(/[.]+$/, '');
    if (!clean || STOP.has(clean)) continue;
    out.push(stem(clean));
  }
  return out;
}

/** Expand a term set using a synonym map (both directions). */
export function expandSynonyms(termsIn: string[], synonyms: Record<string, string[]>): Set<string> {
  const set = new Set(termsIn);
  const joined = termsIn.join(' ');
  for (const [key, alts] of Object.entries(synonyms)) {
    const keyStem = stem(key);
    const allForms = [key, keyStem, ...alts];
    const hit = allForms.some((f) => set.has(stem(f)) || joined.includes(f.toLowerCase()));
    if (hit) {
      set.add(keyStem);
      alts.forEach((a) => terms(a).forEach((t) => set.add(t)));
    }
  }
  return set;
}

/** Sørensen–Dice bigram similarity, 0..1 — robust to typos and word order. */
export function diceSimilarity(a: string, b: string): number {
  const bigrams = (s: string) => {
    const g = new Map<string, number>();
    for (let i = 0; i < s.length - 1; i++) {
      const bg = s.slice(i, i + 2);
      g.set(bg, (g.get(bg) ?? 0) + 1);
    }
    return g;
  };
  if (a === b) return 1;
  if (a.length < 2 || b.length < 2) return 0;
  const ga = bigrams(a);
  const gb = bigrams(b);
  let overlap = 0;
  for (const [bg, count] of ga) {
    const other = gb.get(bg) ?? 0;
    overlap += Math.min(count, other);
  }
  const total = a.length - 1 + (b.length - 1);
  return (2 * overlap) / total;
}
