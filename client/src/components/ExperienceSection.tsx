import { motion } from 'framer-motion'
import { Building2, Layers, Sparkles } from 'lucide-react'
import type { Experience } from '../types/portfolio'

interface ExperienceSectionProps {
  experiences: Experience[]
}

export function ExperienceSection({ experiences }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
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
              02 // PROFESSIONAL EXPERIENCE
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Industry Contribution &amp; Engineering
            </h2>
          </div>

          <div className="relative space-y-8 before:absolute before:left-4 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-[#6366F1] before:via-[#312E81] before:to-transparent sm:before:left-6">
            {experiences.map((exp) => (
              <article
                key={exp.id}
                className="relative pl-12 sm:pl-16"
              >
                {/* Timeline Node */}
                <div
                  className="absolute left-1.5 top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#6366F1] bg-[#050505] shadow-[0_0_16px_rgba(99,102,241,0.7)] sm:left-3.5"
                  aria-hidden="true"
                >
                  <span className="h-2 w-2 rounded-full bg-[#818CF8]" />
                </div>

                <div className="rounded-2xl border border-[#1F2937] bg-[#111827]/75 p-6 backdrop-blur-md transition-colors hover:border-[#6366F1]/50 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center gap-2 text-sm font-medium text-[#818CF8]">
                        <Building2 className="h-4 w-4" aria-hidden="true" />
                        <span>{exp.company}</span>
                      </div>
                      <h3 className="mt-1.5 text-xl font-bold text-white sm:text-2xl">
                        {exp.role}
                      </h3>
                    </div>

                    <span className="rounded-full border border-[#6366F1]/40 bg-[#312E81]/35 px-3.5 py-1 font-mono text-xs font-medium text-[#818CF8]">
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
                            className="flex items-center gap-2 text-sm text-[#E5E7EB]"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-[#6366F1]" aria-hidden="true" />
                            {area}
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
                            className="rounded-lg border border-[#1F2937] bg-[#050505]/70 px-3 py-2 text-xs font-medium text-[#E5E7EB]"
                          >
                            {projectName}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
