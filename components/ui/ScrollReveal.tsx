'use client'
import { motion } from 'framer-motion'
import { fadeUp, fadeIn, scaleIn, slideInLeft, slideInRight, staggerContainer } from '@/lib/design-tokens'

const variantMap = { fadeUp, fadeIn, scaleIn, slideInLeft, slideInRight, staggerContainer }

interface ScrollRevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
  variant?: keyof typeof variantMap
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  variant = 'fadeUp',
}: ScrollRevealProps) {
  const base = variantMap[variant]

  const patched = {
    ...base,
    visible: {
      ...base.visible,
      transition: {
        ...(base.visible as Record<string, unknown>).transition as object,
        delay,
      },
    },
  }

  return (
    <motion.div
      className={className}
      variants={patched}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
    >
      {children}
    </motion.div>
  )
}
