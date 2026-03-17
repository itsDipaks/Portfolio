import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Dipak Pawar | Frontend Developer & Software Engineer',
  description: 'Portfolio of Dipak Pawar - Frontend Developer with 2+ years experience building responsive web applications using React, Next.js, and TypeScript.',
  generator: 'v0.app',
  keywords: ['Frontend Developer', 'React', 'Next.js', 'TypeScript', 'Web Development', 'Full Stack', 'Portfolio'],
  authors: [{ name: 'Dipak Pawar', url: 'https://dipakpawar.dev' }],
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://dipakpawar.dev',
    title: 'Dipak Pawar | Frontend Developer & Software Engineer',
    description: 'Portfolio of Dipak Pawar - Building responsive, high-performance web applications.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
