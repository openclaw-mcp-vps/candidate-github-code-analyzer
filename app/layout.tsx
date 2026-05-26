import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GitHub Code Analyzer — Assess Developer Skills Fast',
  description: 'Scan candidate GitHub profiles to evaluate code quality, skill level, and technical fit. Built for technical recruiters and hiring managers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="eb9d5bfc-3fc6-475c-861e-463e55da3a6a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
