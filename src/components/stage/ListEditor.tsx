'use client'

import { Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/Button'
import { Input } from '@/components/Input'
import { useTranslation } from '@/lib/i18n/use-translation'

interface ListEditorProps {
  items: string[]
  onChange: (items: string[]) => void
  placeholder: string
  addLabel: string
  itemLabel: string
  removeLabel?: string
  emptyLabel?: string
}

export function ListEditor({
  items,
  onChange,
  placeholder,
  addLabel,
  itemLabel,
  removeLabel,
  emptyLabel,
}: ListEditorProps) {
  const { t } = useTranslation()

  const updateItem = (index: number, value: string) => {
    const next = [...items]
    next[index] = value
    onChange(next)
  }

  const removeItem = (index: number) => {
    onChange(items.filter((_, itemIndex) => itemIndex !== index))
  }

  return (
    <div className="space-y-2.5">
      {items.length === 0 && emptyLabel ? (
        <p className="text-sm leading-relaxed text-muted-foreground">{emptyLabel}</p>
      ) : null}

      {items.map((item, index) => (
        <div key={index} className="flex items-start gap-2">
          <Input
            value={item}
            onChange={(event) => updateItem(index, event.target.value)}
            placeholder={placeholder}
            aria-label={`${itemLabel} ${index + 1}`}
          />
          <button
            type="button"
            onClick={() => removeItem(index)}
            aria-label={`${removeLabel ?? t('common.remove')} ${index + 1}`}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ))}

      <Button variant="secondary" size="sm" onClick={() => onChange([...items, ''])}>
        <Plus className="h-4 w-4" aria-hidden="true" />
        {addLabel}
      </Button>
    </div>
  )
}
