import { useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const perks = [
  {
    icon: '⚡',
    title: 'Response within 24 hours',
    sub: 'We\'ll get back to you the same or next business day.',
  },
  {
    icon: '💬',
    title: 'Free 30-minute discovery call',
    sub: 'Talk through your project with no commitment.',
  },
  {
    icon: '📐',
    title: 'Custom quote — no cookie-cutter packages',
    sub: 'Priced for your exact needs, not a one-size-fits-all deal.',
  },
  {
    icon: '🔒',
    title: 'Your idea stays confidential',
    sub: 'We take privacy and discretion seriously.',
  },
]

const inputClass =
  'w-full bg-[#1E293B]/80 border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-[#2563EB]/70 focus:bg-[#1E293B] transition-all duration-200'

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    projectType: '',
    budget: '',
    message: '',
  })

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', form)
    setSubmitted(true)
  }

  return (
    <section id="contact" className="section-padding bg-[#0F172A] relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2563EB]/30 to-transparent" />

      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2/3 h-64 bg-[#2563EB]/05 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left side */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              className="text-[#38BDF8] font-semibold text-sm tracking-widest uppercase mb-3"
            >
              Get in Touch
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-black text-white mb-5 leading-tight"
            >
              Let's build something{' '}
              <span className="text-gradient">great together.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="text-slate-400 text-lg mb-10 leading-relaxed"
            >
              Tell us about your project. We'll get back to you within 24 hours.
            </motion.p>

            {/* Perks */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="flex flex-col gap-5"
            >
              {perks.map((perk) => (
                <div key={perk.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#1E293B] border border-white/10 flex items-center justify-center text-lg shrink-0">
                    {perk.icon}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{perk.title}</p>
                    <p className="text-slate-500 text-xs mt-0.5">{perk.sub}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right side — Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="rounded-2xl glass border border-white/10 p-8"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center text-center py-12 gap-5"
              >
                <div className="w-16 h-16 rounded-full bg-[#2563EB]/20 border border-[#2563EB]/40 flex items-center justify-center">
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                    <path d="M6 14l6 6 10-10" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-black text-white">Message sent!</h3>
                <p className="text-slate-400">We'll be in touch within 24 hours. Talk soon.</p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ firstName:'',lastName:'',email:'',company:'',projectType:'',budget:'',message:'' }) }}
                  className="text-[#38BDF8] text-sm font-semibold hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                {/* Name row */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide">First Name</label>
                    <input
                      name="firstName"
                      value={form.firstName}
                      onChange={handleChange}
                      required
                      placeholder="James"
                      className={inputClass}
                      aria-label="First name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide">Last Name</label>
                    <input
                      name="lastName"
                      value={form.lastName}
                      onChange={handleChange}
                      required
                      placeholder="Smith"
                      className={inputClass}
                      aria-label="Last name"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="james@yourbusiness.com"
                    className={inputClass}
                    aria-label="Email address"
                  />
                </div>

                {/* Company */}
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide">Company / Business Name</label>
                  <input
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Smith & Co."
                    className={inputClass}
                    aria-label="Company or business name"
                  />
                </div>

                {/* Project type + Budget */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide">Project Type</label>
                    <select
                      name="projectType"
                      value={form.projectType}
                      onChange={handleChange}
                      className={`${inputClass} appearance-none`}
                      aria-label="Project type"
                    >
                      <option value="" disabled>Select type</option>
                      <option>New Website</option>
                      <option>Redesign</option>
                      <option>E-Commerce</option>
                      <option>Landing Page</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide">Budget Range</label>
                    <select
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                      className={`${inputClass} appearance-none`}
                      aria-label="Budget range"
                    >
                      <option value="" disabled>Select budget</option>
                      <option>Under £500</option>
                      <option>£500 – £800</option>
                      <option>£800 – £1,500</option>
                      <option>£1,500+</option>
                      <option>Not sure yet</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide">Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="Tell us about your business and what you're looking for..."
                    className={`${inputClass} resize-none`}
                    aria-label="Your message"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-lg bg-[#2563EB] hover:bg-[#3B82F6] text-white font-bold text-base transition-all duration-200 hover:shadow-xl hover:shadow-blue-500/30 flex items-center justify-center gap-2 hover:-translate-y-0.5"
                  aria-label="Send your message"
                >
                  Send Message
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M3 9h12M10 5l5 4-5 4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
