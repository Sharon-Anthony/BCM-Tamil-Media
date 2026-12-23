import type { Metadata, Viewport } from 'next'
import { site, socials } from '@/lib/site'
import { JsonLd, abs } from '@/lib/seo'
import { Mukta_Malar, Noto_Serif_Tamil } from 'next/font/google'
import { GoogleAnalytics } from '@next/third-parties/google'

const sans = Mukta_Malar({ subsets: ['tamil', 'latin'], weight: ['300', '400', '500', '600', '700', '800'], variable: '--font-sans', display: 'swap' })
const display = Noto_Serif_Tamil({ subsets: ['tamil', 'latin'], variable: '--font-display', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.nameTa} | ${site.tagline}`, template: `%s | ${site.nameTa}` },
  description: site.description,
  openGraph: { siteName: site.name, locale: 'ta_CA', type: 'website' },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true, googleBot: { 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
}

export const viewport: Viewport = { themeColor: '#063b78' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ta" className={`${sans.variable} ${display.variable}`}>

      <body>
  <JsonLd data={{
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'NewsMediaOrganization', '@id': abs('/#org'), name: site.name, alternateName: site.nameTa, url: abs('/'), areaServed: 'British Columbia', logo: abs('/logo.png'), sameAs: socials.map((s) => s.href).filter((h) => h.startsWith('http')) },
      { '@type': 'WebSite', name: site.name, url: abs('/'), inLanguage: 'ta', publisher: { '@id': abs('/#org') } },
    ],
  }} />
  {children}
  {process.env.NEXT_PUBLIC_GA_ID && <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />}
</body>
    </html>
  )
}
