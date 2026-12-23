'use client'

import Link from 'next/link'
import { useTranslation } from '@/lib/i18n/use-translation'

export default function HomePage() {
  const { t } = useTranslation()

  return (
    <main id="main-content" className="flex min-h-screen flex-col items-center justify-center p-4 md:p-8">
      <div className="mx-auto max-w-2xl text-center">
        {/* Hero Section */}
        <h1 className="mb-6 text-4xl font-bold md:text-5xl">
          {t('app.title')}
        </h1>

        <p className="mb-8 text-lg text-secondary">
          {t('app.description')}
        </p>

        {/* Core Value Proposition */}
        <div className="mb-10">
          <h2 className="mb-4 text-2xl font-semibold">
            {t('about.independentThinking')}
          </h2>
          <p className="text-secondary">
            This prototype guides you through seven stages of independent reasoning. AI coaching is planned but is not active in this version.
          </p>
        </div>

        {/* Key Benefits */}
        <div className="mb-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-lg bg-surface p-4">
            <h3 className="font-medium mb-2">Independent Thinking</h3>
            <p className="text-sm text-secondary">Form and record your own reasoning</p>
          </div>
          <div className="rounded-lg bg-surface p-4">
            <h3 className="font-medium mb-2">Evidence Literacy</h3>
            <p className="text-sm text-secondary">Evaluate sources and claims</p>
          </div>
          <div className="rounded-lg bg-surface p-4">
            <h3 className="font-medium mb-2">Metacognition</h3>
            <p className="text-sm text-secondary">Reflect on your thinking process</p>
          </div>
        </div>

        {/* Call to Action */}
        <Link
          href="/workspace/new"
          className="inline-flex items-center justify-center rounded-md bg-accent px-6 py-3 text-base font-medium text-foreground hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-colors"
        >
          {t('workspace.create')}
        </Link>

        {/* Navigation */}
        <nav className="mt-8 flex gap-4 justify-center text-sm">
          <Link href="/about" className="text-secondary hover:text-primary transition-colors">
            {t('navigation.about')}
          </Link>
          <Link href="/history" className="text-secondary hover:text-primary transition-colors">
            {t('navigation.history')}
          </Link>
        </nav>
      </div>
    </main>
  )
}