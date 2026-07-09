import { useEffect } from 'react';
import { useWorldStore } from '@/store/useWorldStore';

/** Track the user's reduced-motion preference and mirror it into the store. */
export function useReducedMotionSync(): boolean {
  const reduced = useWorldStore((s) => s.reducedMotion);
  const setReduced = useWorldStore((s) => s.setReducedMotion);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [setReduced]);

  return reduced;
}
