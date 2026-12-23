import { PropertyCard } from '@/components/cards'
import { Empty, PageHead, SectionHead } from '@/components/ui'
import { getProperties, getRentals } from '~sanity/lib/data'
import { pageMeta } from '@/lib/seo'

export const revalidate = 60
export const metadata = pageMeta('BC வீடு விற்பனை & வாடகை', '/real-estate')

export default async function RealEstatePage() {
  const [properties, rentals] = await Promise.all([getProperties(30), getRentals(30)])
  return (
    <>
      <PageHead ta="வீடு & வாடகை" en="Real estate" intro="பிரிட்டிஷ் கொலம்பியாவில் விற்பனைக்கும் வாடகைக்கும் உள்ள வீடுகள்." />
      <div className="wrap space-y-14 py-10">
        <section aria-labelledby="sale">
          <div id="sale"><SectionHead ta="விற்பனைக்கு" en="For sale" /></div>
          {properties.length ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{properties.map((p) => <PropertyCard key={p._id} item={p} />)}</div> : <Empty title="விற்பனை விளம்பரங்கள் இல்லை" />}
        </section>
        <section aria-labelledby="rent">
          <div id="rent"><SectionHead ta="வாடகைக்கு" en="For rent" /></div>
          {rentals.length ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{rentals.map((r) => <PropertyCard key={r._id} item={r} />)}</div> : <Empty title="வாடகை விளம்பரங்கள் இல்லை" />}
        </section>
      </div>
    </>
  )
}
