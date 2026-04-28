import type { Variants } from 'framer-motion'

/* ── Color Palette ──────────────────────────────────────── */
export const COLORS = {
  primary:      '#6366f1',
  primaryLight: '#818cf8',
  primaryGlow:  'rgba(99, 102, 241, 0.45)',
  bg:           '#050608',
  bgElevated:   '#0a0c14',
  border:       'rgba(255, 255, 255, 0.08)',
  borderHover:  'rgba(99, 102, 241, 0.45)',
  text: {
    primary:   '#f1f5f9',
    secondary: '#cbd5e1',
    muted:     '#94a3b8',
    faint:     '#475569',
  },
  accents: {
    emerald: '#10b981',
    amber:   '#f59e0b',
    rose:    '#f43f5e',
    sky:     '#0ea5e9',
    violet:  '#8b5cf6',
  },
}

/* ── Motion Variants ────────────────────────────────────── */
export const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.19, 1, 0.22, 1] },
  },
}

export const fadeIn: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
}

export const scaleIn: Variants = {
  hidden:  { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.65, ease: [0.19, 1, 0.22, 1] },
  },
}

export const slideInLeft: Variants = {
  hidden:  { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.75, ease: [0.19, 1, 0.22, 1] },
  },
}

export const slideInRight: Variants = {
  hidden:  { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.75, ease: [0.19, 1, 0.22, 1] },
  },
}

export const staggerContainer: Variants = {
  hidden:  {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
}

export const staggerContainerFast: Variants = {
  hidden:  {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.0 },
  },
}

/* ── Shared Transition ──────────────────────────────────── */
export const springTransition = {
  type: 'spring' as const,
  stiffness: 300,
  damping: 30,
}
