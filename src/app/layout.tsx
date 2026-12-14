import type { Metadata, Viewport } from 'next'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.nameTa} | ${site.tagline}`, template: `%s | ${site.nameTa}` },
  description: site.description,
  openGraph: { siteName: site.name, locale: 'ta_IN', type: 'website' },
}

export const viewport: Viewport = { themeColor: '#063b78' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ta">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Mukta+Malar:wght@300;400;500;600;700;800&family=Noto+Serif+Tamil:wght@500;700;800;900&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
