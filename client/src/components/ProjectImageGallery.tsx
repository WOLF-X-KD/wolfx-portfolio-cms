import { ChevronLeft, ChevronRight, ImageOff } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { resolveApiAssetUrl } from '../services/apiClient'
import type { ProjectImage } from '../types/portfolio'
import { ProjectPreviewArtwork } from './ProjectPreviewArtwork'

interface ProjectImageGalleryProps {
  images: ProjectImage[]
  category: string
  title: string
}

export function ProjectImageGallery({
  images,
  category,
  title,
}: ProjectImageGalleryProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const prevButtonRef = useRef<HTMLButtonElement>(null)
  const nextButtonRef = useRef<HTMLButtonElement>(null)

  const activeIndexRef = useRef(0)
  const settledIndexRef = useRef(0)
  const pendingTargetRef = useRef<number | null>(null)
  const requestStartLeftRef = useRef(0)
  const hasInteractedRef = useRef(false)
  const scrollRafRef = useRef<number | null>(null)
  const fallbackSettleTimerRef = useRef<number | null>(null)

  const [activeIndex, setActiveIndex] = useState(0)
  const [announcement, setAnnouncement] = useState('')
  const [failedImageIds, setFailedImageIds] = useState<Record<string, boolean>>({})

  const total = images.length
  const canLoop = total >= 3
  const isAtStart = activeIndex === 0
  const isAtEnd = activeIndex === total - 1
  const prevDisabled = !canLoop && isAtStart
  const nextDisabled = !canLoop && isAtEnd

  const updateActiveIndex = useCallback((nextIndex: number) => {
    activeIndexRef.current = nextIndex
    setActiveIndex(nextIndex)
  }, [])

  const markImageFailed = useCallback((id: string) => {
    setFailedImageIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }))
  }, [])

  const applySettledSlide = useCallback(() => {
    const track = trackRef.current
    if (!track || total <= 1) return

    const width = track.clientWidth
    if (width <= 0) return

    if (
      pendingTargetRef.current !== null &&
      Math.abs(track.scrollLeft - requestStartLeftRef.current) < 2 &&
      Math.abs(track.scrollLeft - pendingTargetRef.current * width) >= 2
    ) {
      return
    }

    const settled = Math.max(
      0,
      Math.min(total - 1, Math.round(track.scrollLeft / width))
    )

    pendingTargetRef.current = null
    updateActiveIndex(settled)

    if (hasInteractedRef.current && settled !== settledIndexRef.current) {
      settledIndexRef.current = settled
      setAnnouncement(`Slide ${settled + 1} of ${total}`)
    }

    if (!canLoop) {
      if (settled === 0 && document.activeElement === prevButtonRef.current) {
        nextButtonRef.current?.focus()
      } else if (
        settled === total - 1 &&
        document.activeElement === nextButtonRef.current
      ) {
        prevButtonRef.current?.focus()
      }
    }
  }, [canLoop, total, updateActiveIndex])

  const scrollToSlide = useCallback(
    (targetIndex: number) => {
      const track = trackRef.current
      if (!track || total <= 1) return

      const clamped = Math.max(0, Math.min(total - 1, targetIndex))
      const width = track.clientWidth
      if (width <= 0) return

      const targetLeft = clamped * width
      hasInteractedRef.current = true
      updateActiveIndex(clamped)

      if (Math.abs(track.scrollLeft - targetLeft) < 2) {
        pendingTargetRef.current = null
        if (clamped !== settledIndexRef.current) {
          settledIndexRef.current = clamped
          setAnnouncement(`Slide ${clamped + 1} of ${total}`)
        }
        return
      }

      const prefersReducedMotion = window.matchMedia?.(
        '(prefers-reduced-motion: reduce)'
      ).matches

      pendingTargetRef.current = clamped
      requestStartLeftRef.current = track.scrollLeft

      track.scrollTo({
        left: targetLeft,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      })

      if (fallbackSettleTimerRef.current !== null) {
        window.clearTimeout(fallbackSettleTimerRef.current)
      }
      fallbackSettleTimerRef.current = window.setTimeout(
        () => {
          if (pendingTargetRef.current !== null) {
            applySettledSlide()
          }
        },
        prefersReducedMotion ? 50 : 500
      )
    },
    [applySettledSlide, total, updateActiveIndex]
  )

  const handlePrev = useCallback(() => {
    if (total <= 1) return
    const current = pendingTargetRef.current ?? activeIndexRef.current
    if (current > 0) {
      scrollToSlide(current - 1)
    } else if (canLoop) {
      scrollToSlide(total - 1)
    }
  }, [canLoop, scrollToSlide, total])

  const handleNext = useCallback(() => {
    if (total <= 1) return
    const current = pendingTargetRef.current ?? activeIndexRef.current
    if (current < total - 1) {
      scrollToSlide(current + 1)
    } else if (canLoop) {
      scrollToSlide(0)
    }
  }, [canLoop, scrollToSlide, total])

  useEffect(() => {
    const track = trackRef.current
    if (!track || total <= 1) return

    const supportsScrollEnd = 'onscrollend' in window
    let debounceTimer: number | null = null

    const onScroll = () => {
      hasInteractedRef.current = true

      if (pendingTargetRef.current === null && scrollRafRef.current === null) {
        scrollRafRef.current = window.requestAnimationFrame(() => {
          scrollRafRef.current = null
          const width = track.clientWidth
          if (width <= 0) return
          const nearest = Math.max(
            0,
            Math.min(total - 1, Math.round(track.scrollLeft / width))
          )
          if (nearest !== activeIndexRef.current) {
            updateActiveIndex(nearest)
          }
        })
      }

      if (!supportsScrollEnd) {
        if (debounceTimer !== null) {
          window.clearTimeout(debounceTimer)
        }
        debounceTimer = window.setTimeout(() => {
          applySettledSlide()
        }, 140)
      }
    }

    const onScrollEnd = () => {
      if (fallbackSettleTimerRef.current !== null) {
        window.clearTimeout(fallbackSettleTimerRef.current)
        fallbackSettleTimerRef.current = null
      }
      applySettledSlide()
    }

    track.addEventListener('scroll', onScroll, { passive: true })
    if (supportsScrollEnd) {
      track.addEventListener('scrollend', onScrollEnd)
    }

    return () => {
      track.removeEventListener('scroll', onScroll)
      if (supportsScrollEnd) {
        track.removeEventListener('scrollend', onScrollEnd)
      }
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current)
        scrollRafRef.current = null
      }
      if (debounceTimer !== null) {
        window.clearTimeout(debounceTimer)
      }
      if (fallbackSettleTimerRef.current !== null) {
        window.clearTimeout(fallbackSettleTimerRef.current)
        fallbackSettleTimerRef.current = null
      }
    }
  }, [applySettledSlide, total, updateActiveIndex])

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (total <= 1) return
    const target = event.target as HTMLElement | null
    if (
      target &&
      (target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT')
    ) {
      return
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      handlePrev()
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      handleNext()
    }
  }

  if (total === 0) {
    return <ProjectPreviewArtwork category={category} title={title} />
  }

  if (total === 1) {
    const single = images[0]
    const isBroken = Boolean(failedImageIds[single.id])

    return (
      <div className="relative h-64 w-full overflow-hidden rounded-xl border border-[#1F2937] bg-[#050505] sm:h-80">
        <div className="wolf-cyber-grid absolute inset-0 opacity-45" aria-hidden="true" />
        <div className="relative flex h-full w-full items-center justify-center p-2.5 sm:p-4">
          {isBroken ? (
            <div className="flex flex-col items-center gap-2 text-[#9CA3AF]">
              <ImageOff className="h-8 w-8 text-[#6366F1]" aria-hidden="true" />
              <span className="font-mono text-xs">Image preview unavailable</span>
            </div>
          ) : (
            <img
              src={resolveApiAssetUrl(single.url)}
              alt={`${title} screenshot`}
              decoding="async"
              onError={() => markImageFailed(single.id)}
              className="max-h-full max-w-full rounded-lg object-contain shadow-[0_10px_30px_rgba(0,0,0,0.55)]"
            />
          )}
        </div>
      </div>
    )
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label={`${title} screenshots`}
      onKeyDown={handleKeyDown}
      className="space-y-3"
    >
      <div className="relative h-64 w-full overflow-hidden rounded-xl border border-[#1F2937] bg-[#050505] sm:h-80">
        <div className="wolf-cyber-grid absolute inset-0 opacity-45" aria-hidden="true" />

        {/* Previous / Next Controls placed before the track in DOM order */}
        <div className="pointer-events-none absolute inset-y-0 inset-x-0 z-10 flex items-center justify-between px-2.5 sm:px-3">
          <button
            ref={prevButtonRef}
            type="button"
            onClick={handlePrev}
            disabled={prevDisabled}
            aria-label="Previous image"
            className="wolf-carousel-btn pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-[#374151] bg-[#050505]/85 text-white shadow-lg backdrop-blur-sm hover:border-[#6366F1] hover:bg-[#6366F1] disabled:pointer-events-none disabled:opacity-35"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            ref={nextButtonRef}
            type="button"
            onClick={handleNext}
            disabled={nextDisabled}
            aria-label="Next image"
            className="wolf-carousel-btn pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-[#374151] bg-[#050505]/85 text-white shadow-lg backdrop-blur-sm hover:border-[#6366F1] hover:bg-[#6366F1] disabled:pointer-events-none disabled:opacity-35"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Slide counter pill */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-3 right-3 z-10 rounded-full border border-[#1F2937] bg-[#050505]/85 px-2.5 py-1 font-mono text-[11px] font-medium text-[#E5E7EB] backdrop-blur-sm"
        >
          {activeIndex + 1} / {total}
        </div>

        {/* Scrollable Snap Track */}
        <div
          ref={trackRef}
          tabIndex={0}
          role="group"
          aria-label="Project screenshots"
          className="wolf-carousel-track relative z-0 flex h-full w-full overflow-x-auto"
        >
          {images.map((image, index) => {
            const isBroken = Boolean(failedImageIds[image.id])
            return (
              <div
                key={image.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${total}`}
                className="flex h-full w-full shrink-0 snap-center items-center justify-center p-2.5 sm:p-4"
              >
                {isBroken ? (
                  <div className="flex flex-col items-center gap-2 text-[#9CA3AF]">
                    <ImageOff className="h-8 w-8 text-[#6366F1]" aria-hidden="true" />
                    <span className="font-mono text-xs">Image preview unavailable</span>
                  </div>
                ) : (
                  <img
                    src={resolveApiAssetUrl(image.url)}
                    alt={`${title} screenshot ${index + 1} of ${total}`}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    draggable={false}
                    onError={() => markImageFailed(image.id)}
                    className="max-h-full max-w-full rounded-lg object-contain select-none shadow-[0_10px_30px_rgba(0,0,0,0.55)]"
                  />
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Screen reader status announcement after scroll settles */}
      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>

      {/* Thumbnail Strip Navigation */}
      <nav
        aria-label="Choose a screenshot"
        className="flex items-center justify-center gap-2 overflow-x-auto px-1 py-0.5"
      >
        {images.map((image, index) => {
          const isActive = index === activeIndex
          const isBroken = Boolean(failedImageIds[image.id])
          return (
            <button
              key={image.id}
              type="button"
              onClick={() => scrollToSlide(index)}
              aria-label={`View screenshot ${index + 1} of ${total}`}
              aria-current={isActive ? 'true' : undefined}
              className={`wolf-carousel-btn relative h-11 w-16 shrink-0 overflow-hidden rounded-lg bg-[#050505] transition-all ${
                isActive
                  ? 'scale-[1.03] border-2 border-[#818CF8] opacity-100 ring-2 ring-[#6366F1]/45'
                  : 'border border-[#1F2937] opacity-55 hover:border-[#6366F1]/50 hover:opacity-90'
              }`}
            >
              {isBroken ? (
                <span className="flex h-full w-full items-center justify-center font-mono text-[10px] text-[#9CA3AF]">
                  {index + 1}
                </span>
              ) : (
                <img
                  src={resolveApiAssetUrl(image.url)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  onError={() => markImageFailed(image.id)}
                  className="h-full w-full object-cover"
                />
              )}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-1.5 bottom-0.5 h-0.5 rounded-full bg-white"
                />
              )}
            </button>
          )
        })}
      </nav>
    </section>
  )
}
