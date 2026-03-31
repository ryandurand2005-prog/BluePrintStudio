import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const tiers = [
  {
    name: 'Starter',
    buildFee: '£350 – £500',
    monthly: '£45 – £60/mo',
    features: [
      'Single-page website',
      'Contact form',
      'Google Maps embed',
      'Mobile responsive',
      'Basic SEO setup',
      'Fast hosting included',
    ],
    cta: 'Get Started',
    popular: false,
    color: 'from-slate-800/60 to-slate-900/60',
  },
  {
    name: 'Standard',
    buildFee: '£500 – £800',
    monthly: '£70 – £100/mo',
    features: [
      'Multi-section website',
      'Pre-order / booking form',
      'Weekly specials section',
      'Reviews integration',
      'Mobile-first design',
      'On-page SEO',
      'Monthly content updates',
    ],
    cta: 'Get Started',
    popular: true,
    badge: 'Most Popular',
    color: 'from-blue-900/30 to-slate-900/60',
  },
  {
    name: 'Premium',
    buildFee: '£800 – £1,500',
    monthly: '£100 – £150/mo',
    features: [
      'Full multi-page site',
      'Blog / news section',
      'Online shop',
      'Booking system',
      'Advanced SEO',
      'Analytics dashboard',
      'Priority support',
    ],
    cta: 'Get Started',
    popular: false,
    color: 'from-slate-800/60 to-slate-900/60',
  },
  {
    name: 'Enterprise',
    buildFee: '£1,500 – £3,000',
    monthly: '£150 – £250/mo',
    features: [
      'Custom functionality',
      'Third-party integrations',
      'Custom dashboard',
      'Complex multi-page builds',
      'E-commerce solutions',
      'Dedicated account manager',
      'SLA support',
    ],
    cta: 'Let\'s Talk',
    popular: false,
    color: 'from-slate-800/60 to-slate-900/60',
  },
]

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 mt-0.5">
    <circle cx="8" cy="8" r="7.5" stroke="#2563EB" strokeWidth="1"/>
    <path d="M5 8l2 2 4-4" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

function PricingCard({ tier, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`relative flex flex-col rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 ${
        tier.popular
          ? 'pricing-popular scale-[1.03] z-10'
          : `bg-gradient-to-b ${tier.color} border border-white/8 hover:border-white/20`
      }`}
    >
      {tier.badge && (
        <div className="absolute top-0 left-0 right-0 flex justify-center -translate-y-px">
          <span className="px-4 py-1 bg-[#2563EB] text-white text-xs font-bold rounded-b-lg">
            {tier.badge}
          </span>
        </div>
      )}

      <div className="p-7 pt-8">
        <h3 className={`text-xl font-black mb-1 ${tier.popular ? 'text-[#38BDF8]' : 'text-white'}`}>
          {tier.name}
        </h3>

        {/* Build fee */}
        <div className="mb-4">
          <div className="flex items-baseline gap-1.5 mb-1">
            <span className="text-3xl font-black text-white">{tier.buildFee}</span>
          </div>
          <div className="text-sm text-slate-400">
            <span className="text-[#38BDF8] font-semibold">{tier.monthly}</span>
            {' '}retainer
          </div>
        </div>

        <div className="h-px bg-white/10 mb-5" />

        {/* Features */}
        <ul className="flex flex-col gap-3 mb-7">
          {tier.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-sm text-slate-300">
              <CheckIcon />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <button
          onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
          className={`w-full py-3 rounded-lg font-semibold text-sm transition-all duration-200 ${
            tier.popular
              ? 'bg-[#2563EB] hover:bg-[#3B82F6] text-white hover:shadow-lg hover:shadow-blue-500/30'
              : 'border border-white/20 hover:border-[#2563EB]/60 text-white hover:bg-[#2563EB]/10'
          }`}
          aria-label={`${tier.cta} - ${tier.name} plan`}
        >
          {tier.cta}
        </button>
      </div>
    </motion.div>
  )
}

export default function Pricing() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="pricing" className="section-padding bg-[#0a0f1e] relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2563EB]/30 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-[#38BDF8] font-semibold text-sm tracking-widest uppercase mb-3"
          >
            Pricing
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white mb-4"
          >
            Transparent pricing.{' '}
            <span className="text-gradient">No surprises.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-400 text-lg"
          >
            One-off build fee + a low monthly retainer to keep your site sharp.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 items-start pt-4">
          {tiers.map((tier, i) => (
            <PricingCard key={tier.name} tier={tier} index={i} />
          ))}
        </div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center text-sm text-slate-500 mt-10"
        >
          All prices in GBP.{' '}
          <span className="text-slate-400">ZAR clients welcome — contact us for a quote in Rands.</span>
        </motion.p>
      </div>
    </section>
  )
}
