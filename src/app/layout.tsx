import '@/app/globals.css'
import type { Metadata, Viewport } from 'next'
import { DM_Serif_Display, Inter } from 'next/font/google'
import { PreferencesProvider, PREFERENCES_BOOT_SCRIPT } from '@/lib/preferences'
import { FirstRunGuide } from '@/components/FirstRunGuide'
import { AuthProvider } from '@/context/AuthContext'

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
  metadataBase: new URL('https://avenra-learn.vercel.app'),
  title: {
    default: 'Avenra — Think independently. Learn deeply.',
    template: '%s · Avenra',
  },
  description:
    'Avenra is a student learning environment for independent reasoning, evidence literacy, media intelligence, metacognition, and sound judgement. Explore claims, examine evidence, and reflect on how your thinking changes.',
  applicationName: 'Avenra',
  keywords: ['student learning', 'independent thinking', 'critical thinking', 'evidence literacy', 'media literacy', 'metacognition', 'reasoning'],
  authors: [{ name: 'Steven Keefe', url: 'https://github.com/CallmeKeefe' }],
  openGraph: {
    title: 'Avenra — Think independently. Learn deeply.',
    description:
      'A student learning environment for independent reasoning, evidence literacy, media intelligence, and metacognition.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F4EDE2' },
    { media: '(prefers-color-scheme: dark)', color: '#14111C' },
  ],
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${inter.variable} ${dmSerifDisplay.variable} bg-background`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: PREFERENCES_BOOT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-foreground focus:shadow-lift"
        >
          Skip to main content
        </a>
        <AuthProvider>
          <PreferencesProvider>
            {children}
            <FirstRunGuide />
          </PreferencesProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
