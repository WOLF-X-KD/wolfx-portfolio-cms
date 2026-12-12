import { AnimatePresence, motion } from 'framer-motion'
import { FileText, Menu, Sparkles, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { resolveResumeUrl } from '../config/fallbackPortfolio'
import { WOLF_EASE } from './motionConfig'
import { ScrollProgressBar } from './ScrollProgressBar'
import { WolfLogo } from './WolfLogo'

const NAV_LINKS = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Learning', href: '#learning', id: 'learning' },
  { label: 'Contact', href: '#contact', id: 'contact' },
]

interface NavbarProps {
  resumeUrl?: string | null
}

export function Navbar({ resumeUrl }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('')
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const resolvedResumeUrl = resolveResumeUrl(resumeUrl)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      if (y < 140) {
        setActiveSection('')
      } else if (
        window.innerHeight + y >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveSection('contact')
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id)
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        }
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
    )

    for (const el of elements) {
      observer.observe(el)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled
          ? 'border-b border-[#1F2937] bg-[#050505]/92 shadow-[0_12px_36px_-16px_rgba(0,0,0,0.9),0_1px_0_rgba(99,102,241,0.12)] backdrop-blur-xl'
          : 'border-b border-[#1F2937]/60 bg-[#050505]/75 backdrop-blur-md'
      }`}
    >
      <ScrollProgressBar />

      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#top"
          className="group flex items-center gap-2.5 rounded-lg text-white transition-opacity hover:opacity-95"
        >
          <WolfLogo className="h-8 w-8 transition-transform duration-300 group-hover:scale-105" />
          <span className="font-mono text-lg font-bold tracking-wider text-white">
            WOLF <span className="text-[#6366F1]">X</span>
          </span>
        </a>

        {/* Desktop Links with Active Scrollspy Indicator */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-white'
                    : 'text-[#9CA3AF] hover:bg-white/[0.04] hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="wolf-nav-indicator"
                    transition={{ duration: 0.25, ease: WOLF_EASE }}
                    className="absolute inset-x-3 bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#6366F1] to-[#818CF8]"
                    aria-hidden="true"
                  />
                )}
              </a>
            )
          })}
        </div>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={resolvedResumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1F2937] bg-[#111827]/80 px-3.5 py-2 text-sm font-medium text-[#E5E7EB] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6366F1]/60 hover:text-white"
          >
            <FileText className="h-4 w-4 text-[#818CF8]" aria-hidden="true" />
            Resume
          </a>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-semibold text-white shadow-[0_0_20px_rgba(99,102,241,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#6366F1] hover:shadow-[0_0_28px_rgba(129,140,248,0.5)]"
          >
            <Sparkles
              className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12"
              aria-hidden="true"
            />
            Hire Me
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1F2937] bg-[#111827]/80 text-[#E5E7EB] transition-colors hover:border-[#6366F1]/60 hover:text-white md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: WOLF_EASE }}
            className="overflow-hidden border-t border-[#1F2937] bg-[#050505]/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeSection === link.id
                return (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.03 }}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#312E81]/40 text-white border border-[#6366F1]/40'
                        : 'text-[#E5E7EB] hover:bg-[#111827] hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#818CF8]" aria-hidden="true" />
                    )}
                  </motion.a>
                )
              })}
              <a
                href={resolvedResumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-[#1F2937] bg-[#111827] px-4 py-2.5 text-sm font-semibold text-[#E5E7EB] transition-colors hover:border-[#6366F1]/60 hover:text-white"
              >
                <FileText className="h-4 w-4 text-[#818CF8]" aria-hidden="true" />
                Download CV
              </a>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#4F46E5] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6366F1]"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Hire Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
