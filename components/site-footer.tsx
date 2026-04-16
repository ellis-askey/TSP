'use client'

import { motion } from 'framer-motion'

const navLinks = [
  { label: 'Product', href: '#product' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Calculator', href: '#calculator' },
  { label: 'Pricing', href: '#pricing' },
]

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.06] bg-white/[0.01]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto] gap-10 mb-12">
          {/* Brand */}
          <div className="max-w-xs">
            <a href="#" className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center flex-shrink-0">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <rect x="1" y="1" width="5" height="5" rx="1" fill="white" opacity="0.9" />
                  <rect x="8" y="1" width="5" height="5" rx="1" fill="white" opacity="0.6" />
                  <rect x="1" y="8" width="5" height="5" rx="1" fill="white" opacity="0.6" />
                  <rect x="8" y="8" width="5" height="5" rx="1" fill="white" opacity="0.3" />
                </svg>
              </div>
              <span className="font-semibold text-[15px] text-zinc-100 tracking-tight">
                Sales Progressor
              </span>
            </a>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Structured software for modern sales progression.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-semibold text-zinc-600 uppercase tracking-wider mb-4">
              Navigation
            </p>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-zinc-500 hover:text-zinc-200 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-semibold text-zinc-600 uppercase tracking-wider mb-4">
              Get in touch
            </p>
            <a
              href="mailto:hello@salesprogressor.co.uk"
              className="text-sm text-zinc-500 hover:text-zinc-200 transition-colors"
            >
              hello@salesprogressor.co.uk
            </a>
            <div className="mt-4">
              <a
                href="#demo"
                className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg transition-all duration-200 shadow-lg shadow-indigo-900/30"
              >
                Book a demo
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.05] pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-zinc-700">
            &copy; {new Date().getFullYear()} Sales Progressor. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a href="#" className="text-xs text-zinc-700 hover:text-zinc-400 transition-colors">
              Privacy policy
            </a>
            <a href="#" className="text-xs text-zinc-700 hover:text-zinc-400 transition-colors">
              Terms of service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
