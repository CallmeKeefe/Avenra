import '@/app/globals.css'
import type { Metadata, Viewport } from 'next'
import { DM_Serif_Display, Inter } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const dmSerifDisplay = DM_Serif_Display({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-dm-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Avenra — Think independently. Learn deeply.',
    template: '%s · Avenra',
  },
  description:
    'Avenra is a guided thinking workspace for students: form your own position, examine evidence and counterarguments, and reflect on how your understanding changes.',
  applicationName: 'Avenra',
  keywords: ['learning', 'critical thinking', 'evidence literacy', 'metacognition', 'education'],
  authors: [{ name: 'Avenra Team' }],
  openGraph: {
    title: 'Avenra — Think independently. Learn deeply.',
    description:
      'A guided thinking workspace for students: form your own position, examine evidence, and reflect on how your thinking changes.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#F4EDE2',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${dmSerifDisplay.variable} bg-background`}>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-foreground focus:shadow-lift"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  )
}
