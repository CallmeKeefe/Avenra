'use client'

import { useTranslation } from '@/lib/i18n/use-translation'

export default function AboutPage() {
  const { t } = useTranslation()

  return (
    <main id="main-content" className="flex min-h-screen flex-col">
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