import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Sales Progressor — Structured Software for Property Sales',
  description:
    'Track every transaction, automate reminders, keep clients updated, and forecast likely exchanges. Sales Progressor replaces spreadsheets and inbox chasing with a structured progression workflow built for UK estate agents.',
  keywords: 'sales progression, property sales, estate agents, transaction management, UK property',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-[#09090B] text-zinc-100">{children}</body>
    </html>
  )
}
