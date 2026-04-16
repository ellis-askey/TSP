'use client'

import { motion } from 'framer-motion'

export default function FinalCta() {
  return (
    <section
      id="demo"
      className="relative py-28 lg:py-40 overflow-hidden"
    >
      {/* Background treatment */}
      <div className="absolute inset-0 bg-[#09090B]" />
      <div className="absolute inset-0 bg-cta-glow pointer-events-none" />
      <div className="absolute inset-0 bg-grid-fine opacity-60" />

      {/* Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-600/[0.12] blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] bg-indigo-600/[0.08] blur-[80px] rounded-full pointer-events-none" />

      {/* Subtle border at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-medium mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
          Sales Progressor
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ delay: 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight mb-6"
        >
          Bring structure to the part of the sale{' '}
          <span className="text-gradient-accent">that usually lives in the gaps</span>
        </motion.h2>

        {/* Body */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ delay: 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-lg text-zinc-400 leading-relaxed mb-10 max-w-2xl mx-auto"
        >
          Sales progression is where deals are won, lost, delayed, rescued, and explained. Sales
          Progressor gives that process a proper system — so your team can move faster, communicate
          better, and operate with far more visibility.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ delay: 0.2, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-base rounded-xl transition-all duration-200 shadow-xl shadow-indigo-900/40 hover:shadow-indigo-900/50 hover:-translate-y-0.5 w-full sm:w-auto justify-center"
          >
            Book a demo
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3.5 8h9M8 3.5L12.5 8 8 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 px-8 py-4 border border-white/[0.14] hover:border-white/[0.28] text-zinc-300 hover:text-white font-semibold text-base rounded-xl transition-all duration-200 hover:bg-white/[0.03] w-full sm:w-auto justify-center"
          >
            See pricing
          </a>
        </motion.div>

        {/* Social proof strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-center gap-6 mt-12 pt-8 border-t border-white/[0.06]"
        >
          {[
            'No long-term contract required',
            'Tailored onboarding included',
            'Built for UK property teams',
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7.5l3 3 7-7" stroke="#6366F1" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-sm text-zinc-500">{item}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
