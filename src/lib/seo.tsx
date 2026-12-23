import type { Metadata } from 'next'
import { site } from '@/lib/site'

export const abs = (path: string) => new URL(path, site.url).toString()

export function pageMeta(title: string, path: string, description = site.description): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, locale: 'ta_CA', type: 'website', images: ['/opengraph-image'] },
    twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image'] },
  }
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}