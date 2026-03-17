'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const sections = [
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'awards', label: 'Awards' },
  { id: 'education', label: 'Education' },
]

export function ScrollSpy() {
  const [activeSection, setActiveSection] = useState('')
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll progress
      const winScroll = document.documentElement.scrollTop
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight
      const progress = (winScroll / height) * 100
      setScrollProgress(progress)

      // Find active section
      let currentSection = ''
      for (const section of sections) {
        const element = document.getElementById(section.id)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= window.innerHeight / 2) {
            currentSection = section.id
          }
        }
      }
      setActiveSection(currentSection)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 z-40 origin-left"
        style={{ scaleX: scrollProgress / 100 }}
      />

      {/* Navigation dots */}
      <motion.div
        className="fixed right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-8 z-40"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        {sections.map((section) => (
          <motion.button
            key={section.id}
            onClick={() => scrollToSection(section.id)}
            className="group relative flex items-center gap-4"
            whileHover={{ x: -10 }}
          >
            <motion.div
              className={`w-3 h-3 rounded-full transition-all ${
                activeSection === section.id
                  ? 'bg-indigo-400 shadow-lg shadow-indigo-500/50'
                  : 'bg-slate-600'
              }`}
              whileHover={{ scale: 1.3 }}
            />
            <motion.span
              className="text-sm font-semibold text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap"
              initial={{ opacity: 0, x: 10 }}
              whileHover={{ opacity: 1, x: 0 }}
            >
              {section.label}
            </motion.span>
          </motion.button>
        ))}
      </motion.div>

      {/* Mobile progress indicator */}
      <motion.div
        className="fixed bottom-8 left-8 lg:hidden z-40"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        <div className="text-xs text-slate-400 font-semibold">
          {Math.round(scrollProgress)}%
        </div>
      </motion.div>
    </>
  )
}
