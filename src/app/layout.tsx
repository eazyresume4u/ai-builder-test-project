import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Builder Test Project',
  description: 'Test project for GitHub deployment',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}