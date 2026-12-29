'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Dialog } from '@/components/Dialog'
import { Button } from '@/components/Button'

const KEY = 'avenra-first-run-guide-v1'

export function FirstRunGuide() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    try { setOpen(window.localStorage.getItem(KEY) !== 'completed') } catch { setOpen(false) }
  }, [])
  const finish = () => {
    try { window.localStorage.setItem(KEY, 'completed') } catch { /* Guide can still be dismissed for this visit. */ }
    setOpen(false)
  }
  return (
    <Dialog open={open} onClose={finish} title="Welcome to Avenra" description="A short orientation to help you start learning and configure optional tools." variant="dialog" closeLabel="Close introduction">
      <ol className="space-y-4 text-sm">
        <li><strong>1. Start with a question.</strong><p className="mt-1 text-muted-foreground">Choose a claim or topic you genuinely want to understand. You can use Avenra without creating an account.</p></li>
        <li><strong>2. Work through the learning journey.</strong><p className="mt-1 text-muted-foreground">Encounter, Think, Attempt, Investigate, Challenge, Verify, then Reflect and Transfer. Your own reasoning stays central.</p></li>
        <li><strong>3. Use evidence carefully.</strong><p className="mt-1 text-muted-foreground">Check original sources, record uncertainty, and do not treat an AI answer as proof.</p></li>
        <li><strong>4. Configure optional AI tools.</strong><p className="mt-1 text-muted-foreground">You can use supported local speech models from this browser. Model downloads are optional and require your approval.</p></li>
        <li><strong>5. Review privacy before connecting providers.</strong><p className="mt-1 text-muted-foreground">Local model inference stays on this device after download. Remote AI providers may receive prompts and context you submit.</p></li>
      </ol>
      <div className="mt-6 flex flex-wrap gap-2">
        <Button onClick={finish}>Start learning</Button>
        <Link href="/models/local" onClick={finish} className="inline-flex items-center rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-surface-muted">Set up local speech</Link>
      </div>
      <p className="mt-4 text-xs text-muted-foreground">You can revisit the guide from Help at any time.</p>
    </Dialog>
  )
}
