import { useEffect, useState } from 'react';

/** Subscribe to a media query and re-render on change. SSR-safe default. */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false,
  );

  useEffect(() => {
    const mq = window.matchMedia(query);
    const handler = () => setMatches(mq.matches);
    handler();
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [query]);

  return matches;
}

/** Desktop gets the cinematic horizontal world; below this we go vertical. */
export const useIsMobile = () => useMediaQuery('(max-width: 900px)');
