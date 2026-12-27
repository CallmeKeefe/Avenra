'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Brain, BookOpen, Lightbulb } from 'lucide-react'
import { useTranslation } from '@/lib/i18n/use-translation'
import { createSession } from '@/lib/db'

export default function CreateSessionClient() {
  const router = useRouter()
  const { t, language, setLanguage } = useTranslation()
  const [loading, setLoading] = useState(false)
  const [showLangMenu, setShowLangMenu] = useState(false)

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
      {/* Language Toggle */}
      <div className="absolute top-4 right-4">
        <div className="relative">
          <button
            onClick={() => setShowLangMenu(!showLangMenu)}
            className="rounded-full bg-subtle px-3 py-1.5 text-sm text-foreground hover:bg-border focus:outline-none focus:ring-2 focus:ring-ring"
            aria-label="Change language"
          >
            {language === 'en' ? 'EN' : 'ID'}
          </button>
          {showLangMenu && (
            <div className="absolute right-0 mt-2 rounded-md bg-subtle border border-border shadow-lg z-10">
              <button
                onClick={() => { setLanguage('en'); setShowLangMenu(false); }}
                className={`block w-full px-3 py-1.5 text-left text-sm hover:bg-border ${language === 'en' ? 'bg-accent text-background' : 'text-foreground'}`}
              >
                English
              </button>
              <button
                onClick={() => { setLanguage('id'); setShowLangMenu(false); }}
                className={`block w-full px-3 py-1.5 text-left text-sm hover:bg-border ${language === 'id' ? 'bg-accent text-background' : 'text-foreground'}`}
              >
                Bahasa Indonesia
              </button>
            </div>
          )}
        </div>
      </div>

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