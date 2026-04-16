'use client'

import { motion } from 'framer-motion'

const steps = [
  {
    number: '01',
    title: 'Track the file properly',
    body: 'Capture progress through milestones, completions, blockers, and next due dates so every transaction has a clear position.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="2" y="2" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.4" />
        <path d="M6 11.5l3 3 7-7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    detail: (
      <div className="mt-5 space-y-2">
        {[
          { label: 'Draft Contract Received', done: true },
          { label: 'Searches Ordered', done: true },
          { label: 'Enquiries Raised', active: true },
          { label: 'Mortgage Offer Issued', done: false },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-2.5 py-1.5 border-b border-white/[0.04] last:border-0">
            <div
              className={`w-4 h-4 rounded flex items-center justify-center flex-shrink-0 ${
                item.done
                  ? 'bg-indigo-500/20 border border-indigo-500/40'
                  : item.active
                  ? 'bg-amber-400/15 border border-amber-400/40'
                  : 'bg-white/[0.03] border border-white/[0.08]'
              }`}
            >
              {item.done && (
                <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                  <path d="M1 4l2 2 4-4" stroke="#818CF8" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
              {item.active && <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />}
            </div>
            <span
              className={`text-xs ${
                item.done ? 'text-zinc-500' : item.active ? 'text-zinc-200 font-medium' : 'text-zinc-600'
              }`}
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>
    ),
  },
  {
    number: '02',
    title: 'Let the system surface what matters',
    body: 'Use reminders, due dates, and workflow logic to highlight what needs chasing, what is time sensitive, and what is holding the file back.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M11 3v2M11 17v2M3 11H5M17 11h2M5.64 5.64l1.42 1.42M14.94 14.94l1.42 1.42M5.64 16.36l1.42-1.42M14.94 7.06l1.42-1.42" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="11" cy="11" r="4" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
    detail: (
      <div className="mt-5 space-y-2">
        {[
          { label: 'Chase: Vendor solicitor (4 days)', priority: 'high' },
          { label: 'Due: Mortgage update today', priority: 'medium' },
          { label: 'Reminder: Contract review Friday', priority: 'low' },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-2.5 py-1.5 border-b border-white/[0.04] last:border-0">
            <span
              className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                item.priority === 'high'
                  ? 'bg-amber-400'
                  : item.priority === 'medium'
                  ? 'bg-indigo-400'
                  : 'bg-zinc-600'
              }`}
            />
            <span className="text-xs text-zinc-400">{item.label}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    number: '03',
    title: 'Communicate with clarity',
    body: 'Generate better updates, keep notes in one place, and give agents and clients a much clearer picture of what is happening.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M4 5h14a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H8l-4 3V6a1 1 0 0 1 1-1z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M8 9h6M8 12h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    detail: (
      <div className="mt-5">
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-lg p-3">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-medium">
              Client Update
            </span>
            <span className="text-[10px] text-zinc-600">To: Vendor</span>
          </div>
          <p className="text-[11px] text-zinc-500 leading-relaxed">
            Searches are complete. Enquiries have been raised and we are awaiting the solicitor's
            responses. We will update you as soon as there is movement...
          </p>
        </div>
      </div>
    ),
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-white/[0.015] border-y border-white/[0.05]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            How Sales Progressor works
          </h2>
          <p className="text-lg text-zinc-400 max-w-xl mx-auto">
            A structured workflow for moving transactions forward
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Connector line (desktop only) */}
          <div
            className="hidden lg:block absolute top-[3.25rem] left-[calc(33.33%+1.5rem)] right-[calc(33.33%+1.5rem)] h-px bg-gradient-to-r from-indigo-500/30 via-indigo-500/20 to-indigo-500/30"
            aria-hidden
          />

          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="bg-[#111114] border border-white/[0.07] rounded-2xl p-6 h-full hover:border-white/[0.11] transition-colors">
                {/* Number + icon */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 flex-shrink-0">
                    {step.icon}
                  </div>
                  <span className="text-2xl font-bold text-white/[0.07] font-mono tracking-tight">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-zinc-100 mb-2">{step.title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{step.body}</p>
                {step.detail}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
