import { motion } from 'framer-motion'
import { ArrowUpRight, Code2, Sparkles } from 'lucide-react'
import { useMemo, useState } from 'react'
import type { Project } from '../types/portfolio'
import { ProjectDetailsModal } from './ProjectDetailsModal'

interface ProjectsSectionProps {
  projects: Project[]
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeProject, setActiveProject] = useState<Project | null>(null)

  const categories = useMemo(() => {
    const dbCategories = Array.from(new Set(projects.map((p) => p.category)))
    return ['All', ...dbCategories]
  }, [projects])

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects
    return projects.filter(
      (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
    )
  }, [projects, selectedCategory])

  return (
    <section
      id="projects"
      className="border-t border-[#1F2937]/60 bg-[#050505] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs font-semibold tracking-widest text-[#818CF8] uppercase">
                03 // FEATURED PROJECTS
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                Selected Systems &amp; Builds
              </h2>
            </div>

            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              {categories.map((category) => {
                const isSelected = selectedCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-lg px-3.5 py-2 font-mono text-xs font-medium transition-all ${
                      isSelected
                        ? 'bg-[#6366F1] text-white shadow-[0_0_20px_rgba(99,102,241,0.4)]'
                        : 'border border-[#1F2937] bg-[#111827]/70 text-[#9CA3AF] hover:border-[#6366F1]/50 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="group relative flex flex-col justify-between rounded-2xl border border-[#1F2937] bg-[#111827]/75 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#6366F1]/60 hover:shadow-[0_0_35px_rgba(99,102,241,0.18)] sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#6366F1]/35 bg-[#312E81]/35 px-3 py-1 font-mono text-xs font-medium text-[#818CF8]">
                      <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {project.category}
                    </span>

                    {project.featured && (
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#9CA3AF]">
                        <Sparkles className="h-3 w-3 text-[#6366F1]" aria-hidden="true" />
                        Featured
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-white transition-colors group-hover:text-[#818CF8] sm:text-2xl">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#1F2937] pt-5">
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#1F2937] bg-[#050505]/80 px-2.5 py-1 font-mono text-xs text-[#E5E7EB]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#818CF8] transition-colors hover:text-white"
                  >
                    Inspect Architecture
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="mt-10 rounded-2xl border border-[#1F2937] bg-[#111827]/60 p-10 text-center">
              <p className="font-mono text-sm text-[#9CA3AF]">
                No projects match the selected &ldquo;{selectedCategory}&rdquo; category yet.
              </p>
            </div>
          )}
        </motion.div>
      </div>

      <ProjectDetailsModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  )
}
