import { ReactNode } from 'react'
import SessionHeader from './SessionHeader'

export default function SessionLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SessionHeader />
      <main id="main-content" className="flex-1">
        {children}
      </main>
    </div>
  )
}