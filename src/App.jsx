import { useState, useEffect, Suspense, lazy } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Portfolio from './components/Portfolio'
import Services from './components/Services'
import Pricing from './components/Pricing'
import Process from './components/Process'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

function LoadingScreen({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 1800)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0F172A]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center gap-6"
      >
        {/* Logo */}
        <div className="flex items-center gap-2">
          <svg width="44" height="44" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="32" height="32" rx="6" fill="#0F172A" stroke="#2563EB" strokeWidth="1.5"/>
            <path d="M8 8h9a5 5 0 0 1 0 10H8V8z" fill="#2563EB"/>
            <rect x="8" y="8" width="2" height="16" fill="#38BDF8"/>
            <path d="M10 18h9a5 5 0 0 1 0 10" stroke="#38BDF8" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
          </svg>
          <span className="text-2xl font-black tracking-tight">
            Blue<span className="text-[#38BDF8]">print</span> Studio
          </span>
        </div>

        {/* Tagline */}
        <p className="text-slate-400 text-sm tracking-widest uppercase">
          Websites that mean business.
        </p>

        {/* Loading dots */}
        <div className="flex gap-2 mt-4">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-[#2563EB]"
              animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                delay: i * 0.2,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Navbar />
          <main>
            <Hero />
            <About />
            <Portfolio />
            <Services />
            <Pricing />
            <Process />
            <Testimonials />
            <Contact />
          </main>
          <Footer />

          {/* Sticky Get Free Quote button */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2, duration: 0.5 }}
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-white font-semibold text-sm shadow-lg shadow-blue-500/40 hover:shadow-blue-500/60 hover:-translate-y-0.5 transition-all duration-200"
            aria-label="Get a free quote"
          >
            <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse" />
            Get Free Quote
          </motion.button>
        </motion.div>
      )}
    </>
  )
}
