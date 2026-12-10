import { Calendar, ExternalLink, FolderKanban, X } from 'lucide-react'
import { useCallback, useEffect, useId, useRef } from 'react'
import type { Project } from '../types/portfolio'
import { ProjectImageGallery } from './ProjectImageGallery'
import { GitHubIcon } from './SocialIcons'

interface ProjectDetailsModalProps {
  project: Project | null
  onClose: () => void
}

let cachedSupportsDisplayTransition: boolean | undefined

function canTransitionDisplay(): boolean {
  if (cachedSupportsDisplayTransition !== undefined) {
    return cachedSupportsDisplayTransition
  }
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false
  }
  const probe = document.createElement('div')
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;'
  document.body.appendChild(probe)
  void getComputedStyle(probe).display
  probe.style.display = 'none'
  cachedSupportsDisplayTransition = getComputedStyle(probe).display === 'block'
  probe.remove()
  return cachedSupportsDisplayTransition
}

function supportsTopLayerExit(): boolean {
  return Boolean(window.CSS?.supports?.('overlay', 'auto')) && canTransitionDisplay()
}

export function ProjectDetailsModal({ project, onClose }: ProjectDetailsModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const pressedOutsideRef = useRef(false)
  const titleId = useId()

  const closeWithAnimation = useCallback(async () => {
    const dialog = dialogRef.current
    if (!dialog || !dialog.open) return

    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '')
      const animations = dialog.getAnimations({ subtree: true })
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((resolve) => window.setTimeout(resolve, 350)),
        ])
      }
      if (!dialog.hasAttribute('data-closing')) return
      dialog.removeAttribute('data-closing')
    }

    dialog.close()
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (project) {
      dialog.removeAttribute('data-closing')
      if (!dialog.open) {
        dialog.showModal()
      }
    } else if (dialog.open) {
      void closeWithAnimation()
    }
  }, [project, closeWithAnimation])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const onCancel = (event: Event) => {
      event.preventDefault()
      void closeWithAnimation()
    }

    dialog.addEventListener('cancel', onCancel)
    return () => dialog.removeEventListener('cancel', onCancel)
  }, [closeWithAnimation])

  // Native closedby="any" fallback for browsers without HTMLDialogElement.prototype.closedBy
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect()
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      )
    }

    const onPointerDown = (e: PointerEvent) => {
      pressedOutsideRef.current = isOutside(e)
    }
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutsideRef.current && isOutside(e)) {
        void closeWithAnimation()
      }
      pressedOutsideRef.current = false
    }

    dialog.addEventListener('pointerdown', onPointerDown)
    dialog.addEventListener('pointerup', onPointerUp)
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown)
      dialog.removeEventListener('pointerup', onPointerUp)
    }
  }, [closeWithAnimation])

  const handleCloseEvent = () => {
    const dialog = dialogRef.current
    if (dialog) {
      dialog.returnValue = ''
      dialog.removeAttribute('data-closing')
    }
    onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby={titleId}
      onClose={handleCloseEvent}
      className="wolf-dialog max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-2xl border border-[#1F2937] bg-[#111827] p-0 text-[#E5E7EB] shadow-[0_0_70px_rgba(99,102,241,0.3)]"
    >
      {project && (
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 border-b border-[#1F2937] pb-5">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#6366F1]/40 bg-[#312E81]/45 px-3 py-1 font-mono text-xs text-[#818CF8]">
                <FolderKanban className="h-3.5 w-3.5" aria-hidden="true" />
                {project.category}
              </div>
              <h1
                id={titleId}
                className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl"
              >
                {project.title}
              </h1>
            </div>

            <button
              type="button"
              onClick={() => void closeWithAnimation()}
              aria-label="Close project details"
              className="rounded-lg border border-[#1F2937] bg-[#050505]/70 p-2 text-[#9CA3AF] transition-colors hover:border-[#6366F1]/50 hover:text-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 space-y-6">
            <ProjectImageGallery
              key={project.id}
              images={project.images ?? []}
              category={project.category}
              title={project.title}
            />

            <div>
              <h2 className="font-mono text-xs font-semibold tracking-wider text-[#9CA3AF] uppercase">
                Architecture &amp; Overview
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-[#E5E7EB]">
                {project.description}
              </p>
            </div>

            <div>
              <h2 className="font-mono text-xs font-semibold tracking-wider text-[#9CA3AF] uppercase">
                Technology Stack
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#6366F1]/30 bg-[#050505]/80 px-3 py-1.5 font-mono text-xs font-medium text-[#818CF8]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#1F2937] pt-5">
              <div className="flex items-center gap-2 font-mono text-xs text-[#9CA3AF]">
                <Calendar className="h-3.5 w-3.5 text-[#6366F1]" aria-hidden="true" />
                <span>
                  {project.featured ? 'Featured Engineering Case Study' : 'Portfolio Project'}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {project.gitHubUrl && (
                  <a
                    href={project.gitHubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#1F2937] bg-[#050505] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#6366F1]"
                  >
                    <GitHubIcon className="h-4 w-4 text-[#818CF8]" />
                    Source Code
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#6366F1] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#818CF8]"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    Live Demo
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => void closeWithAnimation()}
                  className="rounded-lg border border-[#1F2937] px-4 py-2 text-xs font-semibold text-[#E5E7EB] hover:bg-white/5 hover:text-white"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
