'use client'

import { useState } from 'react'
import { useTranslation } from '@/lib/i18n/use-translation'
import { Button } from '@/components/Button'
import { Input } from '@/components/Input'
import { Textarea } from '@/components/Textarea'
import { FlaskConical, Search, Flag, AlertCircle } from 'lucide-react'

interface MediaItem {
  url: string
  claims: string[]
  analysis: string
}

export default function DetectivePage() {
  const { t } = useTranslation()
  const [mediaUrl, setMediaUrl] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysis, setAnalysis] = useState<MediaItem | null>(null)

  const analyzeMedia = async () => {
    setIsAnalyzing(true)
    // Placeholder for actual analysis logic
    setAnalysis({
      url: mediaUrl,
      claims: [
        'This article claims climate change is exaggerated',
        'This image may be digitally altered'
      ],
      analysis: 'Analysis is pending implementation of evidence retrieval...'
    })
    setIsAnalyzing(false)
  }

  return (
    <section className="p-4 md:p-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <FlaskConical className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold">{t('detective.title')}</h1>
      </div>

      <p className="text-muted-foreground mb-6">{t('detective.description')}</p>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">{t('detective.mediaUrl')}</label>
          <Input
            type="url"
            value={mediaUrl}
            onChange={(e) => setMediaUrl(e.target.value)}
            placeholder={t('detective.mediaUrlPlaceholder')}
          />
        </div>

        <Button
          variant="primary"
          onClick={analyzeMedia}
          disabled={!mediaUrl || isAnalyzing}
        >
          <Search className="h-4 w-4 mr-2" />
          {isAnalyzing ? t('detective.analyzing') : t('detective.analyzeClaims')}
        </Button>

        {analysis && (
          <div className="space-y-4">
            <div className="p-4 rounded-lg border">
              <h2 className="text-lg font-medium mb-3 flex items-center gap-2">
                <Flag className="h-5 w-5" />
                {t('detective.claimsIdentified')}
              </h2>
              <ul className="space-y-2">
                {analysis.claims.map((claim, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <AlertCircle className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <span>{claim}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-lg font-medium mb-3">{t('detective.evidenceAnalysis')}</h2>
              <Textarea
                value={analysis.analysis}
                onChange={() => {}}
                readOnly
                rows={6}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}