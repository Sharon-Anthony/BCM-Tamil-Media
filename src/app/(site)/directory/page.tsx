import { BusinessRow } from '@/components/cards'
import { Empty, PageHead } from '@/components/ui'
import type { Business } from '@/lib/types'
import { getBusinesses } from '~sanity/lib/data'
import { JsonLd, pageMeta } from '@/lib/seo'

export const revalidate = 60
export const metadata = pageMeta('BC தமிழ் வணிக விவரக்குறிப்பு', '/directory')

export default async function DirectoryPage() {
  const items = await getBusinesses()
  const groups = new Map<string, Business[]>()
  for (const b of items) {
    const key = b.category || 'மற்றவை'
    groups.set(key, [...(groups.get(key) || []), b])
  }
  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@graph': items.map((b) => ({
          '@type': 'LocalBusiness',
          name: b.name,
          telephone: b.phone,
          address: b.address,
        })),
      }} />
      <PageHead ta="வணிக விவரக்குறிப்பு" en="Business directory" intro="நம்பகமான தமிழ் வணிகங்கள் மற்றும் சேவைகள், வகை வாரியாக." />
      <div className="wrap max-w-4xl py-10">
        {items.length ? (
          <div className="space-y-10">
            {[...groups].map(([cat, list]) => (
              <section key={cat}>
                <h2 className="mb-2 border-b-2 border-blue pb-1 text-xl font-extrabold">{cat}</h2>
                <ul className="bg-white px-4">{list.map((b) => <BusinessRow key={b._id} item={b} />)}</ul>
              </section>
            ))}
          </div>
        ) : <Empty title="வணிகங்கள் இன்னும் சேர்க்கப்படவில்லை" />}
      </div>
    </>
  )
}
