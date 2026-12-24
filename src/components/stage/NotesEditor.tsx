'use client'

import { Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/Button'
import { Textarea } from '@/components/Textarea'
import { useTranslation } from '@/lib/i18n/use-translation'
import type { ResearchNote } from '@/types/session'

interface NotesEditorProps {
  notes: ResearchNote[]
  onChange: (notes: ResearchNote[]) => void
}

export function NotesEditor({ notes, onChange }: NotesEditorProps) {
  const { t } = useTranslation()

  const addNote = () => {
    onChange([
      ...notes,
      { id: crypto.randomUUID(), content: '', timestamp: new Date().toISOString() },
    ])
  }

  const updateNote = (id: string | undefined, index: number, content: string) => {
    const key = id ?? `note-${index}`
    onChange(
      notes.map((note, noteIndex) =>
        (note.id ?? `note-${noteIndex}`) === key ? { ...note, content } : note
      )
    )
  }

  const removeNote = (id: string | undefined, index: number) => {
    const key = id ?? `note-${index}`
    onChange(notes.filter((note, noteIndex) => (note.id ?? `note-${noteIndex}`) !== key))
  }

  return (
    <div className="space-y-2.5">
      {notes.map((note, index) => (
        <div key={note.id ?? index} className="flex items-start gap-2.5">
          <span
            className="w-5 shrink-0 pt-3.5 text-center font-serif text-[15px] leading-none tabular-nums text-muted-foreground/80"
            aria-hidden="true"
          >
            {index + 1}
          </span>
          <Textarea
            ruled
            value={note.content}
            onChange={(event) => updateNote(note.id, index, event.target.value)}
            placeholder={t('investigate.notePlaceholder')}
            aria-label={`${t('investigate.notes')} ${index + 1}`}
            rows={2}
            className="flex-1"
          />
          <button
            type="button"
            onClick={() => removeNote(note.id, index)}
            aria-label={`${t('common.remove')} ${index + 1}`}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ))}
      <Button variant="dashed" size="sm" onClick={addNote}>
        <Plus className="h-4 w-4" aria-hidden="true" />
        {t('investigate.addNote')}
      </Button>
    </div>
  )
}
