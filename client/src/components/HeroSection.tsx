import { motion } from 'framer-motion'
import {
  ArrowRight,
  Briefcase,
  Cpu,
  FileText,
  GraduationCap,
  Layers,
  Mail,
  Terminal,
} from 'lucide-react'
import { Fragment, useEffect, useMemo, useState } from 'react'
import { extractGitHubHandle, resolveResumeUrl } from '../config/fallbackPortfolio'
import type { Experience, Profile } from '../types/portfolio'
import { WOLF_EASE } from './motionConfig'
import { GitHubIcon, LinkedInIcon } from './SocialIcons'
import { WolfLogo } from './WolfLogo'

interface HeroSectionProps {
  profile: Profile
  experiences: Experience[]
}

export function HeroSection({ profile, experiences }: HeroSectionProps) {
  const [avatarError, setAvatarError] = useState(false)
  const [roleIndex, setRoleIndex] = useState(0)
  const [typedText, setTypedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [prefersReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  const roles = useMemo(() => {
    const primary = 'Software Engineer | Full Stack Developer | AI Enthusiast'
    const extras = profile.typingRoles.filter(
      (role) =>
        role.trim().length > 0 &&
        role.toLowerCase() !== primary.toLowerCase() &&
        role.toLowerCase() !== 'software engineer | full-stack developer'
    )
    return [primary, ...extras]
  }, [profile.typingRoles])

  useEffect(() => {
    if (prefersReduced) return

    const currentRole = roles[roleIndex % roles.length]
    const atEnd = !isDeleting && typedText === currentRole
    const atStart = isDeleting && typedText === ''

    const delay = atEnd ? 2000 : atStart ? 260 : isDeleting ? 24 : 44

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
  const displayedParts = displayedText.split('|')

  const githubHandle = extractGitHubHandle(profile.socialLinks.gitHub)
  const avatarUrl = `https://github.com/${githubHandle}.png?size=460`
  const resumeUrl = resolveResumeUrl(profile.resumeUrl)

  const educationHighlight = useMemo(
    () =>
      profile.highlights.find((item) =>
        /sliit|undergraduate|university|b\.?sc|degree/i.test(item)
      ),
    [profile.highlights]
  )

  const shortIntro = useMemo(() => {
    const firstSentence = profile.bio.split('. ').slice(0, 2).join('. ')
    return firstSentence.endsWith('.') ? firstSentence : `${firstSentence}.`
  }, [profile.bio])

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#1F2937]/70 pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      {/* Masked Cyber Grid & Subtle Ambient Indigo Lighting */}
      <div
        className="pointer-events-none absolute inset-0 wolf-cyber-grid opacity-65 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_35%,#000_40%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-36 left-1/3 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#6366F1]/22 via-[#312E81]/18 to-transparent blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-24 right-0 h-[320px] w-[420px] rounded-full bg-gradient-to-bl from-[#818CF8]/14 via-[#312E81]/15 to-transparent blur-3xl"
        aria-hidden="true"
      />

      {/* Subtle SVG Cyber Wave */}
      <svg
        className="pointer-events-none absolute bottom-0 left-0 w-full opacity-25"
        viewBox="0 0 1440 200"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 150C260 95 520 195 780 130C1020 70 1240 165 1440 105V200H0V150Z"
          fill="url(#heroWave)"
        />
        <defs>
          <linearGradient id="heroWave" x1="0" y1="70" x2="1440" y2="200" gradientUnits="userSpaceOnUse">
            <stop stopColor="#312E81" stopOpacity="0.45" />
            <stop offset="0.5" stopColor="#6366F1" stopOpacity="0.25" />
            <stop offset="1" stopColor="#050505" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Identity, Role, Intro & CTAs */}
          <div className="text-center lg:col-span-7 lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: WOLF_EASE }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#6366F1]/40 bg-[#111827]/85 px-4 py-1.5 font-mono text-xs text-[#818CF8] backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#818CF8] opacity-75 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#6366F1]" />
              </span>
              <span>Open to Associate Software Engineer Roles · Sri Lanka / Remote</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: WOLF_EASE }}
              className="mt-6"
            >
              <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#9CA3AF] uppercase">
                <Terminal className="h-3.5 w-3.5 text-[#6366F1]" aria-hidden="true" />
                <span>{profile.brandName} // {profile.heroTagline}</span>
              </div>
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                {profile.fullName}
              </h1>
              <div
                className="mt-3 flex min-h-[2.75rem] items-center justify-center font-mono text-sm font-semibold tracking-wide text-[#818CF8] sm:min-h-[1.75rem] sm:text-base lg:justify-start"
                aria-live="off"
              >
                <span className="mr-2 shrink-0 text-[#6366F1]" aria-hidden="true">
                  &gt;_
                </span>
                <p className="inline">
                  {displayedParts.map((part, idx) => (
                    <Fragment key={idx}>
                      {idx > 0 && (
                        <span className="text-[#6366F1]" aria-hidden="true">
                          |
                        </span>
                      )}
                      {part}
                    </Fragment>
                  ))}
                  <span
                    className="wolf-cursor shadow-[0_0_10px_rgba(129,140,248,0.85)]"
                    aria-hidden="true"
                  />
                </p>
              </div>
            </motion.div>

            {/* Concise Professional Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: WOLF_EASE }}
              className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg lg:mx-0"
            >
              {shortIntro}
            </motion.p>

            {/* Status Badges (sourced from Profile & Experience) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22, ease: WOLF_EASE }}
              className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
            >
              {educationHighlight && (
                <span className="inline-flex items-center gap-2 rounded-full border border-[#1F2937] bg-[#111827]/85 px-4 py-2 text-xs font-medium text-[#E5E7EB] backdrop-blur-md sm:text-sm">
                  <GraduationCap className="h-4 w-4 text-[#818CF8]" aria-hidden="true" />
                  {educationHighlight}
                </span>
              )}
              {experiences[0]?.company && (
                <span className="inline-flex items-center gap-2 rounded-full border border-[#1F2937] bg-[#111827]/85 px-4 py-2 text-xs font-medium text-[#E5E7EB] backdrop-blur-md sm:text-sm">
                  <Briefcase className="h-4 w-4 text-[#6366F1]" aria-hidden="true" />
                  {experiences[0].company}
                </span>
              )}
            </motion.div>

            {/* Staggered CTAs & Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34, ease: WOLF_EASE }}
              className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
            >
              <a
                href="#projects"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#4F46E5] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(99,102,241,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#6366F1] hover:shadow-[0_0_36px_rgba(129,140,248,0.55)] sm:w-auto"
              >
                Explore Projects
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#6366F1]/45 bg-[#111827]/85 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#818CF8] hover:bg-[#312E81]/35 sm:w-auto"
              >
                <FileText className="h-4 w-4 text-[#818CF8]" aria-hidden="true" />
                Download CV
              </a>

              <a
                href="#contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#1F2937] bg-[#111827]/80 px-5 py-3.5 text-sm font-semibold text-[#E5E7EB] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6366F1]/60 hover:text-white sm:w-auto"
              >
                <Mail className="h-4 w-4 text-[#818CF8]" aria-hidden="true" />
                Get In Touch
              </a>

              <div className="flex items-center gap-2.5 sm:ms-1">
                {profile.socialLinks.gitHub && (
                  <a
                    href={profile.socialLinks.gitHub}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`GitHub — ${githubHandle}`}
                    aria-label="GitHub profile"
                    className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#1F2937] bg-[#111827]/80 text-[#E5E7EB] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6366F1]/70 hover:text-white hover:shadow-[0_0_20px_rgba(99,102,241,0.28)]"
                  >
                    <GitHubIcon className="h-5 w-5" />
                  </a>
                )}
                {profile.socialLinks.linkedIn && (
                  <a
                    href={profile.socialLinks.linkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`LinkedIn — ${profile.fullName}`}
                    aria-label="LinkedIn profile"
                    className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#1F2937] bg-[#111827]/80 text-[#E5E7EB] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6366F1]/70 hover:text-white hover:shadow-[0_0_20px_rgba(99,102,241,0.28)]"
                  >
                    <LinkedInIcon className="h-5 w-5" />
                  </a>
                )}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Profile Portrait & WOLF X Architectural Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: WOLF_EASE }}
            className="relative mx-auto w-full max-w-md lg:col-span-5"
          >
            <div className="relative rounded-3xl border border-[#1F2937] bg-[#111827]/80 p-5 shadow-[0_25px_70px_-20px_rgba(49,46,129,0.55)] backdrop-blur-xl sm:p-6">
              {/* Top Window Chrome */}
              <div className="mb-4 flex items-center justify-between border-b border-[#1F2937] pb-3.5">
                <div className="flex items-center gap-2">
                  <WolfLogo className="h-6 w-6" />
                  <span className="font-mono text-xs font-bold tracking-wider text-white">
                    {profile.brandName}
                  </span>
                </div>
                <span className="rounded-md border border-[#6366F1]/35 bg-[#312E81]/40 px-2.5 py-0.5 font-mono text-[11px] text-[#818CF8]">
                  @{githubHandle}
                </span>
              </div>

              {/* Profile Image Frame */}
              <div className="relative overflow-hidden rounded-2xl border border-[#1F2937] bg-[#050505]">
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#312E81]/35 via-transparent to-[#6366F1]/15"
                  aria-hidden="true"
                />
                {!avatarError ? (
                  <img
                    src={avatarUrl}
                    alt={`${profile.fullName} — ${profile.brandName}`}
                    width={460}
                    height={460}
                    fetchPriority="high"
                    decoding="async"
                    onError={() => setAvatarError(true)}
                    className="aspect-[4/3] w-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 bg-[#050505]">
                    <WolfLogo className="h-20 w-20" />
                    <span className="font-mono text-sm font-bold tracking-widest text-[#818CF8]">
                      {profile.brandName}
                    </span>
                  </div>
                )}
              </div>

              {/* Floating Visual Architecture Chips */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="wolf-ambient-float rounded-xl border border-[#1F2937] bg-[#050505]/85 p-3">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-[#818CF8]">
                    <Layers className="h-3.5 w-3.5 text-[#6366F1]" aria-hidden="true" />
                    <span>Full-Stack</span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-white">
                    .NET 10 &amp; React 19
                  </p>
                </div>

                <div className="wolf-ambient-float-delayed rounded-xl border border-[#1F2937] bg-[#050505]/85 p-3">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-[#818CF8]">
                    <Cpu className="h-3.5 w-3.5 text-[#6366F1]" aria-hidden="true" />
                    <span>AI &amp; Cloud</span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-white">
                    NLP • Docker • Azure
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
