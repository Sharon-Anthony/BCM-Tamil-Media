import type { Metadata } from 'next'
import { RestaurantCard } from '@/components/cards'
import { Empty, PageHead } from '@/components/ui'
import { getRestaurants } from '~sanity/lib/data'

export const revalidate = 60
export const metadata: Metadata = { title: 'BC Focus உணவகங்கள்' }

export default async function RestaurantsPage() {
  const items = await getRestaurants(60)
  return (
    <>
      <PageHead ta="BC Focus உணவகங்கள்" en="Restaurants & offers" intro="நம் வாசகர்களுக்கான சிறப்புச் சலுகைகளுடன் தமிழ் உணவகங்கள்." />
      <div className="wrap py-10">
        {items.length ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{items.map((r) => <RestaurantCard key={r._id} item={r} />)}</div> : <Empty title="உணவகங்கள் இன்னும் சேர்க்கப்படவில்லை" />}
      </div>
    </>
  )
}
