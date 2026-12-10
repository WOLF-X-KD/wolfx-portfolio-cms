import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Code2, ExternalLink, Images, Sparkles } from 'lucide-react'
import { useMemo, useState } from 'react'
import { resolveApiAssetUrl } from '../services/apiClient'
import type { Project } from '../types/portfolio'
import { SectionHeader } from './MotionPrimitives'
import { WOLF_EASE, WOLF_VIEWPORT } from './motionConfig'
import { ProjectDetailsModal } from './ProjectDetailsModal'
import { ProjectPreviewArtwork } from './ProjectPreviewArtwork'
import { GitHubIcon } from './SocialIcons'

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
      tabIndex={-1}
      className="relative bg-[#050505] py-20 outline-none sm:py-24"
    >
      <div className="wolf-section-divider absolute inset-x-0 top-0" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="03 // FEATURED PROJECTS"
          title="Selected Systems & Builds"
          subtitle="Production web applications, microservices architectures, and applied AI research."
          rightSlot={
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
                    className={`relative rounded-lg px-3.5 py-2 font-mono text-xs font-medium transition-colors ${
                      isSelected
                        ? 'text-white'
                        : 'border border-[#1F2937] bg-[#111827]/70 text-[#9CA3AF] hover:border-[#6366F1]/50 hover:text-white'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={{ duration: 0.25, ease: WOLF_EASE }}
                        className="absolute inset-0 rounded-lg bg-[#6366F1] shadow-[0_0_20px_rgba(99,102,241,0.4)]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                )
              })}
            </div>
          }
        />

        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                viewport={WOLF_VIEWPORT}
                transition={{ duration: 0.38, delay: index * 0.05, ease: WOLF_EASE }}
                className="wolf-surface wolf-surface-interactive group flex h-full flex-col justify-between rounded-2xl p-6 backdrop-blur-md hover:-translate-y-1 sm:p-7"
              >
                <div>
                  {/* Cover Screenshot or Architectural Vector Fallback */}
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    aria-label={`Inspect ${project.title} screenshots and architecture`}
                    className="block w-full cursor-pointer rounded-xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#818CF8]"
                  >
                    {(project.images?.length ?? 0) > 0 ? (
                      <div className="relative h-44 w-full overflow-hidden rounded-xl border border-[#1F2937] bg-[#050505]">
                        <img
                          src={resolveApiAssetUrl(project.images[0].url)}
                          alt={`${project.title} preview`}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                        <div
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#050505]/90 via-[#050505]/35 to-transparent"
                          aria-hidden="true"
                        />
                        {project.images.length > 1 && (
                          <div className="pointer-events-none absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full border border-[#374151]/80 bg-[#050505]/85 px-2.5 py-1 font-mono text-[11px] font-medium text-[#E5E7EB] backdrop-blur-sm">
                            <Images className="h-3 w-3 text-[#818CF8]" aria-hidden="true" />
                            1 / {project.images.length}
                          </div>
                        )}
                        <div className="pointer-events-none absolute right-3 bottom-2.5 rounded-md border border-[#1F2937] bg-[#050505]/90 px-2 py-0.5 font-mono text-[10px] text-[#E5E7EB]">
                          {project.title}
                        </div>
                      </div>
                    ) : (
                      <ProjectPreviewArtwork category={project.category} title={project.title} />
                    )}
                  </button>

                  <div className="mt-5 flex items-center justify-between gap-3">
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

                  <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#1F2937] pt-5">
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#1F2937] bg-[#050505]/80 px-2.5 py-1 font-mono text-xs text-[#E5E7EB] transition-colors group-hover:border-[#6366F1]/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#818CF8] transition-colors hover:text-white"
                    >
                      Inspect Architecture
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>

                    <div className="flex items-center gap-2">
                      {project.gitHubUrl && (
                        <a
                          href={project.gitHubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`GitHub repository for ${project.title}`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#1F2937] bg-[#050505]/80 px-3 py-1.5 font-mono text-xs font-medium text-[#E5E7EB] transition-colors hover:border-[#6366F1]/60 hover:text-white"
                        >
                          <GitHubIcon className="h-3.5 w-3.5 text-[#818CF8]" />
                          GitHub
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Live demo for ${project.title}`}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#6366F1]/20 border border-[#6366F1]/40 px-3 py-1.5 font-mono text-xs font-medium text-white transition-colors hover:bg-[#6366F1]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="mt-10 rounded-2xl border border-[#1F2937] bg-[#111827]/60 p-10 text-center">
            <p className="font-mono text-sm text-[#9CA3AF]">
              No projects match the selected &ldquo;{selectedCategory}&rdquo; category yet.
            </p>
          </div>
        )}
      </div>

      <ProjectDetailsModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  )
}
