'use client'

import { motion } from 'framer-motion'

const milestones = [
  { label: 'Sale Agreed', state: 'done', date: '4 Mar' },
  { label: 'Memorandum Issued', state: 'done', date: '5 Mar' },
  { label: 'Solicitors Instructed', state: 'done', date: '7 Mar' },
  { label: 'Draft Contract Received', state: 'done', date: '14 Mar' },
  { label: 'Searches Ordered', state: 'done', date: '15 Mar' },
  { label: 'Enquiries Raised', state: 'active', date: '28 Mar' },
  { label: 'Enquiries Resolved', state: 'pending', date: null },
  { label: 'Mortgage Offer Issued', state: 'pending', date: null },
  { label: 'Signed Contracts Returned', state: 'pending', date: null },
  { label: 'Exchange Agreed', state: 'pending', date: null },
]

const messages = [
  {
    type: 'Client Update',
    color: 'indigo',
    to: 'Mr & Mrs Harrison (Vendor)',
    preview:
      "I wanted to update you on progress with your sale. Searches have been completed and enquiries have now been raised with the vendor's solicitor. We are awaiting their responses before we can progress to contract stage.",
    time: 'Today, 11:24',
  },
  {
    type: 'Solicitor Chase',
    color: 'amber',
    to: 'Blake & Co Solicitors',
    preview:
      "Could you please confirm the current position on your client's enquiry responses? We have outstanding points on the drainage search and building regulations query, both of which need to be addressed before we can agree a completion date.",
    time: 'Today, 09:45',
  },
  {
    type: 'Internal Note',
    color: 'zinc',
    to: 'File: 47 Maple Road',
    preview:
      "Spoke with buyer's broker — mortgage offer expected within 5-7 working days. Vendor's solicitor confirmed they have received all searches. Ready to progress once enquiries are cleared.",
    time: 'Yesterday, 16:30',
  },
]

const forecast = [
  {
    period: 'This month',
    count: 4,
    files: ['12 Park Avenue, EN2', '8 The Crescent, N13', '29 Victoria Close, EN4', '3 Hillside Court, N10'],
    color: 'indigo',
    badge: 'Exchange ready',
  },
  {
    period: 'Next month',
    count: 7,
    files: ['15 Elm Grove, N14', '27 Manor Road, EN1', '6 Birch Lane, N21'],
    color: 'emerald',
    badge: 'On track',
  },
  {
    period: 'Beyond',
    count: 11,
    files: ['44 Cedar Close, N9', '19 Orchard Way, EN3'],
    color: 'zinc',
    badge: 'In progress',
  },
]

function TimelinePanel() {
  return (
    <div className="bg-[#111114] border border-white/[0.07] rounded-2xl overflow-hidden h-full flex flex-col">
      <div className="px-5 py-4 border-b border-white/[0.06]">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-sm font-semibold text-zinc-100">Transaction Timeline</h4>
            <p className="text-[11px] text-zinc-600 mt-0.5">47 Maple Road, N21</p>
          </div>
          <span className="text-[10px] px-2 py-1 rounded-full bg-amber-400/10 text-amber-400 font-medium border border-amber-400/20">
            Day 31
          </span>
        </div>
      </div>
      <div className="p-4 flex-1 overflow-auto">
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-3 top-3 bottom-3 w-px bg-white/[0.06]" />
          <div className="space-y-1">
            {milestones.map((m, i) => (
              <div key={i} className="flex items-center gap-3 py-1.5 relative">
                <div
                  className={`relative z-10 w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0 ${
                    m.state === 'done'
                      ? 'bg-indigo-500/20 border-indigo-500/50'
                      : m.state === 'active'
                      ? 'bg-amber-400/15 border-amber-400/50'
                      : 'bg-white/[0.03] border-white/[0.08]'
                  }`}
                >
                  {m.state === 'done' ? (
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 5.5l2 2 4-4" stroke="#818CF8" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : m.state === 'active' ? (
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse-slow" />
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
                  )}
                </div>
                <div className="flex items-center justify-between flex-1 min-w-0">
                  <span
                    className={`text-xs truncate ${
                      m.state === 'done'
                        ? 'text-zinc-400'
                        : m.state === 'active'
                        ? 'text-zinc-100 font-medium'
                        : 'text-zinc-600'
                    }`}
                  >
                    {m.label}
                  </span>
                  {m.date && (
                    <span className="text-[10px] text-zinc-600 ml-2 flex-shrink-0">{m.date}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function CommunicationsPanel() {
  const colorMap: Record<string, { bg: string; text: string; border: string }> = {
    indigo: { bg: 'bg-indigo-500/10', text: 'text-indigo-300', border: 'border-indigo-500/20' },
    amber: { bg: 'bg-amber-400/10', text: 'text-amber-300', border: 'border-amber-400/20' },
    zinc: { bg: 'bg-white/[0.04]', text: 'text-zinc-400', border: 'border-white/[0.08]' },
  }

  return (
    <div className="bg-[#111114] border border-white/[0.07] rounded-2xl overflow-hidden h-full flex flex-col">
      <div className="px-5 py-4 border-b border-white/[0.06]">
        <h4 className="text-sm font-semibold text-zinc-100">Communications &amp; Chases</h4>
        <p className="text-[11px] text-zinc-600 mt-0.5">3 items today</p>
      </div>
      <div className="p-4 space-y-3 flex-1 overflow-auto">
        {messages.map((msg, i) => {
          const c = colorMap[msg.color]
          return (
            <div
              key={i}
              className="bg-white/[0.02] border border-white/[0.05] rounded-xl p-3.5 hover:border-white/[0.09] transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <span
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${c.bg} ${c.text} ${c.border}`}
                >
                  {msg.type}
                </span>
                <span className="text-[10px] text-zinc-600">{msg.time}</span>
              </div>
              <p className="text-[10px] text-zinc-600 mb-1.5">To: {msg.to}</p>
              <p className="text-[11px] text-zinc-400 leading-relaxed line-clamp-3">{msg.preview}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function ForecastPanel() {
  return (
    <div className="bg-[#111114] border border-white/[0.07] rounded-2xl overflow-hidden h-full flex flex-col">
      <div className="px-5 py-4 border-b border-white/[0.06]">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-sm font-semibold text-zinc-100">Predicted Exchanges</h4>
            <p className="text-[11px] text-zinc-600 mt-0.5">Based on live file progress</p>
          </div>
          <span className="text-[10px] px-2 py-1 rounded-full bg-indigo-500/10 text-indigo-400 font-medium border border-indigo-500/20">
            22 total
          </span>
        </div>
      </div>
      <div className="p-4 space-y-4 flex-1 overflow-auto">
        {forecast.map((f) => (
          <div key={f.period} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className={`text-lg font-bold ${
                    f.color === 'indigo'
                      ? 'text-indigo-300'
                      : f.color === 'emerald'
                      ? 'text-emerald-300'
                      : 'text-zinc-400'
                  }`}
                >
                  {f.count}
                </span>
                <span className="text-xs font-medium text-zinc-300">{f.period}</span>
              </div>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-md font-medium ${
                  f.color === 'indigo'
                    ? 'bg-indigo-500/10 text-indigo-400'
                    : f.color === 'emerald'
                    ? 'bg-emerald-500/10 text-emerald-400'
                    : 'bg-white/[0.04] text-zinc-500'
                }`}
              >
                {f.badge}
              </span>
            </div>
            <div className="space-y-1">
              {f.files.map((file, j) => (
                <div key={j} className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-zinc-700 flex-shrink-0" />
                  <span className="text-[11px] text-zinc-600 truncate">{file}</span>
                </div>
              ))}
              {f.count > f.files.length && (
                <p className="text-[10px] text-zinc-700 ml-3">
                  +{f.count - f.files.length} more
                </p>
              )}
            </div>
            {f !== forecast[forecast.length - 1] && (
              <div className="border-b border-white/[0.04] pt-1" />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function ProductShowcase() {
  return (
    <section id="product" className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-[#09090B]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-600/[0.05] blur-[100px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mb-14"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            A clearer view of every file
          </h2>
          <p className="text-lg text-zinc-400 leading-relaxed">
            See what has been done, what is still outstanding, what needs chasing, and what is likely
            to happen next — without piecing it together manually.
          </p>
        </motion.div>

        {/* 3-panel grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:h-[560px]">
          {[
            { component: <TimelinePanel />, delay: 0 },
            { component: <CommunicationsPanel />, delay: 0.08 },
            { component: <ForecastPanel />, delay: 0.16 },
          ].map(({ component, delay }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="h-full"
            >
              {component}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
