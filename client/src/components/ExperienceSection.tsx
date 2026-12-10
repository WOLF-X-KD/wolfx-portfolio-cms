import { motion } from 'framer-motion'
import { Building2, CalendarClock, Layers, Sparkles } from 'lucide-react'
import type { Experience } from '../types/portfolio'
import { SectionHeader } from './MotionPrimitives'
import { WOLF_EASE, WOLF_VIEWPORT } from './motionConfig'

interface ExperienceSectionProps {
  experiences: Experience[]
}

export function ExperienceSection({ experiences }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      tabIndex={-1}
      className="relative bg-[#050505] py-20 outline-none sm:py-24"
    >
      <div className="wolf-section-divider absolute inset-x-0 top-0" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="02 // PROFESSIONAL EXPERIENCE"
          title="Industry Contribution & Engineering"
          subtitle="Delivering reliable enterprise applications, scalable APIs, and production infrastructure."
        />

        <div className="relative">
          {/* Animated Vertical Timeline Rail */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={WOLF_VIEWPORT}
            transition={{ duration: 0.65, ease: WOLF_EASE }}
            style={{ transformOrigin: 'top' }}
            className="absolute top-2 bottom-2 left-4 w-px bg-gradient-to-b from-[#6366F1] via-[#312E81] to-transparent sm:left-6"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={WOLF_VIEWPORT}
                transition={{ duration: 0.48, delay: idx * 0.08, ease: WOLF_EASE }}
                className="relative pl-12 sm:pl-16"
              >
                {/* Timeline Node */}
                <div
                  className="absolute top-6 left-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#6366F1] bg-[#050505] shadow-[0_0_16px_rgba(99,102,241,0.75)] sm:left-3.5"
                  aria-hidden="true"
                >
                  <span className="h-2 w-2 rounded-full bg-[#818CF8]" />
                </div>

                <div className="wolf-surface wolf-surface-interactive rounded-2xl p-6 backdrop-blur-md sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center gap-2 text-sm font-medium text-[#818CF8]">
                        <Building2 className="h-4 w-4" aria-hidden="true" />
                        <span>{exp.company}</span>
                      </div>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-white sm:text-2xl">
                        {exp.role}
                      </h3>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#6366F1]/40 bg-[#312E81]/40 px-3.5 py-1 font-mono text-xs font-medium text-[#818CF8]">
                      <CalendarClock className="h-3.5 w-3.5 text-[#6366F1]" aria-hidden="true" />
                      {exp.period || 'Current'}
                    </span>
                  </div>

                  <p className="mt-4 leading-relaxed text-[#E5E7EB]">
                    {exp.summary}
                  </p>

                  <div className="mt-6 grid gap-6 border-t border-[#1F2937] pt-6 md:grid-cols-2">
                    <div>
                      <h4 className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#9CA3AF] uppercase">
                        <Layers className="h-3.5 w-3.5 text-[#6366F1]" aria-hidden="true" />
                        Areas of Involvement
                      </h4>
                      <ul className="mt-3 space-y-2">
                        {exp.areasOfInvolvement.map((area) => (
                          <li
                            key={area}
                            className="flex items-start gap-2.5 text-sm text-[#E5E7EB]"
                          >
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6366F1]"
                              aria-hidden="true"
                            />
                            <span>{area}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#9CA3AF] uppercase">
                        <Sparkles className="h-3.5 w-3.5 text-[#818CF8]" aria-hidden="true" />
                        Related Enterprise Projects
                      </h4>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {exp.relatedProjects.map((projectName) => (
                          <span
                            key={projectName}
                            className="rounded-lg border border-[#1F2937] bg-[#050505]/75 px-3 py-2 text-xs font-medium text-[#E5E7EB] transition-colors hover:border-[#6366F1]/50 hover:text-white"
                          >
                            {projectName}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
