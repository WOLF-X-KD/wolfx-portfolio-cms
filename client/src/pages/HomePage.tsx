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
import { loadCachedPortfolio, saveCachedPortfolio } from '../config/fallbackPortfolio'
import { portfolioApi } from '../services/portfolioApi'
import type { PortfolioAggregate } from '../types/portfolio'

export function HomePage() {
  const [portfolio, setPortfolio] = useState<PortfolioAggregate>(() => loadCachedPortfolio())

  useEffect(() => {
    let active = true
    portfolioApi
      .getPortfolio()
      .then((data) => {
        if (!active) return
        setPortfolio(data)
        saveCachedPortfolio(data)
      })
      .catch(() => {
        // Keep rendering cached/fallback portfolio seamlessly when API is warming up or offline
      })
    return () => {
      active = false
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#050505] text-[#E5E7EB]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-[#4F46E5] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar resumeUrl={portfolio.profile.resumeUrl} />

      <main id="main-content" tabIndex={-1} className="outline-none">
        <HeroSection profile={portfolio.profile} experiences={portfolio.experiences} />
        <AboutSection profile={portfolio.profile} />
        <ExperienceSection experiences={portfolio.experiences} />
        <ProjectsSection projects={portfolio.featuredProjects} />
        <SkillsSection skillCategories={portfolio.skillCategories} />
        <LearningSection items={portfolio.learningJourney} />
        <ContactSection profile={portfolio.profile} />
      </main>

      <Footer profile={portfolio.profile} />
    </div>
  )
}
