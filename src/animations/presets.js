// Shared easing curves and stagger helpers used across the motion design.
export const EASE_OUT = [0.22, 1, 0.36, 1];
export const EASE_WIPE = [0.77, 0, 0.175, 1];
export const staggerParent = (stagger = 0.1, delay = 0) => ({ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } });
