import { motion } from 'framer-motion'
import {
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Terminal,
  UserCheck,
  Users,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { extractGitHubHandle } from '../config/fallbackPortfolio'
import { portfolioApi } from '../services/portfolioApi'
import type { GitHubUserStats, Profile } from '../types/portfolio'
import { Reveal, SectionHeader } from './MotionPrimitives'
import { WOLF_EASE, WOLF_VIEWPORT } from './motionConfig'
import { GitHubIcon } from './SocialIcons'

interface AboutSectionProps {
  profile: Profile
}

export function AboutSection({ profile }: AboutSectionProps) {
  const githubHandle = extractGitHubHandle(profile.socialLinks.gitHub)
  const [githubStats, setGithubStats] = useState<GitHubUserStats | null>(null)
  const isLiveGitHub = githubStats !== null

  useEffect(() => {
    let active = true
    portfolioApi
      .getGitHubStats(githubHandle)
      .then((data) => {
        if (active) {
          setGithubStats(data)
        }
      })
      .catch(() => {
        if (active) {
          setGithubStats(null)
        }
      })
    return () => {
      active = false
    }
  }, [githubHandle])

  const displayLogin = githubStats?.login ?? githubHandle
  const displayAvatar = githubStats?.avatar_url ?? `https://github.com/${githubHandle}.png`
  const displayProfileUrl =
    profile.socialLinks.gitHub || githubStats?.html_url || `https://github.com/${githubHandle}`

  return (
    <section id="about" tabIndex={-1} className="relative py-20 outline-none sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="01 // ABOUT ME"
          title="Architecting Reliable & Intelligent Software"
          subtitle="Combining clean software architecture, enterprise full-stack engineering, and applied AI research."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Bio & Highlights */}
          <Reveal className="lg:col-span-7">
            <div className="wolf-surface wolf-surface-interactive rounded-2xl p-6 backdrop-blur-md sm:p-8">
              <p className="text-base leading-relaxed text-[#E5E7EB] sm:text-lg">
                {profile.bio}
              </p>

              <div className="mt-7 border-t border-[#1F2937] pt-6">
                <h3 className="font-mono text-xs font-semibold tracking-wider text-[#9CA3AF] uppercase">
                  Engineering Highlights
                </h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {profile.highlights.map((item, idx) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={WOLF_VIEWPORT}
                      transition={{
                        duration: 0.35,
                        delay: Math.min(idx * 0.04, 0.25),
                        ease: WOLF_EASE,
                      }}
                      className="group flex items-start gap-2.5 rounded-xl border border-transparent p-2 text-sm text-[#E5E7EB] transition-colors hover:border-[#1F2937] hover:bg-[#050505]/50"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#6366F1] transition-transform duration-200 group-hover:scale-110"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Live GitHub Summary Card */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="wolf-surface wolf-surface-interactive rounded-2xl p-6 backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-[#1F2937] pb-4">
                <div className="flex items-center gap-2 font-mono text-xs text-[#9CA3AF]">
                  <Terminal className="h-4 w-4 text-[#6366F1]" aria-hidden="true" />
                  <span>github.com/{displayLogin}</span>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] ${
                    isLiveGitHub
                      ? 'border border-emerald-500/30 bg-emerald-500/15 text-emerald-300'
                      : 'border border-[#6366F1]/30 bg-[#312E81]/40 text-[#818CF8]'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isLiveGitHub ? 'bg-emerald-400' : 'bg-[#818CF8]'
                    }`}
                  />
                  {isLiveGitHub ? 'Live API' : 'Profile'}
                </span>
              </div>

              <div className="mt-5 flex items-center gap-4">
                <img
                  src={displayAvatar}
                  alt={`${displayLogin} GitHub avatar`}
                  width={64}
                  height={64}
                  loading="lazy"
                  className="h-16 w-16 rounded-xl border border-[#6366F1]/40 bg-[#050505] object-cover transition-transform duration-300 hover:scale-105"
                />
                <div className="min-w-0">
                  <h3 className="truncate text-lg font-bold text-white">
                    {githubStats?.name || profile.fullName}
                  </h3>
                  <p className="font-mono text-sm text-[#818CF8]">
                    @{displayLogin}
                  </p>
                </div>
              </div>

              {githubStats?.bio && (
                <p className="mt-4 text-sm leading-relaxed text-[#9CA3AF]">
                  {githubStats.bio}
                </p>
              )}

              {githubStats && (
                <div className="mt-6 grid grid-cols-3 gap-3">
                  <div className="rounded-xl border border-[#1F2937] bg-[#050505]/75 p-3 text-center transition-colors hover:border-[#6366F1]/50">
                    <FolderGit2 className="mx-auto h-4 w-4 text-[#818CF8]" aria-hidden="true" />
                    <p className="mt-1.5 font-mono text-xl font-bold text-white">
                      {githubStats.public_repos}
                    </p>
                    <p className="text-[11px] text-[#9CA3AF]">Repositories</p>
                  </div>
                  <div className="rounded-xl border border-[#1F2937] bg-[#050505]/75 p-3 text-center transition-colors hover:border-[#6366F1]/50">
                    <Users className="mx-auto h-4 w-4 text-[#6366F1]" aria-hidden="true" />
                    <p className="mt-1.5 font-mono text-xl font-bold text-white">
                      {githubStats.followers}
                    </p>
                    <p className="text-[11px] text-[#9CA3AF]">Followers</p>
                  </div>
                  <div className="rounded-xl border border-[#1F2937] bg-[#050505]/75 p-3 text-center transition-colors hover:border-[#6366F1]/50">
                    <UserCheck className="mx-auto h-4 w-4 text-[#818CF8]" aria-hidden="true" />
                    <p className="mt-1.5 font-mono text-xl font-bold text-white">
                      {githubStats.following}
                    </p>
                    <p className="text-[11px] text-[#9CA3AF]">Following</p>
                  </div>
                </div>
              )}

              <a
                href={displayProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-[#6366F1]/40 bg-[#312E81]/35 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#818CF8] hover:bg-[#6366F1]/35"
              >
                <GitHubIcon className="h-4 w-4" />
                View GitHub Profile
                <ExternalLink
                  className="h-3.5 w-3.5 text-[#818CF8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
