import { motion } from 'framer-motion'
import {
  Cloud,
  Cpu,
  GitBranch,
  Network,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import type { LearningItem } from '../types/portfolio'
import { SectionHeader } from './MotionPrimitives'
import { WOLF_EASE, WOLF_VIEWPORT } from './motionConfig'

interface LearningSectionProps {
  items: LearningItem[]
}

const TOPIC_ICONS: Record<string, typeof Cpu> = {
  'AI & NLP': Sparkles,
  Architecture: Network,
  Cloud: Cloud,
  DevOps: GitBranch,
  Security: ShieldCheck,
  Engineering: Cpu,
}

export function LearningSection({ items }: LearningSectionProps) {
  return (
    <section
      id="learning"
      tabIndex={-1}
      className="relative bg-[#050505] py-20 outline-none sm:py-24"
    >
      <div className="wolf-section-divider absolute inset-x-0 top-0" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="05 // CONTINUOUS EVOLUTION"
          title="Current Learning Journey"
          subtitle="Deepening expertise across AI systems, distributed architecture, cloud infrastructure, and security."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => {
            const Icon = TOPIC_ICONS[item.topic] ?? Cpu
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={WOLF_VIEWPORT}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: WOLF_EASE }}
                className="wolf-surface wolf-surface-interactive group relative overflow-hidden rounded-2xl p-6 backdrop-blur-md hover:-translate-y-0.5"
              >
                <div
                  className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-[#6366F1]/10 blur-2xl transition-opacity duration-300 group-hover:bg-[#6366F1]/25"
                  aria-hidden="true"
                />

                <div className="relative flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#6366F1]/35 bg-[#312E81]/35 text-[#818CF8] transition-all duration-200 group-hover:scale-105 group-hover:bg-[#6366F1]/25">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs text-[#9CA3AF]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="relative mt-5 font-display text-lg font-bold text-white transition-colors group-hover:text-[#818CF8]">
                  {item.topic}
                </h3>
                <p className="relative mt-2 font-mono text-sm text-[#818CF8]/90">
                  {item.focus}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
