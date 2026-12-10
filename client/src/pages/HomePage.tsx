import { Database, RefreshCw } from 'lucide-react'
import { useEffect, useState } from 'react'
import { AboutSection } from '../components/AboutSection'
import { ContactSection } from '../components/ContactSection'
import { ExperienceSection } from '../components/ExperienceSection'
import { Footer } from '../components/Footer'
import { HeroSection } from '../components/HeroSection'
import { LearningSection } from '../components/LearningSection'
import { Navbar } from '../components/Navbar'
import { ProjectsSection } from '../components/ProjectsSection'
import { SkillsSection } from '../components/SkillsSection'
import { portfolioApi } from '../services/portfolioApi'
import type { PortfolioAggregate } from '../types/portfolio'

export function HomePage() {
  const [portfolio, setPortfolio] = useState<PortfolioAggregate | null>(null)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    portfolioApi
      .getPortfolio()
      .then((data) => {
        if (!active) return
        setPortfolio(data)
        setLoadError(null)
      })
      .catch(() => {
        if (!active) return
        setLoadError(
          'Could not reach the .NET 10 / PostgreSQL backend API. Make sure the server is running.'
        )
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const handleRetry = async () => {
    setLoading(true)
    setLoadError(null)
    try {
      const data = await portfolioApi.getPortfolio()
      setPortfolio(data)
    } catch {
      setLoadError(
        'Could not reach the .NET 10 / PostgreSQL backend API. Make sure the server is running.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#050505] text-[#E5E7EB]">
      <Navbar />

      <main>
        {loading ? (
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-7">
                <div className="h-7 w-60 animate-pulse rounded-full bg-[#111827]" />
                <div className="h-14 w-80 animate-pulse rounded-xl bg-[#111827] sm:w-96" />
                <div className="h-6 w-72 animate-pulse rounded-lg bg-[#111827]" />
                <div className="h-20 w-full max-w-xl animate-pulse rounded-xl bg-[#111827]" />
                <div className="flex gap-3">
                  <div className="h-12 w-40 animate-pulse rounded-xl bg-[#111827]" />
                  <div className="h-12 w-36 animate-pulse rounded-xl bg-[#111827]" />
                </div>
              </div>
              <div className="mx-auto w-full max-w-md lg:col-span-5">
                <div className="h-80 w-full animate-pulse rounded-3xl bg-[#111827]" />
              </div>
            </div>
          </div>
        ) : loadError || !portfolio ? (
          <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 text-center">
            <div className="wolf-surface rounded-2xl p-8 backdrop-blur-md">
              <Database className="mx-auto h-10 w-10 text-[#6366F1]" aria-hidden="true" />
              <h1 className="mt-4 font-display text-xl font-bold text-white">
                Database Connection Unavailable
              </h1>
              <p className="mt-2 text-sm text-[#9CA3AF]">
                {loadError || 'Unable to load portfolio data from PostgreSQL.'}
              </p>
              <button
                type="button"
                onClick={() => void handleRetry()}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#6366F1] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#818CF8]"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                Retry Connection
              </button>
            </div>
          </div>
        ) : (
          <>
            <HeroSection profile={portfolio.profile} experiences={portfolio.experiences} />
            <AboutSection profile={portfolio.profile} />
            <ExperienceSection experiences={portfolio.experiences} />
            <ProjectsSection projects={portfolio.featuredProjects} />
            <SkillsSection skillCategories={portfolio.skillCategories} />
            <LearningSection items={portfolio.learningJourney} />
            <ContactSection profile={portfolio.profile} />
          </>
        )}
      </main>

      {portfolio && <Footer profile={portfolio.profile} />}
    </div>
  )
}
