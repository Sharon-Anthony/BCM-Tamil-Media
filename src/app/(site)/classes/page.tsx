import { ClassCard } from '@/components/cards'
import { Empty, PageHead } from '@/components/ui'
import { getClasses } from '~sanity/lib/data'
import { pageMeta } from '@/lib/seo'

export const revalidate = 60
export const metadata = pageMeta('BC தமிழ் வகுப்புகள்', '/classes')

export default async function ClassesPage() {
  const items = await getClasses(60)
  return (
    <>
      <PageHead ta="வகுப்புகள்" en="Classes" intro="மொழி, கலை, இசை மற்றும் கல்வி வகுப்புகள். அழைக்க தொலைபேசி எண்ணைத் தொடவும்." />
      <div className="wrap py-10">
        {items.length ? <div className="grid gap-4 md:grid-cols-2">{items.map((c) => <ClassCard key={c._id} item={c} />)}</div> : <Empty title="வகுப்பு விளம்பரங்கள் இல்லை" />}
      </div>
    </>
  )
}
