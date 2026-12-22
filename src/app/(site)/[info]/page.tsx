import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageHead } from '@/components/ui'
import { site } from '@/lib/site'

// Replace the text with the client's own content
const pages: Record<string, { ta: string; en: string; text: string }> = {
  about: { ta: 'எங்களை பற்றி', en: 'About us', text: site.description },
  contact: { ta: 'தொடர்பு கொள்ள', en: 'Contact', text: 'தொடர்பு விவரங்கள் விரைவில்.' },
  advertise: { ta: 'விளம்பரம்', en: 'Advertise', text: 'விளம்பர விவரங்கள் விரைவில்.' },
  privacy: { ta: 'தனியுரிமை கொள்கை', en: 'Privacy policy', text: 'தனியுரிமைக் கொள்கை விரைவில்.' },
}

type Props = { params: Promise<{ info: string }> }

export const dynamicParams = false
export const generateStaticParams = () => Object.keys(pages).map((info) => ({ info }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: pages[(await params).info]?.ta }
}

export default async function InfoPage({ params }: Props) {
  const page = pages[(await params).info]
  if (!page) notFound()
  return (
    <>
      <PageHead ta={page.ta} en={page.en} />
      <div className="wrap max-w-3xl py-10">
        <p>{page.text}</p>
        {site.email && <p className="mt-4"><a className="font-bold text-blue underline" href={`mailto:${site.email}`}>{site.email}</a></p>}
      </div>
    </>
  )
}
