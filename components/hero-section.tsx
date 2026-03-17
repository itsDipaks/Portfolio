'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export function HeroSection() {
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
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 md:px-8 lg:px-12 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        className="max-w-4xl text-center z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Name */}
        <motion.h1 variants={itemVariants} className="mb-4">
          <span className="text-5xl md:text-7xl lg:text-8xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent leading-tight">
            Dipak Pawar
          </span>
        </motion.h1>

        {/* Title */}
        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-slate-300 mb-6"
        >
          Software Engineer & Frontend Developer
        </motion.p>

        {/* Summary */}
        <motion.p
          variants={itemVariants}
          className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto mb-8 leading-relaxed"
        >
          Building responsive, high-performance web applications with React, Next.js, and modern UI frameworks. 2+ years of experience delivering pixel-perfect UIs and scalable solutions.
        </motion.p>

        {/* Key metrics */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 py-8"
        >
          {[
            { label: 'Projects Completed', value: '10+' },
            { label: 'Years Experience', value: '2+' },
            { label: 'Active Users (GiveX)', value: '1,000+' },
            { label: 'Code Optimization', value: '25%' },
          ].map((metric) => (
            <div
              key={metric.label}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative bg-slate-900/50 backdrop-blur rounded-lg p-4 border border-slate-800 group-hover:border-indigo-500/50 transition-colors">
                <p className="text-2xl md:text-3xl font-bold text-indigo-400">{metric.value}</p>
                <p className="text-xs text-slate-400 mt-2">{metric.label}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
          <button
            onClick={() => scrollToSection('experience')}
            className="group relative px-8 py-3 rounded-lg font-semibold overflow-hidden transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300 group-hover:scale-110" />
            <div className="relative flex items-center justify-center gap-2 text-white">
              View Experience
              <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </div>
          </button>

          <Link href="/resume" className="w-full sm:w-auto">
            <button className="w-full px-8 py-3 rounded-lg font-semibold border border-indigo-500/50 text-indigo-400 hover:bg-indigo-500/10 transition-colors duration-300 flex items-center justify-center gap-2">
              <Download className="w-4 h-4" />
              Download Resume
            </button>
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-12"
        >
          <div className="flex justify-center">
            <div className="w-6 h-10 border border-slate-600 rounded-full flex items-start justify-center p-2">
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1 h-2 bg-slate-400 rounded-full"
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
