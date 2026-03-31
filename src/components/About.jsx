import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const cards = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="24" height="18" rx="3" stroke="#38BDF8" strokeWidth="1.8"/>
        <path d="M2 8h24" stroke="#38BDF8" strokeWidth="1.8"/>
        <circle cx="6" cy="5" r="1" fill="#EF4444"/>
        <circle cx="10" cy="5" r="1" fill="#F59E0B"/>
        <circle cx="14" cy="5" r="1" fill="#22C55E"/>
        <path d="M8 13h12M8 16h8" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M14 20v4M10 24h8" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Demo-First Approach',
    description:
      'We build your demo before we even talk price. You see the finished product before you commit to anything. No risk, no guesswork — just results.',
    delay: 0.1,
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 3L4 8v6c0 5.5 4.3 10.7 10 12 5.7-1.3 10-6.5 10-12V8L14 3z" stroke="#38BDF8" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M9 14l3 3 7-7" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Built to Convert',
    description:
      'Every site is engineered to turn visitors into customers — fast load times, mobile-first, and clear calls to action that drive real results.',
    delay: 0.2,
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="14" cy="14" r="11" stroke="#38BDF8" strokeWidth="1.8"/>
        <path d="M14 8v6l4 2" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M6 20c1.5-1.5 4-2 8-2s6.5.5 8 2" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Ongoing Partnership',
    description:
      "We don't disappear after launch. Monthly retainers keep your site fresh, updated, and working hard every day — so you never have to think about it.",
    delay: 0.3,
  },
]

function FeatureCard({ icon, title, description, delay }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className="flex flex-col gap-5 p-8 rounded-2xl glass border border-white/8 hover:border-[#2563EB]/40 transition-all duration-300 hover:-translate-y-1 group"
    >
      <div className="w-14 h-14 rounded-xl bg-[#2563EB]/10 border border-[#2563EB]/20 flex items-center justify-center group-hover:bg-[#2563EB]/20 transition-colors duration-300">
        {icon}
      </div>
      <div>
        <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
        <p className="text-slate-400 leading-relaxed text-[0.95rem]">{description}</p>
      </div>
    </motion.div>
  )
}

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="section-padding bg-[#0F172A] relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-transparent via-[#2563EB]/40 to-transparent" />

      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div ref={ref} className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-[#38BDF8] font-semibold text-sm tracking-widest uppercase mb-3"
          >
            Why Blueprint Studio
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white leading-tight"
          >
            We build websites that work{' '}
            <span className="text-gradient">as hard as you do.</span>
          </motion.h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <FeatureCard key={card.title} {...card} />
          ))}
        </div>
      </div>
    </section>
  )
}
