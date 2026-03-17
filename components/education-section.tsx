'use client'

import { motion } from 'framer-motion'
import { BookOpen, GraduationCap } from 'lucide-react'
import resumeData from '@/resume-data.json'

export function EducationSection() {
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
    <section id="education" className="py-20 md:py-32 px-4 md:px-8 lg:px-12 relative">
      {/* Background elements */}
      <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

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
              Education
            </span>
          </h2>
          <p className="text-slate-400 text-lg">Academic background and professional development</p>
        </motion.div>

        {/* Education timeline */}
        <div className="space-y-6">
          {resumeData.education.map((edu, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative bg-slate-900/40 backdrop-blur rounded-lg p-6 md:p-8 border border-slate-800 group-hover:border-indigo-500/50 transition-all duration-300">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="w-12 h-12 rounded-lg bg-indigo-500/20 border border-indigo-500/50 flex items-center justify-center"
                    >
                      {idx === 0 ? (
                        <BookOpen className="w-6 h-6 text-indigo-400" />
                      ) : (
                        <GraduationCap className="w-6 h-6 text-indigo-400" />
                      )}
                    </motion.div>
                  </div>

                  <div className="flex-grow">
                    <h3 className="text-xl md:text-2xl font-bold text-indigo-400 mb-1">
                      {edu.studyType}
                    </h3>
                    <p className="text-slate-300 font-semibold mb-2">
                      {edu.institution}
                    </p>

                    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                      {edu.location && (
                        <p className="text-sm text-slate-500">
                          📍 {edu.location}
                        </p>
                      )}
                      {(edu.startDate || edu.endDate) && (
                        <p className="text-sm text-slate-500">
                          {edu.startDate && edu.endDate ? `${edu.startDate} – ${edu.endDate}` : 'In Progress'}
                        </p>
                      )}
                    </div>

                    {/* Education highlights */}
                    {idx === 0 && (
                      <div className="mt-4 pt-4 border-t border-slate-700">
                        <p className="text-xs text-slate-500 mb-2 font-semibold">Key Focus Areas</p>
                        <div className="flex flex-wrap gap-2">
                          {['Full Stack Development', 'React & Next.js', 'Modern Web Technologies'].map((skill) => (
                            <span
                              key={skill}
                              className="text-xs px-2 py-1 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {idx === 1 && (
                      <div className="mt-4 pt-4 border-t border-slate-700">
                        <p className="text-xs text-slate-500 mb-2 font-semibold">Qualification</p>
                        <div className="flex flex-wrap gap-2">
                          {['Bachelor of Engineering', 'Mechanical Engineering', 'Strong Foundation'].map((item) => (
                            <span
                              key={item}
                              className="text-xs px-2 py-1 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {idx === 2 && (
                      <div className="mt-4 pt-4 border-t border-slate-700">
                        <p className="text-xs text-slate-500 mb-2 font-semibold">Qualification</p>
                        <div className="flex flex-wrap gap-2">
                          {['Diploma in Mechanical Engineering', 'Technical Foundation'].map((item) => (
                            <span
                              key={item}
                              className="text-xs px-2 py-1 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Learning journey summary */}
        <motion.div
          variants={itemVariants}
          className="mt-12 group relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative bg-slate-900/30 backdrop-blur rounded-lg p-6 md:p-8 border border-slate-800 group-hover:border-indigo-500/50 transition-all">
            <h3 className="text-lg font-bold text-indigo-400 mb-4">Learning Journey</h3>
            <p className="text-slate-300 leading-relaxed mb-4">
              My education began with a strong foundation in Mechanical Engineering (Diploma from Amrutvahini Polytechnic and BE from Guru Gobind Singh College of Engineering), providing analytical and problem-solving skills. I then pivoted to Full Stack Web Development through Masai School's intensive program, combining my technical foundation with modern web technologies. This diverse background enables me to approach web development with a systems-thinking mindset while staying current with latest frameworks and best practices.
            </p>
            <div className="grid grid-cols-3 gap-4 mt-6">
              {[
                { label: 'Years of Education', value: '9+' },
                { label: 'Institutions', value: '3' },
                { label: 'Specializations', value: '2' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-xl font-bold text-indigo-400">{stat.value}</p>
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
