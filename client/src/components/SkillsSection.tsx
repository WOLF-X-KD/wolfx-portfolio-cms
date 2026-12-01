import { motion } from 'framer-motion'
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
      className="border-t border-[#1F2937]/60 bg-[#050505] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
        >
          <div className="mb-8">
            <span className="font-mono text-xs font-semibold tracking-widest text-[#818CF8] uppercase">
              04 // TECHNOLOGY ARSENAL
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Full-Stack, AI &amp; Cloud Capabilities
            </h2>
          </div>

          {/* Domain Filter Tabs */}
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
              className={`rounded-lg px-3.5 py-2 font-mono text-xs font-medium transition-all ${
                activeTab === 'All'
                  ? 'bg-[#6366F1] text-white shadow-[0_0_18px_rgba(99,102,241,0.4)]'
                  : 'border border-[#1F2937] bg-[#111827]/70 text-[#9CA3AF] hover:border-[#6366F1]/50 hover:text-white'
              }`}
            >
              All Domains ({skillCategories.length})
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
                  className={`rounded-lg px-3.5 py-2 font-mono text-xs font-medium transition-all ${
                    selected
                      ? 'bg-[#6366F1] text-white shadow-[0_0_18px_rgba(99,102,241,0.4)]'
                      : 'border border-[#1F2937] bg-[#111827]/70 text-[#9CA3AF] hover:border-[#6366F1]/50 hover:text-white'
                  }`}
                >
                  {cat.category}
                </button>
              )
            })}
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleCategories.map((group) => {
              const Icon = CATEGORY_ICON_MAP[group.category] ?? Layout
              return (
                <div
                  key={group.category}
                  className="rounded-2xl border border-[#1F2937] bg-[#111827]/75 p-6 backdrop-blur-md transition-colors hover:border-[#6366F1]/50"
                >
                  <div className="flex items-center gap-3 border-b border-[#1F2937] pb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#6366F1]/40 bg-[#312E81]/40 text-[#818CF8]">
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
                        className="rounded-lg border border-[#1F2937] bg-[#050505]/75 px-3 py-1.5 font-mono text-xs font-medium text-[#E5E7EB] transition-colors hover:border-[#6366F1]/60 hover:text-white"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
