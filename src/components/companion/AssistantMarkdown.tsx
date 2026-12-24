'use client'

import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { cn } from '@/lib/utils'

interface AssistantMarkdownProps {
  text: string
  className?: string
}

/**
 * Renders model output as Markdown without raw HTML (react-markdown ignores it
 * by default), so streamed replies stay readable and safe while they grow.
 */
export function AssistantMarkdown({ text, className }: AssistantMarkdownProps) {
  return (
    <div className={cn('break-words text-[14px] leading-relaxed text-foreground', className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          p: ({ children }) => <p className="mb-0 [&:not(:first-child)]:mt-3">{children}</p>,
          h1: ({ children }) => (
            <h3 className="mb-0 font-serif text-[1.25rem] leading-snug [&:not(:first-child)]:mt-4">{children}</h3>
          ),
          h2: ({ children }) => (
            <h4 className="mb-0 font-serif text-[1.15rem] leading-snug [&:not(:first-child)]:mt-4">{children}</h4>
          ),
          h3: ({ children }) => (
            <h5 className="mb-0 text-[14.5px] font-semibold leading-snug [&:not(:first-child)]:mt-4">{children}</h5>
          ),
          h4: ({ children }) => (
            <h6 className="mb-0 text-[14px] font-semibold leading-snug [&:not(:first-child)]:mt-4">{children}</h6>
          ),
          ul: ({ children }) => (
            <ul className="mb-0 mt-3 list-disc space-y-1 pl-5 first:mt-0 [&_ul]:mt-1">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="mb-0 mt-3 list-decimal space-y-1 pl-5 first:mt-0 [&_ol]:mt-1">{children}</ol>
          ),
          li: ({ children }) => <li className="pl-0.5 [&>p]:mb-0 [&>p:not(:first-child)]:mt-1.5">{children}</li>,
          strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
          em: ({ children }) => <em className="italic">{children}</em>,
          a: ({ href, children }) => {
            const external = typeof href === 'string' && /^https?:\/\//i.test(href)
            return (
              <a
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="font-medium text-accent-strong underline decoration-accent/50 underline-offset-2 hover:decoration-accent"
              >
                {children}
              </a>
            )
          },
          blockquote: ({ children }) => (
            <blockquote className="mb-0 mt-3 border-l-2 border-accent pl-3.5 text-muted-foreground first:mt-0 [&>p]:mb-0 [&>p:not(:first-child)]:mt-2">
              {children}
            </blockquote>
          ),
          hr: () => <hr className="my-4 border-border" />,
          pre: ({ children }) => (
            <pre className="mb-0 mt-3 overflow-x-auto rounded-[12px] bg-ink px-3.5 py-3 font-mono text-[12.5px] leading-relaxed text-ink-foreground first:mt-0">
              {children}
            </pre>
          ),
          code: ({ children }) => (
            <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[12.5px] text-foreground [pre_&]:bg-transparent [pre_&]:p-0 [pre_&]:text-inherit">
              {children}
            </code>
          ),
          table: ({ children }) => (
            <div className="mb-0 mt-3 overflow-x-auto first:mt-0">
              <table className="w-full border-collapse text-left text-[13px]">{children}</table>
            </div>
          ),
          thead: ({ children }) => <thead className="border-b border-border-strong">{children}</thead>,
          th: ({ children }) => <th className="px-2.5 py-2 font-semibold text-foreground">{children}</th>,
          td: ({ children }) => <td className="border-t border-border px-2.5 py-2 align-top">{children}</td>,
          input: ({ checked }) => (
            <input
              type="checkbox"
              checked={Boolean(checked)}
              readOnly
              className="mr-1.5 h-3.5 w-3.5 translate-y-0.5 accent-[hsl(var(--accent-strong))]"
            />
          ),
        }}
      >
        {text}
      </ReactMarkdown>
    </div>
  )
}
