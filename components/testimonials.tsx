'use client'

import { motion } from 'framer-motion'

const testimonials = [
  {
    quote:
      'It gives us a proper structure behind the chasing. You can see where each file stands, what is outstanding, and what needs attention without piecing it together manually.',
    name: 'Director',
    role: 'Independent Estate Agency',
  },
  {
    quote:
      'The biggest shift is visibility. Instead of relying on memory or scattered notes, the whole pipeline feels clearer and easier to manage.',
    name: 'Sales Progression Lead',
    role: 'Residential Sales Team',
  },
  {
    quote:
      'Clients get better updates, the team works more consistently, and we have a much better sense of what is actually likely to exchange.',
    name: 'Agency Owner',
    role: 'Multi-branch Estate Agency',
  },
]

function StarRating() {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 13 13" fill="none">
          <path
            d="M6.5 1.5L7.6 4.7H11L8.2 6.6l1.1 3.2L6.5 8l-2.8 1.8 1.1-3.2L2 4.7h3.4z"
            fill="#6366F1"
            stroke="#6366F1"
            strokeWidth="0.5"
            strokeLinejoin="round"
          />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute top-0 left-1/3 w-[400px] h-[300px] bg-indigo-600/[0.06] blur-[80px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            Used by people who understand the pressure
          </h2>
          <p className="text-lg text-zinc-400 max-w-xl mx-auto">
            From independent agencies to growing teams, Sales Progressor is built for the realities
            of residential sales progression.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="group relative bg-[#111114] border border-white/[0.07] rounded-2xl p-7 hover:border-white/[0.12] hover:bg-[#141418] transition-all duration-200 cursor-default flex flex-col"
            >
              {/* Large quote mark */}
              <div
                className="absolute top-5 right-6 text-6xl font-serif text-white/[0.04] leading-none select-none"
                aria-hidden
              >
                &ldquo;
              </div>

              <div className="mb-4">
                <StarRating />
              </div>

              <blockquote className="flex-1 text-[15px] text-zinc-300 leading-relaxed mb-6">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <div className="pt-5 border-t border-white/[0.06] flex items-center gap-3">
                {/* Avatar placeholder */}
                <div className="w-9 h-9 rounded-full bg-indigo-500/15 border border-indigo-500/25 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-semibold text-indigo-400">
                    {t.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-zinc-200">{t.name}</p>
                  <p className="text-xs text-zinc-600">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
