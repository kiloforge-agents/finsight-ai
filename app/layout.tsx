import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { PHProvider } from './providers'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'FinSight AI — Your AI Finance Assistant with In-Store Intelligence',
  description: 'FinSight AI combines generative AI spending insights with real-time in-store mode — the #1 digital finance innovation consumers want. Know your finances before you buy.',
  keywords: 'AI finance app, personal finance assistant, in-store mode, spending insights, AI budgeting',
  openGraph: {
    title: 'FinSight AI — Know Your Finances Before You Buy',
    description: 'AI-powered spending insights + in-store mode. The smarter way to manage your money.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={inter.className}>
        <PHProvider>{children}</PHProvider>
      </body>
    </html>
  )
}
