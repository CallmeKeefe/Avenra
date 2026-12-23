import { ReactNode } from 'react'

export default function SessionLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <main id="main-content" className="flex-1">
        {children}
      </main>
    </div>
  )
}
