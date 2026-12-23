'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Brain, BookOpen, Lightbulb } from 'lucide-react'
import { useTranslation } from '@/lib/i18n/use-translation'
import { createSession } from '@/lib/db'

export default function CreateSessionPage() {
  const router = useRouter()
  const { t } = useTranslation()
  const [loading, setLoading] = useState(false)

  const handleCreateSession = async () => {
    setLoading(true)
    try {
      const session = await createSession()
      router.push(`/workspace/${session.id}`)
    } catch (error) {
      console.error('Failed to create session:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main id="main-content" className="flex min-h-screen flex-col items-center justify-center p-4 md:p-8">
      <div className="mx-auto max-w-2xl text-center">
        {/* Hero Section */}
        <h1 className="mb-6 text-3xl font-bold md:text-4xl">
          {t('workspace.create')}
        </h1>

        <p className="mb-8 text-lg text-secondary">
          Start a new learning investigation with Avenra's Independent Thinking Mode.
          This prototype guides you through seven stages of independent reasoning. AI coaching is planned but is not active in this version.
        </p>

        {/* Core Value Proposition */}
        <div className="mb-10">
          <h2 className="mb-4 text-2xl font-semibold">
            {t('about.independentThinking')}
          </h2>
          <p className="text-secondary">
            The workflow helps you record and examine your own reasoning. No AI provider is connected in this prototype.
          </p>
        </div>

        {/* Key Benefits */}
        <div className="mb-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-lg bg-surface p-4">
            <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent">
              <Brain className="h-5 w-5" />
            </div>
            <h3 className="font-medium mb-2">Independent Thinking</h3>
            <p className="text-sm text-secondary">Form and record your own reasoning</p>
          </div>
          <div className="rounded-lg bg-surface p-4">
            <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent">
              <BookOpen className="h-5 w-5" />
            </div>
            <h3 className="font-medium mb-2">Evidence Literacy</h3>
            <p className="text-sm text-secondary">Evaluate sources and claims</p>
          </div>
          <div className="rounded-lg bg-surface p-4">
            <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent">
              <Lightbulb className="h-5 w-5" />
            </div>
            <h3 className="font-medium mb-2">Metacognition</h3>
            <p className="text-sm text-secondary">Reflect on your thinking process</p>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={handleCreateSession}
          disabled={loading}
          className="mb-8 inline-flex items-center justify-center rounded-md bg-accent px-6 py-3 text-base font-medium text-foreground hover:bg-accent-hover focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Creating...' : t('workspace.create')}
        </button>

        {/* Navigation */}
        <nav className="flex gap-4 justify-center text-sm">
          <Link href="/" className="text-secondary hover:text-primary transition-colors">
            {t('navigation.home')}
          </Link>
          <Link href="/history" className="text-secondary hover:text-primary transition-colors">
            {t('navigation.history')}
          </Link>
        </nav>
      </div>
    </main>
  )
}