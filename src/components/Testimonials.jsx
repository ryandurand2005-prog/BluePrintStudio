import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'

const testimonials = [
  {
    quote:
      "Blueprint Studio built our site before we even agreed to anything. We saw our own name and logo on a real website — we were sold instantly. The whole team was blown away.",
    name: 'James M.',
    business: "O'Farrell's Butchers",
    location: 'London',
    initials: 'JM',
    color: 'from-blue-600 to-blue-800',
  },
  {
    quote:
      "The site went live in less than a week and we had three new online orders in the first two days. Best money we've spent on our business, full stop.",
    name: 'Sofia R.',
    business: 'Verde Organics',
    location: 'Manchester',
    initials: 'SR',
    color: 'from-green-600 to-green-800',
  },
  {
    quote:
      "Professional, fast, and the monthly updates mean I never have to think about it. Exactly what a small business needs — someone who actually cares.",
    name: 'David K.',
    business: 'Ember Dining',
    location: 'Birmingham',
    initials: 'DK',
    color: 'from-orange-600 to-orange-800',
  },
]

function Stars() {
  return (
    <div className="flex gap-0.5" aria-label="5 star rating">
      {[1,2,3,4,5].map((s) => (
        <svg key={s} width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path
            d="M9 1.5l2.06 4.17L16 6.54l-3.5 3.41.83 4.82L9 12.44l-4.33 2.33.83-4.82L2 6.54l4.94-.87L9 1.5z"
            fill="#F59E0B"
          />
        </svg>
      ))}
    </div>
  )
}

function TestimonialCard({ testimonial, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="flex flex-col gap-5 p-8 rounded-2xl glass border border-white/8 hover:border-white/15 transition-all duration-300 hover:-translate-y-1"
    >
      <Stars />

      <blockquote className="text-slate-300 text-[0.95rem] leading-relaxed flex-1">
        "{testimonial.quote}"
      </blockquote>

      <div className="flex items-center gap-4 pt-4 border-t border-white/10">
        <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center shrink-0`}>
          <span className="text-white font-bold text-sm">{testimonial.initials}</span>
        </div>
        <div>
          <p className="text-white font-semibold text-sm">{testimonial.name}</p>
          <p className="text-slate-500 text-xs">
            {testimonial.business} · {testimonial.location}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeIndex, setActiveIndex] = useState(0)

  // Auto-advance on mobile carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="testimonials" className="section-padding bg-[#0a0f1e] relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2563EB]/30 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="text-[#38BDF8] font-semibold text-sm tracking-widest uppercase mb-3"
          >
            Testimonials
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white"
          >
            What our clients <span className="text-gradient">say.</span>
          </motion.h2>
        </div>

        {/* Desktop: grid */}
        <div className="hidden md:grid grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} testimonial={t} index={i} />
          ))}
        </div>

        {/* Mobile: carousel */}
        <div className="md:hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
            >
              <TestimonialCard testimonial={testimonials[activeIndex]} index={0} />
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  i === activeIndex ? 'bg-[#2563EB] w-5' : 'bg-white/20'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
