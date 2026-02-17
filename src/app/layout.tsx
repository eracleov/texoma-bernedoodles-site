import type { Metadata } from 'next'
import { Nunito } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

const nunito = Nunito({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-nunito',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://texomabernedoodles.com'),
  title: {
    default: 'Texoma Bernedoodles | Bernedoodle Puppies in Wichita Falls, Texas',
    template: '%s | Texoma Bernedoodles',
  },
  description:
    'Beautiful Bernedoodle puppies from a trusted breeder in Wichita Falls, Texas. Browse our available puppies, watch videos, and apply to bring home your new best friend.',
  keywords: [
    'bernedoodle puppies',
    'bernedoodle breeder texas',
    'bernedoodle wichita falls',
    'mini bernedoodle puppies',
    'bernedoodle puppies for sale',
    'north texas bernedoodle',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Texoma Bernedoodles',
    images: ['/og-image.jpg'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={nunito.variable}>
      <body className="font-sans antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'Texoma Bernedoodles',
              description: 'Bernedoodle puppy breeder in Wichita Falls, Texas',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Wichita Falls',
                addressRegion: 'TX',
                addressCountry: 'US',
              },
              url: 'https://texomabernedoodles.com',
            }),
          }}
        />
      </body>
    </html>
  )
}
