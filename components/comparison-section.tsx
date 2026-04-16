'use client'

import { motion } from 'framer-motion'

const rows = [
  {
    manual: 'Progress lives across inboxes, spreadsheets, memory, and notes',
    system: 'Progress is structured in one live system',
  },
  {
    manual: 'Chasing is reactive — files go quiet until someone remembers',
    system: 'Reminders and due dates surface what needs action',
  },
  {
    manual: 'Updates are rewritten from scratch each time',
    system: 'Communication becomes faster and more consistent',
  },
  {
    manual: 'Agents have limited visibility across the pipeline',
    system: 'Pipeline position and likely exchanges are much clearer',
  },
  {
    manual: 'Files go quiet too easily between parties',
    system: 'Follow up becomes a structured part of the workflow',
  },
  {
    manual: 'Forecasting depends on feel and experience',
    system: 'Forecasting is grounded in live file progress',
  },
]

export default function ComparisonSection() {
  return (
    <section className="py-24 lg:py-32 border-y border-white/[0.05] bg-white/[0.015]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            Manual progression vs a structured system
          </h2>
        </motion.div>

        {/* Column headers */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ delay: 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-[1fr_auto_1fr] gap-4 mb-4 px-2"
        >
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center flex-shrink-0">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2.5 2.5l7 7M9.5 2.5l-7 7" stroke="#71717A" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </div>
            <span className="text-sm font-semibold text-zinc-500">Manual process</span>
          </div>
          <div className="w-px" />
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center flex-shrink-0">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 6.5l2.5 2.5 5.5-6" stroke="#818CF8" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="text-sm font-semibold text-indigo-400">Sales Progressor</span>
          </div>
        </motion.div>

        {/* Rows */}
        <div className="space-y-3">
          {rows.map((row, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: i * 0.07, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-2 sm:gap-4 items-stretch"
            >
              {/* Manual */}
              <div className="flex items-start gap-3 bg-[#111114] border border-white/[0.06] rounded-xl px-5 py-4 hover:border-white/[0.09] transition-colors">
                <svg
                  className="w-4 h-4 text-zinc-600 mt-0.5 flex-shrink-0"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                </svg>
                <span className="text-sm text-zinc-500 leading-relaxed">{row.manual}</span>
              </div>

              {/* Divider arrow */}
              <div className="hidden sm:flex items-center justify-center text-zinc-700">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              {/* System */}
              <div className="flex items-start gap-3 bg-indigo-500/[0.05] border border-indigo-500/[0.15] rounded-xl px-5 py-4 hover:bg-indigo-500/[0.07] hover:border-indigo-500/[0.25] transition-all">
                <svg
                  className="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path d="M2.5 8.5l3.5 3.5 7.5-8.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-sm text-zinc-300 leading-relaxed">{row.system}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
