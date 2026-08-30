import type { Metadata } from 'next'
import { ReactNode } from 'react'
import '@/app/globals.css'

export const metadata: Metadata = {
  title: '3D Asset Gallery',
  description: 'Interactive 3D model gallery with real-time rendering',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#3B82F6" />
      </head>
      <body className="bg-light text-dark antialiased">
        {children}
      </body>
    </html>
  )
}
