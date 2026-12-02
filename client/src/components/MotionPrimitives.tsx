import { motion, type HTMLMotionProps } from 'framer-motion'
import type { ReactNode } from 'react'
import { WOLF_EASE, WOLF_VIEWPORT } from './motionConfig'

interface SectionHeaderProps {
  eyebrow: string
  title: string
  subtitle?: string
  rightSlot?: ReactNode
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  rightSlot,
}: SectionHeaderProps) {
  return (
    <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div className="max-w-2xl">
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={WOLF_VIEWPORT}
          transition={{ duration: 0.4, ease: WOLF_EASE }}
          className="inline-flex items-center gap-2.5"
        >
          <span className="h-px w-6 bg-[#6366F1]" aria-hidden="true" />
          <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#818CF8] uppercase">
            {eyebrow}
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={WOLF_VIEWPORT}
          transition={{ duration: 0.45, delay: 0.06, ease: WOLF_EASE }}
          className="mt-2.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
        >
          {title}
        </motion.h2>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={WOLF_VIEWPORT}
            transition={{ duration: 0.45, delay: 0.12, ease: WOLF_EASE }}
            className="mt-3 text-sm leading-relaxed text-[#9CA3AF] sm:text-base"
          >
            {subtitle}
          </motion.p>
        )}
      </div>

      {rightSlot && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={WOLF_VIEWPORT}
          transition={{ duration: 0.4, delay: 0.12, ease: WOLF_EASE }}
        >
          {rightSlot}
        </motion.div>
      )}
    </div>
  )
}

interface RevealProps extends HTMLMotionProps<'div'> {
  delay?: number
}

export function Reveal({
  children,
  delay = 0,
  className,
  ...rest
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={WOLF_VIEWPORT}
      transition={{ duration: 0.48, delay, ease: WOLF_EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
