'use client'

import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  opacity: number
  targetOpacity: number
}

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const animationFrameRef = useRef<number>()
  const timeRef = useRef<number>(0)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {
      // Static gradient fallback for reduced motion
      if (canvasRef.current) {
        const ctx = canvasRef.current.getContext('2d')
        if (ctx) {
          const gradient = ctx.createLinearGradient(0, 0, 0, canvasRef.current.height)
          gradient.addColorStop(0, '#0f172a')
          gradient.addColorStop(0.5, '#1a2951')
          gradient.addColorStop(1, '#0f172a')
          ctx.fillStyle = gradient
          ctx.fillRect(0, 0, canvasRef.current.width, canvasRef.current.height)
        }
      }
      return
    }

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    const setCanvasSize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    setCanvasSize()

    // Initialize particles
    const isMobile = window.innerWidth < 768
    const particleCount = isMobile ? 30 : 60

    const initializeParticles = () => {
      particlesRef.current = []
      for (let i = 0; i < particleCount; i++) {
        particlesRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          radius: Math.random() * 1.5 + 0.5,
          opacity: Math.random() * 0.4 + 0.1,
          targetOpacity: Math.random() * 0.4 + 0.1,
        })
      }
    }
    initializeParticles()

    // Animation loop
    const animate = () => {
      timeRef.current++

      // Create gradient background
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height)
      gradient.addColorStop(0, '#0f172a')
      gradient.addColorStop(0.3, '#1a2f5a')
      gradient.addColorStop(0.7, '#1a2951')
      gradient.addColorStop(1, '#0f172a')

      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Add subtle mesh gradient overlay
      const meshGradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
      meshGradient.addColorStop(0, 'rgba(99, 102, 241, 0.03)')
      meshGradient.addColorStop(0.5, 'rgba(34, 197, 94, 0.02)')
      meshGradient.addColorStop(1, 'rgba(99, 102, 241, 0.03)')

      ctx.fillStyle = meshGradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Update and draw particles
      particlesRef.current.forEach((particle, idx) => {
        // Update position
        particle.x += particle.vx
        particle.y += particle.vy

        // Wrap around screen
        if (particle.x < 0) particle.x = canvas.width
        if (particle.x > canvas.width) particle.x = 0
        if (particle.y < 0) particle.y = canvas.height
        if (particle.y > canvas.height) particle.y = 0

        // Smooth opacity transitions
        particle.opacity += (particle.targetOpacity - particle.opacity) * 0.02

        // Occasionally change target opacity
        if (Math.random() < 0.002) {
          particle.targetOpacity = Math.random() * 0.4 + 0.1
        }

        // Draw particle with glow
        ctx.fillStyle = `rgba(99, 102, 241, ${particle.opacity})`
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        ctx.fill()

        // Draw subtle glow around particle
        ctx.strokeStyle = `rgba(99, 102, 241, ${particle.opacity * 0.3})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.radius + 3, 0, Math.PI * 2)
        ctx.stroke()

        // Draw connecting lines to nearby particles
        particlesRef.current.forEach((otherParticle, otherIdx) => {
          if (idx >= otherIdx) return

          const dx = particle.x - otherParticle.x
          const dy = particle.y - otherParticle.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 150) {
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.1 * (1 - distance / 150)})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(particle.x, particle.y)
            ctx.lineTo(otherParticle.x, otherParticle.y)
            ctx.stroke()
          }
        })
      })

      // Animated grid lines
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.05)'
      ctx.lineWidth = 1
      const gridSize = 100
      const offset = (timeRef.current * 0.1) % gridSize

      for (let i = -gridSize; i < canvas.width + gridSize; i += gridSize) {
        ctx.beginPath()
        ctx.moveTo(i + offset, 0)
        ctx.lineTo(i + offset, canvas.height)
        ctx.stroke()
      }

      animationFrameRef.current = requestAnimationFrame(animate)
    }

    animate()

    // Handle window resize
    const handleResize = () => {
      setCanvasSize()
      if (window.innerWidth < 768) {
        // Reinitialize with fewer particles on mobile
        initializeParticles()
      }
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10"
      style={{ pointerEvents: 'none' }}
    />
  )
}
