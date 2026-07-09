import type { Variants, Transition } from 'framer-motion';

/** Shared easing — a confident, decelerating curve used across the site. */
export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const baseTransition: Transition = { duration: 0.9, ease: EASE };

/** Reveal upward with a soft blur-out — the signature entrance. */
export const revealUp: Variants = {
  hidden: { opacity: 0, y: 42, filter: 'blur(12px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: baseTransition },
};

export const revealScale: Variants = {
  hidden: { opacity: 0, scale: 0.92, filter: 'blur(10px)' },
  show: { opacity: 1, scale: 1, filter: 'blur(0px)', transition: baseTransition },
};

export const fade: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 1.1, ease: EASE } },
};

/** Stagger children — used for headline lines, stat grids, feature rows. */
export const stagger = (staggerChildren = 0.09, delayChildren = 0.05): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

/** Per-line mask reveal for large display headlines. */
export const lineReveal: Variants = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 1, ease: EASE } },
};
