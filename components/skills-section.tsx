'use client'

import { motion } from 'framer-motion'
import resumeData from '@/resume-data.json'

export function SkillsSection() {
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

  const skillCategories = [
    { title: 'Languages', skills: resumeData.skills.languages },
    { title: 'Frontend', skills: resumeData.skills.frontend },
    { title: 'Backend & APIs', skills: resumeData.skills.backend },
    { title: 'Databases', skills: resumeData.skills.databases },
    { title: 'Tools & Frameworks', skills: resumeData.skills.tools },
  ]

  return (
    <section id="skills" className="py-20 md:py-32 px-4 md:px-8 lg:px-12 relative">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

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
              Technical Skills
            </span>
          </h2>
          <p className="text-slate-400 text-lg">Expertise across modern web technologies</p>
        </motion.div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative bg-slate-900/40 backdrop-blur rounded-lg p-6 border border-slate-800 group-hover:border-indigo-500/50 transition-all duration-300 h-full">
                <h3 className="text-lg font-bold text-indigo-400 mb-4 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-indigo-400" />
                  {category.title}
                </h3>

                <div className="space-y-2">
                  {category.skills.map((skill, skillIdx) => (
                    <motion.div
                      key={skillIdx}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: skillIdx * 0.05 }}
                      viewport={{ once: true }}
                      className="group/skill"
                    >
                      <div className="flex items-center gap-2 p-2 rounded hover:bg-indigo-500/10 transition-colors">
                        <div className="w-1.5 h-1.5 rounded-full bg-purple-400 flex-shrink-0 group-hover/skill:scale-150 transition-transform" />
                        <span className="text-sm text-slate-300">{skill}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Full tech stack summary */}
        <motion.div
          variants={itemVariants}
          className="mt-12 group relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative bg-slate-900/30 backdrop-blur rounded-lg p-6 md:p-8 border border-slate-800 group-hover:border-indigo-500/50 transition-all">
            <h3 className="text-lg font-bold text-indigo-400 mb-4">Full Stack Proficiency</h3>
            <p className="text-slate-300 leading-relaxed">
              Proficient in modern frontend frameworks (React, Next.js), UI libraries (TailwindCSS, Material UI, shadcn/ui), state management (Redux, React Context), and backend development with Node.js/Express. Experienced with REST APIs, real-time technologies (Socket.IO), and database solutions. Skilled at translating designs into pixel-perfect, responsive interfaces with optimization and SEO best practices.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
