'use client'

import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'

const proofBullets = [
  'Built for estate agents and sales progressors',
  'Replaces spreadsheets, inbox chasing, and scattered notes',
  'Gives clear visibility from sale agreed to completion',
]

const transactions = [
  {
    address: '47 Maple Road, N21',
    stage: 'Enquiries Raised',
    days: 31,
    progress: 55,
    status: 'attention',
  },
  {
    address: '12 Park Avenue, EN2',
    stage: 'Mortgage Offer Issued',
    days: 45,
    progress: 72,
    status: 'on-track',
  },
  {
    address: '8 The Crescent, N13',
    stage: 'Signed Contracts',
    days: 58,
    progress: 88,
    status: 'on-track',
  },
  {
    address: '29 Victoria Close, EN4',
    stage: 'Ready to Exchange',
    days: 67,
    progress: 95,
    status: 'ready',
  },
]

function StatusDot({ status }: { status: string }) {
  const colors: Record<string, string> = {
    attention: 'bg-amber-400',
    'on-track': 'bg-emerald-400',
    ready: 'bg-emerald-400',
  }
  return <span className={`inline-block w-2 h-2 rounded-full ${colors[status] ?? 'bg-zinc-500'} flex-shrink-0`} />
}

function StatusLabel({ status }: { status: string }) {
  const config: Record<string, { label: string; className: string }> = {
    attention: { label: 'Needs chase', className: 'text-amber-400 bg-amber-400/10' },
    'on-track': { label: 'On track', className: 'text-emerald-400 bg-emerald-400/10' },
    ready: { label: 'Exchange ready', className: 'text-emerald-300 bg-emerald-400/15' },
  }
  const c = config[status] ?? { label: status, className: 'text-zinc-400 bg-zinc-400/10' }
  return (
    <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-md ${c.className}`}>
      {c.label}
    </span>
  )
}

function PipelineCard() {
  return (
    <div className="bg-[#111114] border border-white/[0.08] rounded-2xl overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.6)]">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.06]">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
          </span>
          <span className="text-sm font-semibold text-zinc-100">Active Pipeline</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[11px] text-zinc-500">12 active files</span>
          <span className="text-[11px] px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-400 font-medium border border-indigo-500/20">
            3 ready to exchange
          </span>
        </div>
      </div>

      {/* Column headers */}
      <div className="grid grid-cols-[1fr_auto_auto] gap-3 px-5 py-2.5 border-b border-white/[0.04]">
        <span className="text-[10px] font-medium text-zinc-600 uppercase tracking-wider">File</span>
        <span className="text-[10px] font-medium text-zinc-600 uppercase tracking-wider w-20 text-center">Progress</span>
        <span className="text-[10px] font-medium text-zinc-600 uppercase tracking-wider w-24 text-right">Status</span>
      </div>

      {/* Transactions */}
      <div className="divide-y divide-white/[0.04]">
        {transactions.map((tx, i) => (
          <motion.div
            key={tx.address}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 + i * 0.1, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-[1fr_auto_auto] gap-3 items-center px-5 py-3.5 hover:bg-white/[0.02] transition-colors"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <StatusDot status={tx.status} />
                <span className="text-sm font-medium text-zinc-200 truncate">{tx.address}</span>
              </div>
              <span className="text-[11px] text-zinc-500 ml-4">{tx.stage}</span>
            </div>

            <div className="w-20 flex flex-col items-end gap-1">
              <span className="text-[10px] text-zinc-500">{tx.progress}%</span>
              <div className="w-full h-1 bg-white/[0.07] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${tx.progress}%` }}
                  transition={{ delay: 1.0 + i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className={`h-full rounded-full ${
                    tx.status === 'ready'
                      ? 'bg-emerald-400'
                      : tx.status === 'attention'
                      ? 'bg-amber-400'
                      : 'bg-indigo-400'
                  }`}
                />
              </div>
            </div>

            <div className="w-24 flex justify-end">
              <StatusLabel status={tx.status} />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-5 py-3 border-t border-white/[0.06] bg-white/[0.01]">
        <span className="text-[11px] text-zinc-600">Updated just now</span>
        <button className="text-[11px] text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
          View all files →
        </button>
      </div>
    </div>
  )
}

function ExchangeForecastCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, x: 8 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{ delay: 1.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="bg-[#16161D] border border-white/[0.1] rounded-xl p-4 shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-5 h-5 rounded-md bg-indigo-500/20 flex items-center justify-center">
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M1 8l3-3 2 2 3-4" stroke="#818CF8" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <span className="text-[11px] font-semibold text-zinc-300">Exchange Forecast</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'This month', value: '4', highlight: true },
          { label: 'Next month', value: '7', highlight: false },
          { label: 'Beyond', value: '11', highlight: false },
        ].map((item) => (
          <div key={item.label} className="text-center">
            <div
              className={`text-xl font-bold mb-0.5 ${
                item.highlight ? 'text-indigo-300' : 'text-zinc-200'
              }`}
            >
              {item.value}
            </div>
            <div className="text-[9px] text-zinc-600 leading-tight">{item.label}</div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

function OutstandingActionsCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, x: -8 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{ delay: 1.2, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="bg-[#16161D] border border-white/[0.1] rounded-xl p-4 shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-[11px] font-semibold text-zinc-300">Outstanding</span>
        <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-400/10 text-amber-400 font-medium">5 items</span>
      </div>
      <div className="space-y-2">
        {[
          { label: 'Overdue chases', count: 3, color: 'text-amber-400' },
          { label: 'Awaiting solicitor', count: 2, color: 'text-zinc-400' },
        ].map((item) => (
          <div key={item.label} className="flex items-center justify-between">
            <span className="text-[11px] text-zinc-500">{item.label}</span>
            <span className={`text-[11px] font-semibold ${item.color}`}>{item.count}</span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#09090B]" />
      <div className="absolute inset-0 bg-grid opacity-100" />
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="absolute top-1/3 left-0 w-[600px] h-[600px] bg-indigo-600/[0.07] blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 lg:py-32">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16 items-center">
          {/* Left: text */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-medium mb-8"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
              Built for UK residential property sales
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="text-[2.75rem] sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-bold leading-[1.08] tracking-tight text-white mb-6"
            >
              Sales progression,{' '}
              <span className="text-gradient-accent">without the constant chasing.</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="text-lg sm:text-xl text-zinc-400 leading-relaxed mb-8 max-w-xl"
            >
              Track every transaction, automate reminders, keep clients updated, and see what is
              actually likely to exchange — all in one place.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-10"
            >
              <a
                href="#demo"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm rounded-xl transition-all duration-200 shadow-lg shadow-indigo-900/40 hover:shadow-indigo-900/50 hover:-translate-y-0.5"
              >
                Book a demo
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3.5 8h9M8 3.5L12.5 8 8 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/[0.12] hover:border-white/[0.22] text-zinc-300 hover:text-white font-semibold text-sm rounded-xl transition-all duration-200 hover:bg-white/[0.03]"
              >
                See how it works
              </a>
            </motion.div>

            {/* Proof bullets */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-2.5"
            >
              {proofBullets.map((bullet) => (
                <div key={bullet} className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-indigo-400 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-zinc-400">{bullet}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, x: 24, y: 8 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Glow behind mockup */}
            <div className="absolute -inset-8 bg-indigo-600/[0.07] blur-3xl rounded-3xl pointer-events-none" />

            <div className="relative">
              {/* Main pipeline card */}
              <PipelineCard />

              {/* Floating cards — desktop only */}
              <div className="hidden lg:block">
                <div className="absolute -right-8 -top-6 w-52">
                  <ExchangeForecastCard />
                </div>
                <div className="absolute -left-6 -bottom-6 w-48">
                  <OutstandingActionsCard />
                </div>
              </div>

              {/* Mobile floating cards (stacked below) */}
              <div className="lg:hidden grid grid-cols-2 gap-3 mt-4">
                <ExchangeForecastCard />
                <OutstandingActionsCard />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Problem statement */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 lg:mt-28 pt-8 border-t border-white/[0.06]"
        >
          <p className="text-sm text-zinc-500 text-center max-w-2xl mx-auto leading-relaxed">
            When updates live across inboxes, notes, calls, and memory, files slow down.{' '}
            <span className="text-zinc-300">Sales Progressor gives the process a structure.</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
