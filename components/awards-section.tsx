'use client'

import { motion } from 'framer-motion'
import { Award, Trophy } from 'lucide-react'
import resumeData from '@/resume-data.json'

export function AwardsSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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

  return (
    <section id="awards" className="py-20 md:py-32 px-4 md:px-8 lg:px-12 relative">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        className="max-w-5xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {/* Section title */}
        <motion.div variants={itemVariants} className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Awards & Recognition
            </span>
          </h2>
          <p className="text-slate-400 text-lg">Recognized for performance and excellence</p>
        </motion.div>

        {/* Awards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {resumeData.awards.map((award, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="group relative"
              whileHover={{ y: -5 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative bg-slate-900/40 backdrop-blur rounded-lg p-6 md:p-8 border border-slate-800 group-hover:border-indigo-500/50 transition-all duration-300 h-full flex flex-col">
                <div className="flex items-start gap-4 mb-4">
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="flex-shrink-0"
                  >
                    <Trophy className="w-8 h-8 text-yellow-400" />
                  </motion.div>
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold text-indigo-400 mb-1">
                      {award.title}
                    </h3>
                    <p className="text-sm text-purple-400 font-semibold">
                      {award.issuer}
                    </p>
                  </div>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed flex-grow">
                  {award.description}
                </p>

                <div className="mt-4 pt-4 border-t border-slate-700">
                  <p className="text-xs text-slate-500 flex items-center gap-2">
                    <Award className="w-3 h-3" />
                    Achievement Unlocked
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Recognition summary */}
        <motion.div
          variants={itemVariants}
          className="mt-12 group relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative bg-slate-900/30 backdrop-blur rounded-lg p-6 md:p-8 border border-slate-800 group-hover:border-indigo-500/50 transition-all">
            <div className="flex items-start gap-4">
              <Trophy className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-bold text-indigo-400 mb-3">Recognition Details</h3>
                <ul className="space-y-2 text-slate-300 text-sm">
                  <li className="flex gap-3">
                    <span className="text-indigo-400 flex-shrink-0">✓</span>
                    <span>Appreciation Award from Equitysoft Technology for performance and contribution to successful project deliveries</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-indigo-400 flex-shrink-0">✓</span>
                    <span>Team Recognition from EquitySoft Technology for successful contribution to GiveX India project launch</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-indigo-400 flex-shrink-0">✓</span>
                    <span>Achieved key client satisfaction and technical excellence on enterprise-scale projects</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Impact metrics */}
        <motion.div
          variants={itemVariants}
          className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { label: 'Awards Received', value: '2' },
            { label: 'Client Satisfaction', value: 'High' },
            { label: 'Projects Recognized', value: '3+' },
            { label: 'Team Leadership', value: '✓' },
          ].map((metric) => (
            <div key={metric.label} className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative bg-slate-900/50 backdrop-blur rounded-lg p-4 border border-slate-800 group-hover:border-indigo-500/50 transition-colors text-center">
                <p className="text-lg font-bold text-indigo-400">{metric.value}</p>
                <p className="text-xs text-slate-500 mt-1">{metric.label}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
