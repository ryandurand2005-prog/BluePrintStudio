import { useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const projects = [
  {
    name: 'Nexus Legal Group',
    domain: 'nexuslegal.com',
    category: 'Law Firm',
    description: 'A commanding online presence for a multi-partner law firm. Built for trust, clarity, and lead generation.',
    gradient: 'from-[#0F172A] to-[#1E293B]',
    accentColor: '#94A3B8',
    tagColor: 'bg-slate-600/40 text-slate-300',
    lines: ['#94A3B8', '#CBD5E1', '#64748B'],
  },
  {
    name: 'Orion Realty Co.',
    domain: 'orionrealty.co',
    category: 'Real Estate',
    gradient: 'from-[#1E3A5F] to-[#2D1B69]',
    accentColor: '#60A5FA',
    description: 'Property listing platform with interactive map search and agent profiles.',
    tagColor: 'bg-blue-600/30 text-blue-300',
    lines: ['#60A5FA', '#818CF8', '#3B82F6'],
  },
  {
    name: 'Verde Organics',
    domain: 'verdeorganics.io',
    category: 'E-Commerce',
    gradient: 'from-[#052e16] to-[#0f4c3a]',
    accentColor: '#4ADE80',
    description: 'Full Shopify store build for an organic skincare brand — custom theme, mobile-first, high-conversion.',
    tagColor: 'bg-green-600/30 text-green-300',
    lines: ['#4ADE80', '#34D399', '#86EFAC'],
  },
  {
    name: 'Ember Dining',
    domain: 'emberdining.com',
    category: 'Restaurant',
    gradient: 'from-[#431407] to-[#7C2D12]',
    accentColor: '#FB923C',
    description: 'Atmospheric restaurant site with online reservations, seasonal menu, and event bookings.',
    tagColor: 'bg-orange-600/30 text-orange-300',
    lines: ['#FB923C', '#F97316', '#FED7AA'],
  },
  {
    name: 'Vantage Capital',
    domain: 'vantagecap.io',
    category: 'Finance',
    gradient: 'from-[#1e1b4b] to-[#312e81]',
    accentColor: '#A78BFA',
    description: 'Sleek investor-facing site for a boutique VC firm. Polished and built to instil confidence.',
    tagColor: 'bg-purple-600/30 text-purple-300',
    lines: ['#A78BFA', '#818CF8', '#C4B5FD'],
  },
  {
    name: 'PulseHealth',
    domain: 'pulsehealth.app',
    category: 'Healthcare',
    gradient: 'from-[#0c1f4a] to-[#1d4ed8]',
    accentColor: '#38BDF8',
    description: 'Patient-friendly healthcare portal with online booking and doctor profiles.',
    tagColor: 'bg-sky-600/30 text-sky-300',
    lines: ['#38BDF8', '#7DD3FC', '#0EA5E9'],
  },
]

function BrowserMockup({ gradient, accentColor, lines, name }) {
  return (
    <div className={`rounded-t-xl overflow-hidden bg-gradient-to-br ${gradient} border border-white/10`}>
      {/* Browser chrome */}
      <div className="flex items-center gap-1.5 px-4 py-3 bg-black/20 border-b border-white/10">
        <div className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#22C55E]" />
        <div className="flex-1 mx-3 h-4 rounded bg-white/10 flex items-center px-2">
          <div className="flex items-center gap-1">
            <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
              <path d="M1 4h6M4 1v6" stroke={accentColor} strokeWidth="1.2" strokeLinecap="round" opacity="0.6"/>
            </svg>
            <span className="text-[8px] text-white/40 font-mono">{projects.find(p => p.accentColor === accentColor)?.domain || ''}</span>
          </div>
        </div>
      </div>

      {/* Screen content */}
      <div className="h-36 p-4 flex flex-col gap-2.5 relative overflow-hidden">
        {/* Simulated header */}
        <div className="flex items-center justify-between">
          <div className="h-3 rounded w-20" style={{ backgroundColor: `${accentColor}40` }} />
          <div className="flex gap-1.5">
            {[1,2,3,4].map(i => (
              <div key={i} className="h-2.5 w-8 rounded" style={{ backgroundColor: `${accentColor}20` }} />
            ))}
          </div>
        </div>
        {/* Hero block */}
        <div className="flex-1 rounded-lg flex flex-col justify-center gap-1.5 px-3" style={{ backgroundColor: `${accentColor}08` }}>
          {lines.map((color, i) => (
            <div
              key={i}
              className="rounded"
              style={{
                height: i === 0 ? '7px' : i === 1 ? '5px' : '5px',
                width: i === 0 ? '65%' : i === 1 ? '50%' : '40%',
                backgroundColor: `${color}60`,
              }}
            />
          ))}
          <div className="mt-1 flex gap-2">
            <div className="h-5 w-14 rounded" style={{ backgroundColor: `${accentColor}50` }} />
            <div className="h-5 w-12 rounded border" style={{ borderColor: `${accentColor}30` }} />
          </div>
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ project, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rounded-2xl overflow-hidden border border-white/8 hover:border-white/20 transition-all duration-300 cursor-pointer group"
      style={{
        boxShadow: hovered ? '0 20px 60px rgba(0,0,0,0.5)' : '0 4px 20px rgba(0,0,0,0.2)',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        background: 'rgba(15,23,42,0.8)',
      }}
    >
      <BrowserMockup {...project} />
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-bold text-white text-base group-hover:text-[#38BDF8] transition-colors">
              {project.name}
            </h3>
            <span className="text-xs text-slate-500 font-mono">{project.domain}</span>
          </div>
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${project.tagColor}`}>
            {project.category}
          </span>
        </div>
        <p className="text-slate-400 text-sm leading-relaxed">{project.description}</p>
      </div>
    </motion.div>
  )
}

export default function Portfolio() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="portfolio" className="section-padding bg-[#0a0f1e] relative">
      {/* Top border accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2563EB]/30 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-[#38BDF8] font-semibold text-sm tracking-widest uppercase mb-3"
          >
            Our Work
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white mb-4"
          >
            Built to impress.{' '}
            <span className="text-gradient">Designed to convert.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-400 text-lg"
          >
            A selection of recent projects across industries.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
