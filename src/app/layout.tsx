import '@/app/globals.css'
import type { Metadata, Viewport } from 'next'
import { PreferencesProvider, PREFERENCES_BOOT_SCRIPT } from '@/lib/preferences'

// Fonts use CSS stacks in globals.css to keep builds reproducible offline.
// No next/font/google request is issued at build time.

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
      className="bg-background"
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
        <PreferencesProvider>{children}</PreferencesProvider>
      </body>
    </html>
  )
}
