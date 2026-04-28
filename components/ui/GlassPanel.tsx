'use client'
import { motion, type HTMLMotionProps } from 'framer-motion'
import { scaleIn } from '@/lib/design-tokens'

interface GlassPanelProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode
  className?: string
  /** Disable the default lift-on-hover */
  noHover?: boolean
  /** Animate in on scroll */
  animate?: boolean
}

export function GlassPanel({
  children,
  className = '',
  noHover = false,
  animate = false,
  ...rest
}: GlassPanelProps) {
  const base =
    'glass-panel rounded-none transition-colors duration-300 ' +
    (noHover ? '' : 'hover:border-indigo-500/40 hover:bg-white/[0.04] ')

  if (animate) {
    return (
      <motion.div
        variants={scaleIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        whileHover={noHover ? undefined : { y: -4 }}
        transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
        className={base + className}
        {...rest}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <motion.div
      whileHover={noHover ? undefined : { y: -4 }}
      transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
      className={base + className}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
