import type { Transition } from 'motion/react';

/** Crisp Swiss-editorial exponential deceleration — immediate response, smooth paper settle. */
export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const PAGE_TRANSITION: Transition = {
  duration: 0.22,
  ease: EDITORIAL_EASE,
};

export const ACCORDION_TRANSITION: Transition = {
  duration: 0.24,
  ease: EDITORIAL_EASE,
};

export const TAB_SPRING: Transition = {
  type: 'spring',
  stiffness: 500,
  damping: 38,
  mass: 0.8,
};

export const COLLAPSE_VARIANTS = {
  collapsed: { opacity: 0, height: 0 },
  expanded: { opacity: 1, height: 'auto' },
};
