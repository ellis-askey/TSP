'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

interface SliderProps {
  label: string
  value: number
  min: number
  max: number
  step?: number
  format?: (v: number) => string
  onChange: (v: number) => void
}

function Slider({ label, value, min, max, step = 1, format, onChange }: SliderProps) {
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm text-zinc-400">{label}</label>
        <span className="text-sm font-semibold text-zinc-100 tabular-nums min-w-[60px] text-right">
          {format ? format(value) : value}
        </span>
      </div>
      <div className="relative">
        <div className="w-full h-1 bg-white/[0.08] rounded-full mb-0.5" />
        <div
          className="absolute top-0 left-0 h-1 bg-indigo-500 rounded-full pointer-events-none"
          style={{ width: `${pct}%` }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 w-full opacity-0 cursor-pointer h-1"
          style={{ WebkitAppearance: 'none' }}
        />
        {/* Visible thumb */}
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-indigo-500 border-2 border-indigo-300/30 pointer-events-none shadow-[0_0_0_3px_rgba(99,102,241,0.2)]"
          style={{ left: `${pct}%` }}
        />
      </div>
    </div>
  )
}

function useAnimatedNumber(target: number, duration = 400) {
  const [display, setDisplay] = useState(target)
  const rafRef = useRef<number | null>(null)
  const startRef = useRef<number | null>(null)
  const fromRef = useRef(target)

  useEffect(() => {
    const from = fromRef.current
    startRef.current = null

    const animate = (ts: number) => {
      if (startRef.current === null) startRef.current = ts
      const elapsed = ts - startRef.current
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(from + (target - from) * eased)
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate)
      } else {
        fromRef.current = target
      }
    }

    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [target, duration])

  return display
}

function formatGBP(n: number): string {
  if (n >= 1000) {
    return `£${(n / 1000).toFixed(1)}k`
  }
  return `£${Math.round(n).toLocaleString('en-GB')}`
}

function AnimatedValue({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
}: {
  value: number
  prefix?: string
  suffix?: string
  decimals?: number
}) {
  const animated = useAnimatedNumber(value)
  const formatted =
    decimals > 0 ? animated.toFixed(decimals) : Math.round(animated).toLocaleString('en-GB')
  return (
    <span>
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}

export default function TimeSavedCalculator() {
  const [filesPerMonth, setFilesPerMonth] = useState(40)
  const [updatesPerFile, setUpdatesPerFile] = useState(6)
  const [minutesPerUpdate, setMinutesPerUpdate] = useState(7)
  const [hourlyValue, setHourlyValue] = useState(25)
  const [avgFeePerFile, setAvgFeePerFile] = useState(450)

  const totalManualMinutes = filesPerMonth * updatesPerFile * minutesPerUpdate
  const savedMinutes = totalManualMinutes * 0.35
  const hoursSaved = savedMinutes / 60
  const valueSaved = hoursSaved * hourlyValue
  const manualHoursPerFile = (updatesPerFile * minutesPerUpdate) / 60
  const additionalFileCapacity = manualHoursPerFile > 0 ? hoursSaved / manualHoursPerFile : 0
  const extraRevenuePotential = additionalFileCapacity * avgFeePerFile

  const results = [
    {
      label: 'Hours saved per month',
      value: hoursSaved,
      display: (v: number) => `${v.toFixed(1)}h`,
      icon: (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.3" />
          <path d="M9 5.5V9.5l2.5 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      ),
      color: 'indigo',
    },
    {
      label: 'Value of time saved / month',
      value: valueSaved,
      display: (v: number) => formatGBP(v),
      icon: (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.3" />
          <path d="M9 5v1m0 6v1m3-4.5a3 3 0 0 0-6 0 3 3 0 0 0 6 0z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      ),
      color: 'emerald',
    },
    {
      label: 'Additional file capacity',
      value: additionalFileCapacity,
      display: (v: number) => `+${v.toFixed(1)} files`,
      icon: (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <rect x="2" y="5" width="14" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
          <path d="M6 5V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1" stroke="currentColor" strokeWidth="1.3" />
          <path d="M9 9v4M7 11h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      ),
      color: 'amber',
    },
    {
      label: 'Additional revenue potential',
      value: extraRevenuePotential,
      display: (v: number) => formatGBP(v),
      icon: (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path d="M3 13l4-5 3 3 2-2.5 4 4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      color: 'indigo',
    },
  ]

  return (
    <section id="calculator" className="py-24 lg:py-32 border-y border-white/[0.05] bg-white/[0.015]">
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
            See what the manual process is really costing
          </h2>
          <p className="text-lg text-zinc-400 leading-relaxed">
            Estimate the time and revenue impact of replacing spreadsheet chasing and fragmented
            updates with a structured progression workflow.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_1fr] gap-8 lg:gap-12">
          {/* Inputs */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="bg-[#111114] border border-white/[0.07] rounded-2xl p-6 lg:p-8 space-y-7"
          >
            <div>
              <p className="text-xs font-semibold text-zinc-600 uppercase tracking-wider mb-5">
                Your numbers
              </p>
              <div className="space-y-7">
                <Slider
                  label="Active files per month"
                  value={filesPerMonth}
                  min={5}
                  max={250}
                  step={5}
                  onChange={setFilesPerMonth}
                />
                <Slider
                  label="Updates / chases per file"
                  value={updatesPerFile}
                  min={1}
                  max={20}
                  onChange={setUpdatesPerFile}
                />
                <Slider
                  label="Minutes per update or chase"
                  value={minutesPerUpdate}
                  min={1}
                  max={30}
                  format={(v) => `${v} min`}
                  onChange={setMinutesPerUpdate}
                />
                <Slider
                  label="Hourly team rate"
                  value={hourlyValue}
                  min={10}
                  max={100}
                  step={5}
                  format={(v) => `£${v}/hr`}
                  onChange={setHourlyValue}
                />
                <Slider
                  label="Average fee per file"
                  value={avgFeePerFile}
                  min={100}
                  max={3000}
                  step={50}
                  format={(v) => `£${v.toLocaleString('en-GB')}`}
                  onChange={setAvgFeePerFile}
                />
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.05]">
              <p className="text-[11px] text-zinc-600 leading-relaxed">
                Assumes Sales Progressor reduces manual time per update by 35%. Recovered time
                is used to handle additional files.
              </p>
            </div>
          </motion.div>

          {/* Outputs */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4"
          >
            <p className="text-xs font-semibold text-zinc-600 uppercase tracking-wider mb-1">
              Estimated impact
            </p>

            {results.map((result, i) => {
              const colorMap: Record<string, string> = {
                indigo: 'text-indigo-400',
                emerald: 'text-emerald-400',
                amber: 'text-amber-400',
              }
              const iconBgMap: Record<string, string> = {
                indigo: 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400',
                emerald: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
                amber: 'bg-amber-400/10 border-amber-400/20 text-amber-400',
              }
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-[#111114] border border-white/[0.07] rounded-2xl p-5 flex items-center gap-4 hover:border-white/[0.11] transition-colors"
                >
                  <div
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center flex-shrink-0 ${iconBgMap[result.color]}`}
                  >
                    {result.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-zinc-500 mb-1">{result.label}</p>
                    <p className={`text-2xl font-bold tabular-nums ${colorMap[result.color]}`}>
                      {result.display(result.value)}
                    </p>
                  </div>
                </motion.div>
              )
            })}

            <div className="mt-2 bg-indigo-500/[0.06] border border-indigo-500/20 rounded-xl p-4">
              <p className="text-sm text-zinc-400 leading-relaxed">
                These figures are illustrative, but they make one thing clear: when progression lives
                in admin, it limits capacity. When it lives in a system,{' '}
                <span className="text-zinc-200">teams get time back.</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
