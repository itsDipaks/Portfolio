'use client'

import { motion } from 'framer-motion'
import { Download, ArrowLeft, Printer } from 'lucide-react'
import Link from 'next/link'
import resumeData from '@/resume-data.json'
import { AnimatedBackground } from '@/components/animated-background'

export default function ResumePage() {
  const handlePrint = () => {
    window.print()
  }

  const handleDownload = () => {
    // Create a simple text-based resume download
    const resumeText = generateResumeText()
    const element = document.createElement('a')
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(resumeText))
    element.setAttribute('download', 'Dipak_Pawar_Resume.txt')
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <main className="relative bg-slate-950 text-slate-50 min-h-screen overflow-x-hidden">
      <AnimatedBackground />

      {/* Header with navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="max-w-4xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-slate-400 hover:text-indigo-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </Link>
          <div className="flex gap-3">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border border-slate-700 text-slate-300 hover:border-indigo-500/50 hover:text-indigo-400 transition-colors"
            >
              <Printer className="w-4 h-4" />
              Print
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:shadow-lg hover:shadow-indigo-500/50 transition-all"
            >
              <Download className="w-4 h-4" />
              Download
            </button>
          </div>
        </div>
      </header>

      {/* Resume content */}
      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-4 md:px-8 py-12 md:py-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="bg-slate-900/50 backdrop-blur rounded-lg border border-slate-800 p-8 md:p-12 space-y-8 print:border-0 print:bg-white print:text-black">
          {/* Header */}
          <div className="text-center space-y-2 pb-6 border-b border-slate-700 print:border-black">
            <h1 className="text-4xl md:text-5xl font-bold text-indigo-400 print:text-black">
              {resumeData.basics.name}
            </h1>
            <p className="text-xl text-slate-300 print:text-gray-800">
              {resumeData.basics.title}
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-400 print:text-gray-700">
              <span>{resumeData.basics.email}</span>
              <span>•</span>
              <span>{resumeData.basics.phone}</span>
              <span>•</span>
              <span>{resumeData.basics.location}</span>
            </div>
          </div>

          {/* Summary */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-indigo-400 print:text-black">PROFESSIONAL SUMMARY</h2>
            <p className="text-slate-300 leading-relaxed print:text-gray-900">
              {resumeData.basics.summary}
            </p>
          </div>

          {/* Experience */}
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-indigo-400 print:text-black">EXPERIENCE</h2>
            {resumeData.experience.map((job, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-slate-100 print:text-black">{job.position}</h3>
                    <p className="text-slate-400 print:text-gray-700">{job.company}, {job.location}</p>
                  </div>
                  <p className="text-sm text-slate-500 print:text-gray-600 whitespace-nowrap ml-4">
                    {job.startDate} – {job.endDate}
                  </p>
                </div>
                <ul className="space-y-1 ml-4">
                  {job.highlights.map((highlight, hIdx) => (
                    <li key={hIdx} className="text-sm text-slate-300 print:text-gray-900 flex gap-3">
                      <span className="text-indigo-400 flex-shrink-0 print:text-black">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Education */}
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-indigo-400 print:text-black">EDUCATION</h2>
            {resumeData.education.map((edu, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-slate-100 print:text-black">{edu.studyType}</h3>
                    <p className="text-slate-400 print:text-gray-700">{edu.institution}</p>
                  </div>
                  {edu.startDate && edu.endDate && (
                    <p className="text-sm text-slate-500 print:text-gray-600 whitespace-nowrap ml-4">
                      {edu.startDate} – {edu.endDate}
                    </p>
                  )}
                </div>
                {edu.location && (
                  <p className="text-sm text-slate-400 print:text-gray-700">{edu.location}</p>
                )}
              </div>
            ))}
          </div>

          {/* Skills */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-indigo-400 print:text-black">TECHNICAL SKILLS</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(resumeData.skills).map(([category, skills]) => (
                <div key={category}>
                  <p className="font-semibold text-slate-300 print:text-gray-900 capitalize mb-2">
                    {category}:
                  </p>
                  <p className="text-sm text-slate-400 print:text-gray-700">
                    {Array.isArray(skills) ? skills.join(', ') : skills}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-indigo-400 print:text-black">PROJECTS</h2>
            {resumeData.projects.map((project, idx) => (
              <div key={idx} className="space-y-2">
                <h3 className="font-bold text-slate-100 print:text-black">{project.name}</h3>
                <p className="text-sm text-slate-300 print:text-gray-900 leading-relaxed">
                  {project.description}
                </p>
                <div className="text-sm">
                  <p className="text-slate-400 print:text-gray-700 font-semibold">
                    Technologies: {project.technologies.join(', ')}
                  </p>
                  <p className="text-slate-400 print:text-gray-700">
                    Active Users: {project.metrics.activeUsers}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Awards */}
          {resumeData.awards.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-indigo-400 print:text-black">AWARDS & RECOGNITION</h2>
              <ul className="space-y-3">
                {resumeData.awards.map((award, idx) => (
                  <li key={idx} className="text-sm">
                    <p className="font-semibold text-slate-100 print:text-black">{award.title}</p>
                    <p className="text-slate-400 print:text-gray-700">{award.issuer}</p>
                    <p className="text-slate-400 print:text-gray-700">{award.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </motion.div>

      {/* Print styles */}
      <style>{`
        @media print {
          body {
            background: white;
            color: black;
          }
          header {
            display: none;
          }
          main {
            background: white;
          }
        }
      `}</style>
    </main>
  )
}

function generateResumeText() {
  let text = `${resumeData.basics.name}
${resumeData.basics.title}

Contact Information:
Email: ${resumeData.basics.email}
Phone: ${resumeData.basics.phone}
Location: ${resumeData.basics.location}

PROFESSIONAL SUMMARY
${resumeData.basics.summary}

EXPERIENCE
`

  resumeData.experience.forEach((job) => {
    text += `
${job.position}
${job.company}, ${job.location}
${job.startDate} – ${job.endDate}

`
    job.highlights.forEach((highlight) => {
      text += `• ${highlight}\n`
    })
  })

  text += `
EDUCATION
`

  resumeData.education.forEach((edu) => {
    text += `
${edu.studyType}
${edu.institution}
${edu.location || ''}
${edu.startDate || ''} – ${edu.endDate || ''}
`
  })

  text += `
TECHNICAL SKILLS
`

  Object.entries(resumeData.skills).forEach(([category, skills]) => {
    text += `
${category.toUpperCase()}: ${Array.isArray(skills) ? skills.join(', ') : skills}\n`
  })

  text += `
PROJECTS
`

  resumeData.projects.forEach((project) => {
    text += `
${project.name}
${project.description}
Technologies: ${project.technologies.join(', ')}
Active Users: ${project.metrics.activeUsers}
`
  })

  if (resumeData.awards.length > 0) {
    text += `
AWARDS & RECOGNITION
`
    resumeData.awards.forEach((award) => {
      text += `
${award.title}
${award.issuer}
${award.description}
`
    })
  }

  return text
}
