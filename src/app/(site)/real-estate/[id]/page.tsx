import { notFound } from 'next/navigation'
import Cover from '@/components/Cover'
import { PageHead } from '@/components/ui'
import { JsonLd, abs, pageMeta } from '@/lib/seo'
import { getProperties, getRentals } from '~sanity/lib/data'

export const revalidate = 60

type Props = { params: Promise<{ id: string }> }

async function findListing(id: string) {
  const [sales, rentals] = await Promise.all([getProperties(200), getRentals(200)])
  const sale = sales.find((p) => p._id === id)
  const item = sale || rentals.find((r) => r._id === id)
  return item && { ...item, kind: sale ? 'விற்பனை' : 'வாடகை' }
}

export async function generateMetadata({ params }: Props) {
  const item = await findListing((await params).id)
  if (!item) return {}
  const title = [item.title, item.city, item.kind].filter(Boolean).join(' | ')
  return pageMeta(title, `/real-estate/${item._id}`, [title, item.price].filter(Boolean).join(' | '))
}

export default async function ListingPage({ params }: Props) {
  const item = await findListing((await params).id)
  if (!item) notFound()

  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'RealEstateListing', name: item.title, url: abs(`/real-estate/${item._id}`) }} />
      <PageHead ta={item.title} en={item.kind} />
      <div className="wrap max-w-3xl py-10">
        <Cover image={item.image} label={item.title} priority sizes="768px" className="aspect-[16/9] w-full" />
        <p className="mt-6 text-2xl font-extrabold text-blue">{item.price}</p>
        <p>{item.city}</p>
        <p>{item.beds ?? '-'} படுக்கையறை · {item.baths ?? '-'} குளியலறை</p>
      </div>
    </>
  )
}