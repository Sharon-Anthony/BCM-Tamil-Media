import { RestaurantCard } from '@/components/cards'
import { Empty, PageHead } from '@/components/ui'
import { getRestaurants } from '~sanity/lib/data'
import { JsonLd, pageMeta } from '@/lib/seo'

export const revalidate = 60
export const metadata = pageMeta('BC தமிழ் உணவகங்கள்', '/restaurants')

export default async function RestaurantsPage() {
  const items = await getRestaurants(60)
  return (
    <>
    <JsonLd data={{
  '@context': 'https://schema.org',
  '@graph': items.map((r) => ({
    '@type': 'Restaurant',
    name: r.name,
    telephone: r.phone,
    address: r.address,
  })),
}} />
      <PageHead ta="BC Focus உணவகங்கள்" en="Restaurants & offers" intro="நம் வாசகர்களுக்கான சிறப்புச் சலுகைகளுடன் தமிழ் உணவகங்கள்." />
      <div className="wrap py-10">
        {items.length ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{items.map((r) => <RestaurantCard key={r._id} item={r} />)}</div> : <Empty title="உணவகங்கள் இன்னும் சேர்க்கப்படவில்லை" />}
      </div>
    </>
  )
}
