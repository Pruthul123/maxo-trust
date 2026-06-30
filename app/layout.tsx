import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Plus_Jakarta_Sans, Geist_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

const plusJakarta = Plus_Jakarta_Sans({
  variable: '--font-plus-jakarta',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'MAXO Charitable Trust — Empowering Children Through Education',
  description:
    'MAXO Charitable Trust provides education, nutrition, and healthcare to underprivileged children across India. Join us to transform lives.',
  keywords: ['NGO', 'charity', 'children', 'education', 'India', 'donation', 'MAXO'],
  authors: [{ name: 'MAXO Charitable Trust' }],
  openGraph: {
    title: 'MAXO Charitable Trust — Empowering Children Through Education',
    description:
      'Help us provide education, nutrition, and healthcare to underprivileged children across India.',
    type: 'website',
    locale: 'en_IN',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#FF7A00',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${geistMono.variable} bg-background`}
    >
      <body className="font-sans antialiased text-foreground bg-background">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
