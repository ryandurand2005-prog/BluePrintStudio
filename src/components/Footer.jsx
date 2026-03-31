import { motion } from 'framer-motion'

const navLinks = [
  { label: 'Work', href: '#portfolio' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
]

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <svg width="34" height="34" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="32" height="32" rx="6" fill="#0F172A" stroke="#2563EB" strokeWidth="1.5"/>
        <path d="M8 8h9a5 5 0 0 1 0 10H8V8z" fill="#2563EB"/>
        <rect x="8" y="8" width="2" height="16" fill="#38BDF8"/>
        <path d="M10 18h9a5 5 0 0 1 0 10" stroke="#38BDF8" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      </svg>
      <span className="text-lg font-black tracking-tight">
        Blue<span className="text-[#38BDF8]">print</span> Studio
      </span>
    </div>
  )
}

const LinkedInIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
)

export default function Footer() {
  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-[#080e1c] border-t border-white/8">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 xl:px-24 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

          {/* Left — Logo + tagline */}
          <div className="flex flex-col gap-3">
            <Logo />
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              We build high-performance websites for ambitious small and medium businesses.
              Clean code, bold design, results that speak for themselves.
            </p>
          </div>

          {/* Middle — Quick nav */}
          <div className="flex flex-col gap-4">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Navigation</p>
            <div className="flex flex-col gap-2.5">
              {navLinks.map(({ label, href }) => (
                <button
                  key={label}
                  onClick={() => scrollTo(href)}
                  className="text-left text-slate-400 hover:text-[#38BDF8] text-sm transition-colors duration-200 w-fit"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Right — Contact */}
          <div className="flex flex-col gap-4">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Contact</p>
            <a
              href="mailto:blueprintstudio@gmail.com"
              className="text-slate-400 hover:text-[#38BDF8] text-sm transition-colors duration-200"
            >
              blueprintstudio@gmail.com
            </a>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-[#38BDF8] transition-colors duration-200"
                aria-label="Blueprint Studio on LinkedIn"
              >
                <LinkedInIcon />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-600 text-xs text-center sm:text-left">
            © 2026 Blueprint Studio. All rights reserved. Built with purpose.
          </p>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
            <span className="text-slate-600 text-xs">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
