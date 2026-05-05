import { useRef, Suspense, lazy } from 'react'
import { motion, useInView } from 'framer-motion'

const MeshWave = lazy(() => import('../three/MeshWave'))

const services = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="3" y="5" width="26" height="18" rx="2" stroke="#38BDF8" strokeWidth="1.8"/>
        <path d="M3 11h26" stroke="#38BDF8" strokeWidth="1.5"/>
        <path d="M16 23v4M11 27h10" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M9 16h8M9 19h5" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Starter Website',
    price: 'from £350',
    badge: null,
    description: 'Single-page site, contact form, Google Maps embed. Perfect for businesses starting their online journey.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="3" y="5" width="26" height="18" rx="2" stroke="#2563EB" strokeWidth="1.8"/>
        <path d="M3 11h26" stroke="#2563EB" strokeWidth="1.5"/>
        <path d="M16 23v4M11 27h10" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M9 15h14M9 18h10M9 21h7" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="24" cy="21" r="3" stroke="#38BDF8" strokeWidth="1.5"/>
        <path d="M26.5 23.5L29 26" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Standard Website',
    price: 'from £500',
    badge: '⭐ Most Popular',
    description: 'Multi-section site, pre-order or booking form, weekly specials, reviews section. The sweet spot for growing businesses.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 3L4 9v7c0 7 5.3 13.5 12 15 6.7-1.5 12-8 12-15V9L16 3z" stroke="#38BDF8" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M10 16l4 4 8-8" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Premium Website',
    price: 'from £800',
    badge: null,
    description: 'Full multi-page site, blog/news section, online shop, booking system. For brands ready to dominate online.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="3" y="3" width="12" height="12" rx="2" stroke="#38BDF8" strokeWidth="1.8"/>
        <rect x="17" y="3" width="12" height="12" rx="2" stroke="#38BDF8" strokeWidth="1.8"/>
        <rect x="3" y="17" width="12" height="12" rx="2" stroke="#2563EB" strokeWidth="1.8"/>
        <rect x="17" y="17" width="12" height="12" rx="2" stroke="#2563EB" strokeWidth="1.8"/>
        <path d="M9 9h4M23 9h2M23 23h4M9 23v2" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Enterprise',
    price: 'from £1,500',
    badge: null,
    description: 'Custom functionality, third-party integrations, dashboards, and complex multi-page builds for serious operations.',
  },
]

function ServiceCard({ service, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const isPopular = !!service.badge

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`relative flex flex-col gap-5 p-8 rounded-2xl transition-all duration-300 hover:-translate-y-1 group ${
        isPopular
          ? 'pricing-popular'
          : 'bg-[#1E293B]/60 border border-white/8 hover:border-[#2563EB]/40'
      }`}
    >
      {service.badge && (
        <div className="absolute -top-3.5 left-6">
          <span className="px-3 py-1 rounded-full bg-[#2563EB] text-white text-xs font-bold">
            {service.badge}
          </span>
        </div>
      )}

      <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
        isPopular ? 'bg-[#2563EB]/20' : 'bg-[#2563EB]/10'
      }`}>
        {service.icon}
      </div>

      <div className="flex-1">
        <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed">{service.description}</p>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-white/10">
        <span className={`text-2xl font-black ${isPopular ? 'text-[#38BDF8]' : 'text-white'}`}>
          {service.price}
        </span>
        <button
          onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
            isPopular
              ? 'bg-[#2563EB] hover:bg-[#3B82F6] text-white'
              : 'border border-white/20 hover:border-[#2563EB]/60 text-slate-300 hover:text-white hover:bg-[#2563EB]/10'
          }`}
          aria-label={`Enquire about ${service.title}`}
        >
          Enquire
        </button>
      </div>
    </motion.div>
  )
}

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="services" className="relative section-padding overflow-hidden">
      {/* Dark background */}
      <div className="absolute inset-0 bg-[#0F172A]" />

      {/* 3D mesh wave background */}
      <div className="absolute inset-0 opacity-100 pointer-events-none">
        <Suspense fallback={null}>
          <MeshWave />
        </Suspense>
      </div>

      {/* Top gradient fade */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#0a0f1e] to-transparent pointer-events-none z-10" />
      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0f1e] to-transparent pointer-events-none z-10" />

      <div className="relative z-20 max-w-7xl mx-auto">
        <div ref={ref} className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-[#38BDF8] font-semibold text-sm tracking-widest uppercase mb-3"
          >
            Services
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white"
          >
            Everything you need,{' '}
            <span className="text-gradient">nothing you don't.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
