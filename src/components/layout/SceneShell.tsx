import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { fade } from '@/core/animation/presets';

interface Props {
  mission: string;
  title: string;
  children: ReactNode;
  className?: string;
  /** Optional background layer rendered behind the content. */
  background?: ReactNode;
}

/**
 * Consistent scene frame: a numbered eyebrow (mission marker) and a padded
 * content area. The mission numbers are real sequence information — the visitor
 * is travelling scene 01 → 10 — so numbering them is honest, not decoration.
 */
export function SceneShell({ mission, title, children, className, background }: Props) {
  return (
    <div className="scene-shell">
      {background && <div className="scene-bg">{background}</div>}
      <motion.div
        className="scene-eyebrow"
        variants={fade}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.6 }}
      >
        <span className="eyebrow-num">{mission}</span>
        <span className="eyebrow-title">{title}</span>
      </motion.div>
      <div className={cn('scene-content', className)}>{children}</div>
    </div>
  );
}
