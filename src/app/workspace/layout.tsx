import { ReactNode } from 'react'

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  // This is a placeholder layout for the workspace root.
  // The actual workspace UI with stage navigation is in the session layout.
  return <>{children}</>
}