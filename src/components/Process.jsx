import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const steps = [
  {
    number: '01',
    icon: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
        <circle cx="13" cy="13" r="11" stroke="#38BDF8" strokeWidth="1.8"/>
        <path d="M13 7v6l4 2" stroke="#2563EB" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M7 18c1.2-1.2 3.2-2 6-2s4.8.8 6 2" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'We Find Your Fit',
    description: 'You tell us about your business — or we find you through research. Either way, we understand your goals before we touch a single pixel.',
  },
  {
    number: '02',
    icon: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
        <rect x="3" y="4" width="20" height="14" rx="2" stroke="#38BDF8" strokeWidth="1.8"/>
        <path d="M3 9h20" stroke="#38BDF8" strokeWidth="1.5"/>
        <path d="M13 18v4M9 22h8" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M8 13h5M8 16h3" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'We Build First',
    description: 'We build your full demo before we ask for a penny. You see your real site — with your name, logo, and content — before committing.',
  },
  {
    number: '03',
    icon: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
        <path d="M4 18L8 6l5 10 3-5 4 7" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="20" cy="7" r="3.5" stroke="#2563EB" strokeWidth="1.8"/>
        <path d="M18.5 7l1 1 2-2" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'You Review',
    description: 'We walk you through the demo together. You give feedback, suggest changes, and we refine until every detail is exactly right.',
  },
  {
    number: '04',
    icon: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
        <path d="M13 3L3 7v8c0 6 4.5 11.5 10 13 5.5-1.5 10-7 10-13V7L13 3z" stroke="#38BDF8" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M9 13l3 3 6-6" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'We Go Live',
    description: 'Your site launches on fast, reliable hosting within days. We handle the domain, DNS, SSL — everything. You just show up to the launch.',
  },
  {
    number: '05',
    icon: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
        <circle cx="13" cy="13" r="10" stroke="#38BDF8" strokeWidth="1.8"/>
        <path d="M5 9c2-1.5 5-2.5 8-2.5s6 1 8 2.5" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M5 17c2 1.5 5 2.5 8 2.5s6-1 8-2.5" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M13 3v20M3 13h20" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" opacity="0.3"/>
      </svg>
    ),
    title: 'We Keep It Fresh',
    description: 'Your monthly retainer means your site is always up to date — content, security patches, new features. Set and forget.',
  },
]

function StepCard({ step, index, total }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className="relative flex flex-col items-center text-center px-2"
    >
      {/* Connector line (desktop) */}
      {index < total - 1 && (
        <div className="hidden lg:block absolute top-8 left-[calc(50%+42px)] right-0 h-px bg-gradient-to-r from-[#2563EB]/40 to-transparent" />
      )}

      {/* Icon circle */}
      <div className="relative mb-5">
        <div className="w-16 h-16 rounded-2xl bg-[#1E293B] border border-[#2563EB]/30 flex items-center justify-center hover:border-[#2563EB]/70 hover:bg-[#2563EB]/10 transition-all duration-300">
          {step.icon}
        </div>
        <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#2563EB] flex items-center justify-center">
          <span className="text-[9px] font-black text-white">{step.number}</span>
        </div>
      </div>

      <h3 className="font-bold text-white text-sm mb-2">{step.title}</h3>
      <p className="text-slate-400 text-xs leading-relaxed max-w-[160px]">{step.description}</p>
    </motion.div>
  )
}

function MobileStep({ step, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex items-start gap-6"
    >
      <div className="relative shrink-0">
        <div className="w-16 h-16 rounded-2xl bg-[#1E293B] border border-[#2563EB]/30 flex items-center justify-center">
          {step.icon}
        </div>
        <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#2563EB] flex items-center justify-center">
          <span className="text-[9px] font-black text-white">{step.number}</span>
        </div>
      </div>
      <div className="pt-2">
        <h3 className="font-bold text-white text-base mb-1">{step.title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
      </div>
    </motion.div>
  )
}

export default function Process() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="process" className="section-padding bg-[#0F172A] relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2563EB]/30 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-[#38BDF8] font-semibold text-sm tracking-widest uppercase mb-3"
          >
            Our Process
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white"
          >
            How it <span className="text-gradient">works.</span>
          </motion.h2>
        </div>

        {/* Desktop: horizontal timeline */}
        <div className="hidden lg:grid grid-cols-5 gap-0 relative">
          {steps.map((step, i) => (
            <StepCard key={step.number} step={step} index={i} total={steps.length} />
          ))}
        </div>

        {/* Mobile/tablet: vertical list */}
        <div className="lg:hidden flex flex-col gap-8 relative pl-4">
          <div className="absolute left-12 top-0 bottom-0 w-px bg-gradient-to-b from-[#2563EB]/40 via-[#2563EB]/20 to-transparent" />
          {steps.map((step, i) => (
            <MobileStep key={step.number} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
