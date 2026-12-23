import '@/app/globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Avenra',
  description: 'AI-powered learning companion for independent thinking, critical reasoning, evidence literacy, and metacognition.',
  keywords: ['AI', 'learning', 'critical thinking', 'evidence', 'education'],
  authors: [{ name: 'Avenra Team' }],
  openGraph: {
    title: 'Avenra - AI Learning Companion',
    description: 'Strengthen independent thinking, critical reasoning, and evidence literacy',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head />
      <body className="min-h-screen bg-background text-foreground antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:p-2 focus:text-background"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  )
}