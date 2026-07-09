import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import { useWorldStore } from '@/store/useWorldStore';

interface Props {
  to: number;
  suffix?: string;
  durationMs?: number;
}

/** Count from 0 to `to` the first time it scrolls into view. */
export function Counter({ to, suffix = '', durationMs = 1400 }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useWorldStore((s) => s.reducedMotion);
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setValue(to);
      return;
    }
    const controls = animate(0, to, {
      duration: durationMs / 1000,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, durationMs, reduced]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}
