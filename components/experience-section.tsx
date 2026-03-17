'use client'

import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import resumeData from '@/resume-data.json'

export function ExperienceSection() {
  const [expandedIndex, setExpandedIndex] = useState(0)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  const impactHighlights = resumeData.achievements.slice(0, 3)

  return (
    <section id="experience" className="py-20 md:py-32 px-4 md:px-8 lg:px-12 relative">
      {/* Background elements */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        className="max-w-5xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {/* Section title */}
        <motion.div variants={itemVariants} className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Experience & Impact
            </span>
          </h2>
          <p className="text-slate-400 text-lg">Delivering results across multiple roles and projects</p>
        </motion.div>

        {/* Top 3 Impact highlights */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12"
        >
          {impactHighlights.map((achievement, idx) => (
            <div
              key={idx}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative bg-slate-900/50 backdrop-blur rounded-lg p-6 border border-slate-800 group-hover:border-indigo-500/50 transition-all">
                <div className="text-3xl font-bold text-indigo-400 mb-2">🏆</div>
                <p className="text-sm font-semibold text-slate-300 mb-2">{achievement.title}</p>
                <p className="text-xs text-slate-500">{achievement.context}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Experience timeline */}
        <motion.div variants={itemVariants} className="space-y-4">
          {resumeData.experience.map((job, idx) => (
            <div
              key={idx}
              className="group"
            >
              <button
                onClick={() => setExpandedIndex(expandedIndex === idx ? -1 : idx)}
                className="w-full relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative bg-slate-900/30 backdrop-blur rounded-lg border border-slate-800 group-hover:border-indigo-500/50 transition-all p-6 md:p-8">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="text-left">
                      <h3 className="text-xl md:text-2xl font-bold text-indigo-400 mb-1">
                        {job.position}
                      </h3>
                      <p className="text-slate-400 font-medium">{job.company}</p>
                      <p className="text-sm text-slate-500 mt-2">
                        {job.startDate} – {job.endDate} • {job.location}
                      </p>
                    </div>
                    <motion.div
                      animate={{ rotate: expandedIndex === idx ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex-shrink-0"
                    >
                      <ChevronDown className="w-6 h-6 text-indigo-400" />
                    </motion.div>
                  </div>
                </div>
              </button>

              {/* Expanded content */}
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{
                  height: expandedIndex === idx ? 'auto' : 0,
                  opacity: expandedIndex === idx ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="bg-slate-900/20 border-x border-b border-slate-800 rounded-b-lg p-6 md:p-8 space-y-4">
                  {job.highlights.map((highlight, hIdx) => (
                    <motion.div
                      key={hIdx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{
                        opacity: expandedIndex === idx ? 1 : 0,
                        x: expandedIndex === idx ? 0 : -20,
                      }}
                      transition={{ delay: hIdx * 0.05 }}
                      className="flex gap-3"
                    >
                      <div className="flex-shrink-0 mt-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2" />
                      </div>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        {highlight}
                      </p>
                    </motion.div>
                  ))}

                  {/* Key metrics from this role */}
                  {idx === 0 && (
                    <div className="mt-6 pt-6 border-t border-slate-700 grid grid-cols-3 gap-3">
                      {[
                        { label: 'Projects Led', value: '3' },
                        { label: 'Team Size', value: 'Full' },
                        { label: 'Current Role', value: 'Active' },
                      ].map((metric) => (
                        <div key={metric.label} className="text-center">
                          <p className="text-lg font-bold text-indigo-400">{metric.value}</p>
                          <p className="text-xs text-slate-500">{metric.label}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
