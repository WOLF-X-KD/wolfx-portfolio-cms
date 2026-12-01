import { motion } from 'framer-motion'
import { ArrowRight, Briefcase, GraduationCap, Mail, Terminal } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import type { Experience, Profile } from '../types/portfolio'

interface HeroSectionProps {
  profile: Profile
  experiences: Experience[]
}

export function HeroSection({ profile, experiences }: HeroSectionProps) {
  const roles = useMemo(
    () =>
      profile.typingRoles.length > 0
        ? profile.typingRoles
        : ['Software Engineer | Full-Stack Developer'],
    [profile.typingRoles]
  )

  const [prefersReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [roleIndex, setRoleIndex] = useState(0)
  const [typedText, setTypedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (prefersReduced) return

    const currentRole = roles[roleIndex % roles.length]
    const atEnd = !isDeleting && typedText === currentRole
    const atStart = isDeleting && typedText === ''

    const delay = atEnd ? 1800 : atStart ? 240 : isDeleting ? 28 : 52

    const timeoutId = window.setTimeout(() => {
      if (atEnd) {
        setIsDeleting(true)
      } else if (atStart) {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % roles.length)
      } else {
        setTypedText(
          isDeleting
            ? currentRole.slice(0, typedText.length - 1)
            : currentRole.slice(0, typedText.length + 1)
        )
      }
    }, delay)

    return () => window.clearTimeout(timeoutId)
  }, [typedText, isDeleting, roleIndex, roles, prefersReduced])

  const displayedText = prefersReduced ? roles[0] : typedText

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#1F2937]/70 py-20 sm:py-28 lg:py-36"
    >
      {/* Animated Indigo-to-Obsidian Cyber Grid & Glow */}
      <div className="pointer-events-none absolute inset-0 wolf-cyber-grid opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#6366F1]/25 via-[#312E81]/20 to-transparent blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#050505] to-transparent"
        aria-hidden="true"
      />

      {/* Subtle SVG Cyber Wave */}
      <svg
        className="pointer-events-none absolute bottom-0 left-0 w-full opacity-25"
        viewBox="0 0 1440 220"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 160C240 100 480 210 720 140C960 70 1200 180 1440 110V220H0V160Z"
          fill="url(#heroWave)"
        />
        <defs>
          <linearGradient id="heroWave" x1="0" y1="70" x2="1440" y2="220" gradientUnits="userSpaceOnUse">
            <stop stopColor="#312E81" stopOpacity="0.45" />
            <stop offset="0.5" stopColor="#6366F1" stopOpacity="0.25" />
            <stop offset="1" stopColor="#050505" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-4xl text-center"
        >
          {/* Terminal Status Pill */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#6366F1]/35 bg-[#111827]/80 px-4 py-1.5 font-mono text-xs text-[#818CF8] backdrop-blur-md">
            <Terminal className="h-3.5 w-3.5 text-[#6366F1]" aria-hidden="true" />
            <span>~/wolf-x :: {profile.fullName}</span>
          </div>

          {/* Brand Display Title */}
          <h1 className="font-display text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
            {profile.brandName.split(' ')[0]}{' '}
            <span className="bg-gradient-to-r from-[#6366F1] via-[#818CF8] to-[#C7D2FE] bg-clip-text text-transparent">
              {profile.brandName.split(' ').slice(1).join(' ') || 'X'}
            </span>
          </h1>

          {/* Tagline */}
          <p className="mt-4 font-mono text-sm font-semibold tracking-[0.22em] text-[#818CF8] uppercase sm:text-base">
            {profile.heroTagline}
          </p>

          {/* Typewriter Role Animation */}
          <div
            className="mt-6 flex min-h-[2.25rem] items-center justify-center font-mono text-base text-[#E5E7EB] sm:text-xl"
            aria-live="off"
          >
            <span className="mr-2 text-[#6366F1]">&gt;</span>
            <span>{displayedText}</span>
            <span className="wolf-cursor" aria-hidden="true" />
          </div>

          {/* Status Badges (sourced from PostgreSQL Profile & Experience) */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {profile.highlights[1] && (
              <span className="inline-flex items-center gap-2 rounded-full border border-[#1F2937] bg-[#111827]/85 px-4 py-2 text-xs font-medium text-[#E5E7EB] backdrop-blur-md sm:text-sm">
                <GraduationCap className="h-4 w-4 text-[#818CF8]" aria-hidden="true" />
                {profile.highlights[1]}
              </span>
            )}
            {experiences[0]?.company && (
              <span className="inline-flex items-center gap-2 rounded-full border border-[#1F2937] bg-[#111827]/85 px-4 py-2 text-xs font-medium text-[#E5E7EB] backdrop-blur-md sm:text-sm">
                <Briefcase className="h-4 w-4 text-[#6366F1]" aria-hidden="true" />
                {experiences[0].company}
              </span>
            )}
          </div>

          {/* Primary Actions */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#6366F1] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(99,102,241,0.4)] transition-all hover:-translate-y-0.5 hover:bg-[#818CF8] hover:shadow-[0_0_36px_rgba(129,140,248,0.55)] sm:w-auto"
            >
              Explore Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#1F2937] bg-[#111827]/80 px-7 py-3.5 text-sm font-semibold text-[#E5E7EB] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#6366F1]/60 hover:text-white sm:w-auto"
            >
              <Mail className="h-4 w-4 text-[#818CF8]" aria-hidden="true" />
              Get In Touch
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
