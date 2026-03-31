import { useState, useCallback, Suspense, lazy } from 'react'
import { motion } from 'framer-motion'

const HeroScene = lazy(() => import('../three/HeroScene'))

function StatItem({ number, label }) {
  return (
    <div className="flex flex-col">
      <span className="text-2xl font-black text-white">{number}</span>
      <span className="text-xs text-slate-400 font-medium">{label}</span>
    </div>
  )
}

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  const handleMouseMove = useCallback((e) => {
    const { clientX, clientY, currentTarget } = e
    const { width, height, left, top } = currentTarget.getBoundingClientRect()
    setMousePos({
      x: ((clientX - left) / width - 0.5) * 2,
      y: -((clientY - top) / height - 0.5) * 2,
    })
  }, [])

  const scrollToSection = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#0F172A]"
      onMouseMove={handleMouseMove}
    >
      {/* Blueprint grid background */}
      <div className="absolute inset-0 blueprint-grid-bg opacity-40 pointer-events-none" />

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-[#2563EB]/10 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 lg:px-16 w-full pt-24 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left — Text content */}
        <div className="flex flex-col gap-6 lg:gap-8">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-[#2563EB]/30 w-fit"
          >
            <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse" />
            <span className="text-xs font-semibold text-[#38BDF8] tracking-wide uppercase">
              Web Design & Development
            </span>
          </motion.div>

          {/* H1 */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="text-5xl md:text-6xl xl:text-7xl font-black leading-[1.05] tracking-tight"
          >
            Websites that{' '}
            <span className="text-gradient-hero">mean business.</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="text-lg text-slate-300 leading-relaxed max-w-xl font-medium"
          >
            Blueprint Studio builds high-performance websites for ambitious companies.
            Clean code, bold design, and results that speak for themselves.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <button
              onClick={() => scrollToSection('#portfolio')}
              className="px-7 py-3.5 rounded-lg bg-[#2563EB] hover:bg-[#3B82F6] text-white font-semibold text-base transition-all duration-200 hover:shadow-xl hover:shadow-blue-500/30 hover:-translate-y-0.5"
              aria-label="View our work"
            >
              View Our Work
            </button>
            <button
              onClick={() => scrollToSection('#contact')}
              className="px-7 py-3.5 rounded-lg border border-[#2563EB]/60 hover:border-[#38BDF8] text-white font-semibold text-base transition-all duration-200 hover:bg-[#2563EB]/10 hover:-translate-y-0.5"
              aria-label="Get a free quote"
            >
              Get a Free Quote
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="flex items-center gap-8 pt-4 border-t border-white/10"
          >
            <StatItem number="40+" label="Projects Delivered" />
            <div className="w-px h-8 bg-white/10" />
            <StatItem number="98%" label="Client Satisfaction" />
            <div className="w-px h-8 bg-white/10" />
            <StatItem number="5★" label="Average Rating" />
          </motion.div>
        </div>

        {/* Right — 3D Scene */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="relative h-[420px] md:h-[520px] lg:h-[600px] hidden md:block"
        >
          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-16 h-16 rounded-full border-2 border-[#2563EB]/30 border-t-[#2563EB] animate-spin" />
              </div>
            }
          >
            <HeroScene mouseX={mousePos.x} mouseY={mousePos.y} />
          </Suspense>

          {/* Glow underneath */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2/3 h-32 bg-[#2563EB]/15 blur-3xl rounded-full pointer-events-none" />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-slate-500 font-medium tracking-wider uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-8 rounded-full border border-slate-600 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-[#2563EB]" />
        </motion.div>
      </motion.div>
    </section>
  )
}
