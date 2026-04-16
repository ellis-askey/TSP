'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

const plans = [
  {
    name: 'Starter',
    price: 'From £99',
    period: 'per month',
    description:
      'For smaller teams wanting a more structured way to track progress and manage active files.',
    features: ['Core file tracking', 'Milestone visibility', 'Reminder support', 'Basic reporting'],
    cta: 'Get started',
    featured: false,
  },
  {
    name: 'Professional',
    price: 'From £249',
    period: 'per month',
    description:
      'For growing agencies and progression teams that need stronger workflow control and visibility.',
    features: [
      'Everything in Starter',
      'Advanced reminders',
      'Communication tools',
      'Forecasting views',
      'Team workflow support',
    ],
    cta: 'Book a demo',
    featured: true,
    badge: 'Most popular',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description:
      'For larger operations needing a tailored setup, wider visibility, and more advanced process support.',
    features: [
      'Custom onboarding',
      'Bespoke workflow configuration',
      'Advanced reporting',
      'Priority support',
    ],
    cta: 'Contact us',
    featured: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 lg:py-32 border-t border-white/[0.05]">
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
            Simple pricing for a clearer process
          </h2>
          <p className="text-lg text-zinc-400 max-w-xl mx-auto">
            Built for agencies and progression teams that want better structure, visibility, and
            consistency.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className={`relative rounded-2xl p-7 flex flex-col transition-all duration-200 ${
                plan.featured
                  ? 'bg-[#111114] border border-indigo-500/40 shadow-[0_0_40px_rgba(99,102,241,0.1),0_4px_24px_rgba(0,0,0,0.4)]'
                  : 'bg-[#111114] border border-white/[0.07] hover:border-white/[0.12]'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="px-3 py-1 text-xs font-semibold bg-indigo-600 text-white rounded-full shadow-lg shadow-indigo-900/50">
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <p className="text-sm font-semibold text-zinc-400 mb-1">{plan.name}</p>
                <div className="flex items-end gap-1.5 mb-1">
                  <span className="text-3xl font-bold text-white">{plan.price}</span>
                  {plan.period && (
                    <span className="text-sm text-zinc-600 mb-1">{plan.period}</span>
                  )}
                </div>
                <p className="text-sm text-zinc-500 leading-relaxed">{plan.description}</p>
              </div>

              {/* Divider */}
              <div className="border-t border-white/[0.06] mb-6" />

              {/* Features */}
              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-2.5">
                    <div
                      className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${
                        plan.featured
                          ? 'bg-indigo-500/20 text-indigo-400'
                          : 'bg-white/[0.05] text-zinc-500'
                      }`}
                    >
                      <Check className="w-2.5 h-2.5" />
                    </div>
                    <span className="text-sm text-zinc-400">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#demo"
                className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                  plan.featured
                    ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-900/30 hover:-translate-y-0.5'
                    : 'border border-white/[0.12] text-zinc-300 hover:text-white hover:border-white/[0.22] hover:bg-white/[0.03]'
                }`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-center text-sm text-zinc-600 mt-10"
        >
          Need something more tailored?{' '}
          <a href="#demo" className="text-indigo-400 hover:text-indigo-300 transition-colors">
            Book a demo
          </a>{' '}
          and we will show you how Sales Progressor can fit your workflow.
        </motion.p>
      </div>
    </section>
  )
}
