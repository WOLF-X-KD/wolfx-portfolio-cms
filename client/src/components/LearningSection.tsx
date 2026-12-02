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
      className="border-t border-[#1F2937]/60 bg-[#050505] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
        >
          <div className="mb-12">
            <span className="font-mono text-xs font-semibold tracking-widest text-[#818CF8] uppercase">
              05 // CONTINUOUS EVOLUTION
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Current Learning Journey
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, idx) => {
              const Icon = TOPIC_ICONS[item.topic] ?? Cpu
              return (
                <div
                  key={item.id}
                  className="group relative overflow-hidden rounded-2xl border border-[#1F2937] bg-[#111827]/75 p-6 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#6366F1]/60"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#6366F1]/35 bg-[#312E81]/35 text-[#818CF8] transition-colors group-hover:bg-[#6366F1]/25">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs text-[#9CA3AF]">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-white">
                    {item.topic}
                  </h3>
                  <p className="mt-2 font-mono text-sm text-[#818CF8]">
                    {item.focus}
                  </p>
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
