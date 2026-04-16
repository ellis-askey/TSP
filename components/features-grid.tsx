'use client'

import { motion } from 'framer-motion'

const features = [
  {
    title: 'Milestone tracking',
    body: 'Track each side of the transaction with a clear milestone structure, completion history, and live progress state.',
    preview: (
      <div className="space-y-1.5">
        {[
          { label: 'Solicitors Instructed', done: true },
          { label: 'Draft Contract Received', done: true },
          { label: 'Searches Ordered', done: true },
          { label: 'Enquiries Raised', active: true },
          { label: 'Enquiries Resolved', done: false },
        ].map((m, i) => (
          <div key={i} className="flex items-center gap-2">
            <div
              className={`w-3.5 h-3.5 rounded-sm flex items-center justify-center flex-shrink-0 ${
                m.done
                  ? 'bg-indigo-500/25 border border-indigo-500/40'
                  : m.active
                  ? 'bg-amber-400/15 border border-amber-400/40'
                  : 'bg-white/[0.03] border border-white/[0.1]'
              }`}
            >
              {m.done && (
                <svg width="7" height="7" viewBox="0 0 7 7" fill="none">
                  <path d="M1 3.5l1.5 1.5 3-3" stroke="#818CF8" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
              {m.active && <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />}
            </div>
            <span
              className={`text-[10px] ${
                m.done ? 'text-zinc-600' : m.active ? 'text-zinc-300 font-medium' : 'text-zinc-700'
              }`}
            >
              {m.label}
            </span>
          </div>
        ))}
      </div>
    ),
  },
  {
    title: 'Reminder logic',
    body: 'Trigger reminders from real file events, next due dates, or time sensitive milestones so follow ups do not depend on memory.',
    preview: (
      <div className="space-y-2">
        {[
          { label: 'Vendor solicitor chase', due: 'Overdue · 4 days', color: 'amber' },
          { label: 'Buyer mortgage update', due: 'Due today', color: 'indigo' },
          { label: 'Contract review reminder', due: 'Friday', color: 'zinc' },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-2 py-1 border-b border-white/[0.04] last:border-0">
            <span
              className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                item.color === 'amber'
                  ? 'bg-amber-400'
                  : item.color === 'indigo'
                  ? 'bg-indigo-400'
                  : 'bg-zinc-600'
              }`}
            />
            <div className="flex-1 min-w-0">
              <p className="text-[10px] text-zinc-300 truncate">{item.label}</p>
            </div>
            <span className="text-[9px] text-zinc-600 flex-shrink-0">{item.due}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    title: 'Communication support',
    body: 'Generate better updates, structure notes, and keep the file narrative clearer across clients, agents, and solicitors.',
    preview: (
      <div className="bg-white/[0.02] border border-white/[0.05] rounded-lg p-3">
        <div className="flex items-center gap-1.5 mb-2">
          <span className="text-[9px] px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-medium">
            Client Update
          </span>
          <span className="text-[9px] text-zinc-600">Vendor · 47 Maple Rd</span>
        </div>
        <p className="text-[10px] text-zinc-500 leading-relaxed">
          Searches are complete and enquiries have been raised. Awaiting solicitor responses before
          progressing to exchange discussions...
        </p>
      </div>
    ),
  },
  {
    title: 'Exchange forecasting',
    body: 'See which files are likely to exchange this month, next month, and later based on live progress rather than gut feel alone.',
    preview: (
      <div className="grid grid-cols-3 gap-2">
        {[
          { period: 'This month', count: 4, color: 'indigo' },
          { period: 'Next month', count: 7, color: 'zinc' },
          { period: 'Beyond', count: 11, color: 'zinc' },
        ].map((item, i) => (
          <div key={i} className="text-center py-2">
            <div
              className={`text-xl font-bold mb-0.5 ${
                item.color === 'indigo' ? 'text-indigo-300' : 'text-zinc-400'
              }`}
            >
              {item.count}
            </div>
            <div className="text-[9px] text-zinc-600 leading-tight">{item.period}</div>
          </div>
        ))}
      </div>
    ),
  },
  {
    title: 'Pipeline visibility',
    body: 'View active files, delayed files, on hold matters, and completed transactions in a way that actually supports decision making.',
    preview: (
      <div className="space-y-2">
        {[
          { label: 'Active files', count: 12, color: 'indigo' },
          { label: 'Needs attention', count: 5, color: 'amber' },
          { label: 'On hold', count: 2, color: 'zinc' },
          { label: 'Completed this month', count: 8, color: 'emerald' },
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-between py-0.5">
            <div className="flex items-center gap-2">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  item.color === 'indigo'
                    ? 'bg-indigo-400'
                    : item.color === 'amber'
                    ? 'bg-amber-400'
                    : item.color === 'emerald'
                    ? 'bg-emerald-400'
                    : 'bg-zinc-600'
                }`}
              />
              <span className="text-[11px] text-zinc-500">{item.label}</span>
            </div>
            <span
              className={`text-[11px] font-semibold ${
                item.color === 'indigo'
                  ? 'text-zinc-300'
                  : item.color === 'amber'
                  ? 'text-amber-400'
                  : item.color === 'emerald'
                  ? 'text-emerald-400'
                  : 'text-zinc-500'
              }`}
            >
              {item.count}
            </span>
          </div>
        ))}
      </div>
    ),
  },
  {
    title: 'Operational consistency',
    body: 'Give the business a repeatable process rather than relying on how experienced or organised one individual happens to be.',
    preview: (
      <div className="space-y-2">
        {['File opened', 'Milestones assigned', 'Reminders set', 'Update sent', 'Progress logged'].map(
          (step, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center flex-shrink-0">
                <span className="text-[8px] font-bold text-indigo-400">{i + 1}</span>
              </div>
              <span className="text-[10px] text-zinc-500">{step}</span>
              {i < 4 && (
                <svg
                  className="ml-auto text-zinc-700"
                  width="10"
                  height="10"
                  viewBox="0 0 10 10"
                  fill="none"
                >
                  <path d="M2 5h6M5 2l3 3-3 3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
          )
        )}
      </div>
    ),
  },
]

export default function FeaturesGrid() {
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mb-14"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            Built around how property transactions actually move
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -3 }}
              className="group bg-[#111114] border border-white/[0.07] rounded-2xl p-6 hover:border-white/[0.12] transition-all duration-200 cursor-default flex flex-col"
            >
              <h3 className="text-[15px] font-semibold text-zinc-100 mb-2">{feature.title}</h3>
              <p className="text-sm text-zinc-500 leading-relaxed mb-5">{feature.body}</p>

              <div className="mt-auto pt-4 border-t border-white/[0.05]">{feature.preview}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
