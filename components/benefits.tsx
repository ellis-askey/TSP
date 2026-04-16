'use client'

import { motion } from 'framer-motion'

const benefits = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.3" />
        <path d="M10 6v4.5l3 2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
    title: 'Stop relying on memory',
    body: 'When dozens of files are moving at once, memory is not a system. Sales Progressor keeps each transaction structured and visible.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M4 15l4-5 3 3 2.5-3 4 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M2 6h4M2 10h2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
    title: 'Reduce manual chasing',
    body: 'Outstanding actions, next due dates, and reminders help you focus on what actually needs attention rather than checking everything repeatedly.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M3 6h14a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H7l-4 2.5V7a1 1 0 0 1 1-1z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M7 10h6M7 13h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    title: 'Keep clients better informed',
    body: 'Give buyers and sellers clearer updates without starting from scratch every time or digging back through old messages.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="2" y="5" width="16" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
        <path d="M6 5V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v1" stroke="currentColor" strokeWidth="1.3" />
        <path d="M7 11h1.5M11 11h2M7 14h2M11 14h1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    title: 'See where files are really stuck',
    body: 'Draft contracts, searches, enquiries, mortgage offers, signed paperwork, deposit transfers — see what is holding the transaction back.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M3 15l4-6 3 4 2-3 5 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="16" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    ),
    title: 'Forecast likely exchanges',
    body: 'Get a clearer month by month view of what is likely to exchange so agents are not working blind.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 2a8 8 0 1 0 0 16A8 8 0 0 0 10 2z" stroke="currentColor" strokeWidth="1.3" />
        <path d="M10 6v4l3 2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M6.5 16.5l1-2M13.5 16.5l-1-2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    title: 'Create consistency across the business',
    body: 'Whether one person is progressing 20 files or a team is managing hundreds, the process becomes more repeatable and easier to oversee.',
  },
]

export default function Benefits() {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[500px] h-[400px] bg-indigo-600/[0.05] blur-[100px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            Less admin. Less silence. Better visibility.
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {benefits.map((benefit, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="group bg-[#111114] border border-white/[0.07] rounded-2xl p-6 hover:border-white/[0.12] hover:bg-[#141418] transition-all duration-200 cursor-default"
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4 group-hover:bg-indigo-500/15 transition-colors">
                {benefit.icon}
              </div>
              <h3 className="text-[15px] font-semibold text-zinc-100 mb-2 leading-snug">
                {benefit.title}
              </h3>
              <p className="text-sm text-zinc-500 leading-relaxed">{benefit.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
