import { motion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';
import { revealUp } from '@/core/animation/presets';

interface RevealProps {
  children: ReactNode;
  variants?: Variants;
  className?: string;
  delay?: number;
  once?: boolean;
  amount?: number;
}

/**
 * Scroll-in reveal. Works inside the horizontal world too: elements physically
 * enter the viewport as the camera pans, so IntersectionObserver fires.
 */
export function Reveal({
  children,
  variants = revealUp,
  className,
  delay = 0,
  once = true,
  amount = 0.35,
}: RevealProps) {
  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}
