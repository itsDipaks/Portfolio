'use client'

import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { SplashScreen } from '@/components/splash-screen'
import { AnimatedBackground } from '@/components/animated-background'
import { HeroSection } from '@/components/hero-section'
import { ExperienceSection } from '@/components/experience-section'
import { SkillsSection } from '@/components/skills-section'
import { ProjectsSection } from '@/components/projects-section'
import { AwardsSection } from '@/components/awards-section'
import { EducationSection } from '@/components/education-section'
import { FooterSection } from '@/components/footer-section'
import { ScrollSpy } from '@/components/scroll-spy'

export default function Home() {
  const [showSplash, setShowSplash] = useState(true)

  useEffect(() => {
    // Check if user has already seen splash screen (optional)
    const hasSeenSplash = sessionStorage.getItem('has-seen-splash')
    if (hasSeenSplash) {
      setShowSplash(false)
    }
  }, [])

  const handleSplashComplete = () => {
    setShowSplash(false)
    sessionStorage.setItem('has-seen-splash', 'true')
  }

  return (
    <main className="relative bg-slate-950 text-slate-50 min-h-screen overflow-x-hidden">
      <AnimatedBackground />
      <ScrollSpy />

      <AnimatePresence mode="wait">
        {showSplash ? (
          <SplashScreen key="splash" onComplete={handleSplashComplete} />
        ) : (
          <div key="content" className="relative z-1">
            <HeroSection />
            <ExperienceSection />
            <SkillsSection />
            <ProjectsSection />
            <AwardsSection />
            <EducationSection />
            <FooterSection />
          </div>
        )}
      </AnimatePresence>
    </main>
  )
}
