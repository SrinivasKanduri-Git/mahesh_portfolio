import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { revealUp } from '@/core/animation/presets';

interface Props {
  mission: string;
  title: string;
  children: ReactNode;
  className?: string;
}

/**
 * Minimal scene frame for V2: a small mission eyebrow and a breathing content
 * column. The background is owned globally by CinematicBackground, so scenes no
 * longer render their own — they just compose content over the shared world.
 */
export function SceneShell({ mission, title, children, className }: Props) {
  return (
    <div className={cn('scene-shell', className)}>
      <motion.p className="eyebrow" variants={revealUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }}>
        <span className="eyebrow-num">{mission}</span>
        <span className="eyebrow-title">{title}</span>
      </motion.p>
      {children}
    </div>
  );
}
