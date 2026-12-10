import { AnimatePresence, motion } from 'framer-motion'
import {
  BrainCircuit,
  CloudCog,
  Database,
  FlaskConical,
  Layout,
  Palette,
  Server,
} from 'lucide-react'
import { useState } from 'react'
import type { SkillCategory } from '../types/portfolio'
import { SectionHeader } from './MotionPrimitives'
import { WOLF_EASE, WOLF_VIEWPORT } from './motionConfig'

interface SkillsSectionProps {
  skillCategories: SkillCategory[]
}

const CATEGORY_ICON_MAP: Record<string, typeof Layout> = {
  'Frontend Development': Layout,
  'Backend Development': Server,
  'Database Technologies': Database,
  'Artificial Intelligence & ML': BrainCircuit,
  'Cloud, DevOps & Tools': CloudCog,
  'Testing & QA': FlaskConical,
  'Design & Creative': Palette,
}

export function SkillsSection({ skillCategories }: SkillsSectionProps) {
  const [activeTab, setActiveTab] = useState<string>('All')

  const visibleCategories =
    activeTab === 'All'
      ? skillCategories
      : skillCategories.filter((c) => c.category === activeTab)

  return (
    <section
      id="skills"
      tabIndex={-1}
      className="relative bg-[#050505] py-20 outline-none sm:py-24"
    >
      <div className="wolf-section-divider absolute inset-x-0 top-0" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="04 // TECHNOLOGY ARSENAL"
          title="Full-Stack, AI & Cloud Capabilities"
          subtitle="Core languages, frameworks, data stores, and infrastructure tooling across the software lifecycle."
        />

        {/* Domain Filter Tabs with Sliding Pill */}
        <div
          role="tablist"
          aria-label="Filter skills by technical domain"
          className="mb-10 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'All'}
            onClick={() => setActiveTab('All')}
            className={`relative rounded-lg px-3.5 py-2 font-mono text-xs font-medium transition-colors ${
              activeTab === 'All'
                ? 'text-white'
                : 'border border-[#1F2937] bg-[#111827]/70 text-[#9CA3AF] hover:border-[#6366F1]/50 hover:text-white'
            }`}
          >
            {activeTab === 'All' && (
              <motion.span
                layoutId="skill-domain-pill"
                transition={{ duration: 0.24, ease: WOLF_EASE }}
                className="absolute inset-0 rounded-lg bg-[#6366F1] shadow-[0_0_18px_rgba(99,102,241,0.4)]"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">All Domains ({skillCategories.length})</span>
          </button>

          {skillCategories.map((cat) => {
            const selected = activeTab === cat.category
            return (
              <button
                key={cat.category}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(cat.category)}
                className={`relative rounded-lg px-3.5 py-2 font-mono text-xs font-medium transition-colors ${
                  selected
                    ? 'text-white'
                    : 'border border-[#1F2937] bg-[#111827]/70 text-[#9CA3AF] hover:border-[#6366F1]/50 hover:text-white'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="skill-domain-pill"
                    transition={{ duration: 0.24, ease: WOLF_EASE }}
                    className="absolute inset-0 rounded-lg bg-[#6366F1] shadow-[0_0_18px_rgba(99,102,241,0.4)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{cat.category}</span>
              </button>
            )
          })}
        </div>

        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((group, idx) => {
              const Icon = CATEGORY_ICON_MAP[group.category] ?? Layout
              return (
                <motion.div
                  key={group.category}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  viewport={WOLF_VIEWPORT}
                  transition={{ duration: 0.36, delay: idx * 0.04, ease: WOLF_EASE }}
                  className="wolf-surface wolf-surface-interactive group rounded-2xl p-6 backdrop-blur-md"
                >
                  <div className="flex items-center gap-3 border-b border-[#1F2937] pb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#6366F1]/40 bg-[#312E81]/40 text-[#818CF8] transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#6366F1]/25">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">
                        {group.category}
                      </h3>
                      <p className="font-mono text-xs text-[#9CA3AF]">
                        {group.skills.length} technologies
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill.id}
                        className="rounded-lg border border-[#1F2937] bg-[#050505]/75 px-3 py-1.5 font-mono text-xs font-medium text-[#E5E7EB] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#6366F1]/60 hover:text-white hover:shadow-[0_4px_14px_-6px_rgba(99,102,241,0.45)]"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
