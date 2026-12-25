'use client'

import { useState } from 'react'
import { useTranslation, type Language } from '@/lib/i18n/use-translation'

export default function AboutPage() {
  const { t, language, setLanguage } = useTranslation()
  const [showLangMenu, setShowLangMenu] = useState(false)

  return (
    <main id="main-content" className="flex min-h-screen flex-col">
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

      <div className="mx-auto max-w-2xl px-4 py-8 md:px-8">
        <h1 className="mb-6 text-3xl font-bold">{t('about.title')}</h1>

        <div className="space-y-6">
          <section>
            <h2 className="mb-2 text-xl font-semibold">{t('about.description')}</h2>
            <p className="text-secondary">
              {t('app.description')}
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold">{t('about.howItWorks')}</h2>
            <p className="text-secondary">
              Avenra's prototype guides you through seven stages of thought: Encounter → Think → Attempt → Investigate → Challenge → Verify → Reflect and Transfer. You record your own reasoning at each stage. AI coaching is planned but is not connected in this version.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold">{t('about.privacy')}</h2>
            <p className="text-secondary">
              This prototype keeps session data in memory only. Sessions are lost when you reload or close the page. The persistent-storage design is still under review (D-006); no account or analytics are used, and this prototype does not send session content to an AI provider.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold">{t('about.aiUsage')}</h2>
            <p className="text-secondary">
              This prototype does not connect to an AI provider or generate model output. Future AI assistance will be disclosed and designed to support—not replace—your reasoning.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold">{t('about.independentThinking')}</h2>
            <ul className="list-disc space-y-2 pl-4 text-secondary">
              <li>You form and record your own positions</li>
              <li>The current prototype does not use AI-generated answers</li>
              <li>Efficiency matters less than reflection</li>
              <li>You can complete this prototype's workflow without an AI provider</li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  )
}