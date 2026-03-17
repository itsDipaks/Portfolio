'use client'

import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import resumeData from '@/resume-data.json'

export function ProjectsSection() {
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

  return (
    <section id="projects" className="py-20 md:py-32 px-4 md:px-8 lg:px-12 relative">
      {/* Background elements */}
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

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
              Featured Projects
            </span>
          </h2>
          <p className="text-slate-400 text-lg">Showcasing scalable solutions and high-impact deliverables</p>
        </motion.div>

        {/* Projects grid */}
        <div className="space-y-6">
          {resumeData.projects.map((project, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative bg-slate-900/40 backdrop-blur rounded-lg p-8 border border-slate-800 group-hover:border-indigo-500/50 transition-all duration-300">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Project info */}
                  <div className="md:col-span-2">
                    <h3 className="text-2xl md:text-3xl font-bold text-indigo-400 mb-3">
                      {project.name}
                    </h3>
                    <p className="text-slate-300 leading-relaxed mb-6">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-slate-400 mb-3">Technology Stack</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, tIdx) => (
                          <Badge
                            key={tIdx}
                            variant="secondary"
                            className="bg-indigo-500/20 text-indigo-300 border-indigo-500/30 hover:bg-indigo-500/30"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Metrics sidebar */}
                  <div className="space-y-4">
                    <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
                      <p className="text-xs text-slate-500 mb-1">Active Users</p>
                      <p className="text-2xl font-bold text-indigo-400">
                        {project.metrics.activeUsers}
                      </p>
                    </div>
                    <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
                      <p className="text-xs text-slate-500 mb-2">Key Features</p>
                      <ul className="space-y-1 text-xs text-slate-400">
                        {project.metrics.features.split(', ').map((feature, fIdx) => (
                          <li key={fIdx} className="flex gap-2">
                            <span className="text-indigo-400 flex-shrink-0">→</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional context */}
        <motion.div
          variants={itemVariants}
          className="mt-12 group relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative bg-slate-900/30 backdrop-blur rounded-lg p-6 md:p-8 border border-slate-800 group-hover:border-indigo-500/50 transition-all">
            <h3 className="text-lg font-bold text-indigo-400 mb-4">Beyond Featured Projects</h3>
            <p className="text-slate-300 leading-relaxed mb-4">
              In addition to GiveX India, I have successfully completed 10+ projects across various domains. This includes 3 projects where I led the team, managing client communication, requirement gathering, and ensuring on-time delivery. Each project showcases my ability to translate design prototypes into responsive, user-friendly components while optimizing performance and reducing load times through lazy loading and memoization.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              {[
                { label: 'Total Projects', value: '10+' },
                { label: 'As Lead', value: '3' },
                { label: 'On-Time Delivery', value: '100%' },
                { label: 'Team Size Managed', value: 'Full Stack' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-lg font-bold text-indigo-400">{stat.value}</p>
                  <p className="text-xs text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
