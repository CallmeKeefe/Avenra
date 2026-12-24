'use client'

import Link from 'next/link'
import { ArrowUpRight, Database } from 'lucide-react'
import { buttonStyles } from '@/components/Button'

export interface CompanionMemoryOption {
  id: string
  content: string
  type: string
}

interface MemoryPanelProps {
  signedIn: boolean
  memories: CompanionMemoryOption[]
  enabled: boolean
  onToggleEnabled: (next: boolean) => void
  selectedIds: string[]
  onToggleMemory: (id: string) => void
}

/** Explains the future memory concept without reading or storing learner data. */
export function MemoryPanel(props: MemoryPanelProps) {
  return (
    <section aria-labelledby="companion-memory-heading" className="rounded-[20px] border border-border bg-surface p-5 shadow-paper">
      <h2 id="companion-memory-heading" className="flex items-center gap-2 font-serif text-[1.3rem] leading-tight text-foreground">
        <Database className="h-4 w-4 text-accent-strong" aria-hidden="true" />
        Personal memory
      </h2>
      <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
        {props.signedIn || props.memories.length > 0
          ? 'Persistent memory is not enabled in this version. No saved records are available to Companion.'
          : 'Avenra does not save personal memories in V1. This preview explains a proposed learner-controlled design; it does not collect or send data.'}
      </p>
      <Link href="/memory" className={buttonStyles({ variant: 'secondary', size: 'sm', className: 'mt-4' })}>
        View memory design <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </Link>
    </section>
  )
}
