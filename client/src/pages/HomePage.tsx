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
      <Navbar />

      <main>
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
