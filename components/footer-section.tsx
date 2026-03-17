'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Linkedin, Github, ExternalLink } from 'lucide-react'
import resumeData from '@/resume-data.json'

export function FooterSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: resumeData.basics.email,
      href: `mailto:${resumeData.basics.email}`,
    },
    {
      icon: Phone,
      label: 'Phone',
      value: resumeData.basics.phone,
      href: `tel:${resumeData.basics.phone}`,
    },
    {
      icon: MapPin,
      label: 'Location',
      value: resumeData.basics.location,
      href: '#',
    },
  ]

  const socialLinks = [
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: '#',
      color: 'text-blue-400',
    },
    {
      icon: Github,
      label: 'GitHub',
      href: '#',
      color: 'text-slate-300',
    },
  ]

  return (
    <footer className="relative py-20 md:py-32 px-4 md:px-8 lg:px-12 border-t border-slate-800">
      {/* Background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        className="max-w-5xl mx-auto relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {/* Main CTA */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Let's Connect
            </span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Open to exciting opportunities and collaborations. Feel free to reach out!
          </p>
        </motion.div>

        {/* Contact methods */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
        >
          {contactMethods.map((method, idx) => {
            const Icon = method.icon
            return (
              <a
                key={idx}
                href={method.href}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative bg-slate-900/40 backdrop-blur rounded-lg p-6 border border-slate-800 group-hover:border-indigo-500/50 transition-all duration-300 h-full flex flex-col items-center justify-center text-center">
                  <Icon className="w-8 h-8 text-indigo-400 mb-3 group-hover:scale-110 transition-transform" />
                  <p className="text-sm text-slate-500 mb-2">{method.label}</p>
                  <p className="text-slate-300 font-semibold text-sm break-all">
                    {method.value}
                  </p>
                </div>
              </a>
            )
          })}
        </motion.div>

        {/* Social links */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center gap-4 mb-16"
        >
          {socialLinks.map((link, idx) => {
            const Icon = link.icon
            return (
              <a
                key={idx}
                href={link.href}
                className="group relative"
                aria-label={link.label}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative bg-slate-900/40 backdrop-blur rounded-lg p-4 border border-slate-800 group-hover:border-indigo-500/50 transition-all duration-300">
                  <Icon className={`w-6 h-6 ${link.color} group-hover:scale-110 transition-transform`} />
                </div>
              </a>
            )
          })}
        </motion.div>

        {/* Call to action button */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <a
            href={`mailto:${resumeData.basics.email}`}
            className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:shadow-lg hover:shadow-indigo-500/50 transition-all duration-300 group"
          >
            Start a Conversation
            <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-slate-600 to-transparent mb-8" />

        {/* Bottom info */}
        <motion.div
          variants={itemVariants}
          className="text-center space-y-4"
        >
          <p className="text-slate-400 text-sm">
            © 2025 Dipak Pawar. All rights reserved.
          </p>
          <p className="text-slate-500 text-xs">
            Software Engineer • Frontend Developer • Full Stack Developer
          </p>
          <div className="flex flex-wrap justify-center gap-2 text-xs">
            {['React', 'Next.js', 'TypeScript', 'TailwindCSS', 'Node.js'].map((tech) => (
              <span
                key={tech}
                className="px-2 py-1 rounded bg-slate-900/50 border border-slate-800 text-slate-400"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </footer>
  )
}
