import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Serene — Connect with Spiritual Guides',
    template: '%s — Serene',
  },
  description:
    'Connect with verified spiritual leaders, healers, and counselors for one-on-one guidance sessions. Find clarity, healing, and inner peace.',
  keywords: ['spiritual guide', 'healing', 'counselor', 'Africa', 'spiritual leader', 'meditation'],
  openGraph: {
    title: 'Serene — Connect with Spiritual Guides',
    description: 'Find verified spiritual guides across all traditions for private one-on-one sessions.',
    type: 'website',
  },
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
