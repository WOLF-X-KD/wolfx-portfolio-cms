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
import { portfolioApi } from '../services/portfolioApi'
import type { GitHubUserStats, Profile } from '../types/portfolio'
import { GitHubIcon } from './SocialIcons'

interface AboutSectionProps {
  profile: Profile
}

const FALLBACK_GITHUB: GitHubUserStats = {
  login: 'WOLF-X-KD',
  avatar_url: 'https://github.com/WOLF-X-KD.png',
  html_url: 'https://github.com/WOLF-X-KD',
  name: 'K. Dinupa Dulnith',
  bio: 'Software Engineer | Full-Stack Developer | AI Enthusiast',
  public_repos: 25,
  followers: 30,
  following: 20,
}

export function AboutSection({ profile }: AboutSectionProps) {
  const [githubStats, setGithubStats] = useState<GitHubUserStats>(FALLBACK_GITHUB)
  const [isLiveGitHub, setIsLiveGitHub] = useState(false)

  useEffect(() => {
    let active = true
    const loadGitHub = async () => {
      try {
        const data = await portfolioApi.getGitHubStats('WOLF-X-KD')
        if (active) {
          setGithubStats(data)
          setIsLiveGitHub(true)
        }
      } catch {
        // Keep graceful fallback when GitHub API is rate-limited or offline
      }
    }
    void loadGitHub()
    return () => {
      active = false
    }
  }, [])

  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
        >
          <div className="mb-12">
            <span className="font-mono text-xs font-semibold tracking-widest text-[#818CF8] uppercase">
              01 // ABOUT ME
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Architecting Reliable &amp; Intelligent Software
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Bio & Highlights */}
            <div className="space-y-6 lg:col-span-7">
              <div className="rounded-2xl border border-[#1F2937] bg-[#111827]/75 p-6 backdrop-blur-md sm:p-8">
                <p className="text-base leading-relaxed text-[#E5E7EB] sm:text-lg">
                  {profile.bio}
                </p>

                <div className="mt-7 border-t border-[#1F2937] pt-6">
                  <h3 className="font-mono text-xs font-semibold tracking-wider text-[#9CA3AF] uppercase">
                    Key Highlights
                  </h3>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {profile.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#E5E7EB]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#6366F1]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Column: Live GitHub Summary Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#1F2937] bg-[#111827]/85 p-6 shadow-[0_0_40px_rgba(49,46,129,0.2)] backdrop-blur-md">
                <div className="flex items-center justify-between border-b border-[#1F2937] pb-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-[#9CA3AF]">
                    <Terminal className="h-4 w-4 text-[#6366F1]" aria-hidden="true" />
                    <span>github.com/{githubStats.login}</span>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] ${
                      isLiveGitHub
                        ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                        : 'bg-[#312E81]/40 text-[#818CF8] border border-[#6366F1]/30'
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
                    src={githubStats.avatar_url}
                    alt={`${githubStats.login} GitHub avatar`}
                    width={64}
                    height={64}
                    loading="lazy"
                    className="h-16 w-16 rounded-xl border border-[#6366F1]/40 bg-[#050505] object-cover"
                  />
                  <div className="min-w-0">
                    <h3 className="truncate text-lg font-bold text-white">
                      {githubStats.name || profile.fullName}
                    </h3>
                    <p className="font-mono text-sm text-[#818CF8]">
                      @{githubStats.login}
                    </p>
                  </div>
                </div>

                {githubStats.bio && (
                  <p className="mt-4 text-sm leading-relaxed text-[#9CA3AF]">
                    {githubStats.bio}
                  </p>
                )}

                <div className="mt-6 grid grid-cols-3 gap-3">
                  <div className="rounded-xl border border-[#1F2937] bg-[#050505]/70 p-3 text-center">
                    <FolderGit2 className="mx-auto h-4 w-4 text-[#818CF8]" aria-hidden="true" />
                    <p className="mt-1.5 font-mono text-xl font-bold text-white">
                      {githubStats.public_repos}
                    </p>
                    <p className="text-[11px] text-[#9CA3AF]">Repositories</p>
                  </div>
                  <div className="rounded-xl border border-[#1F2937] bg-[#050505]/70 p-3 text-center">
                    <Users className="mx-auto h-4 w-4 text-[#6366F1]" aria-hidden="true" />
                    <p className="mt-1.5 font-mono text-xl font-bold text-white">
                      {githubStats.followers}
                    </p>
                    <p className="text-[11px] text-[#9CA3AF]">Followers</p>
                  </div>
                  <div className="rounded-xl border border-[#1F2937] bg-[#050505]/70 p-3 text-center">
                    <UserCheck className="mx-auto h-4 w-4 text-[#818CF8]" aria-hidden="true" />
                    <p className="mt-1.5 font-mono text-xl font-bold text-white">
                      {githubStats.following}
                    </p>
                    <p className="text-[11px] text-[#9CA3AF]">Following</p>
                  </div>
                </div>

                <a
                  href={profile.socialLinks.gitHub || githubStats.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-[#6366F1]/40 bg-[#312E81]/30 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:border-[#818CF8] hover:bg-[#6366F1]/30"
                >
                  <GitHubIcon className="h-4 w-4" />
                  View GitHub Profile
                  <ExternalLink className="h-3.5 w-3.5 text-[#818CF8]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
