import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Changelog Priority Ranker — Auto-rank changelog items by user impact',
  description: 'Analyzes git commits and user feedback to automatically prioritize changelog items for product managers at SaaS companies shipping weekly.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9aa323ad-a1ed-4d31-a44a-883b01e9bb8f"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
