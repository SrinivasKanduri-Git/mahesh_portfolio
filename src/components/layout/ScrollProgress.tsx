import { useWorldStore } from '@/store/useWorldStore';

/** Thin ambient progress rail pinned to the top edge. */
export function ScrollProgress() {
  const progress = useWorldStore((s) => s.progress);
  return (
    <div className="scroll-progress" aria-hidden>
      <span className="scroll-progress-fill" style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}
