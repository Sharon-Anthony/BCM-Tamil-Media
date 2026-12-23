import { EventItem } from '@/components/cards'
import { Empty, PageHead } from '@/components/ui'
import { getEvents } from '~sanity/lib/data'
import { pageMeta } from '@/lib/seo'

export const revalidate = 60
export const metadata = pageMeta('BC தமிழ் நிகழ்வுகள்', '/events')

export default async function EventsPage() {
  const events = await getEvents(50)
  return (
    <>
      <PageHead ta="நிகழ்வுகள்" en="Community events" intro="வரவிருக்கும் தமிழ் சமூக நிகழ்வுகள், தேதி வரிசையில்." />
      <div className="wrap max-w-3xl py-10">
        {events.length ? <ul className="border-y border-line bg-white px-4">{events.map((e) => <EventItem key={e._id} event={e} />)}</ul> : <Empty title="வரவிருக்கும் நிகழ்வுகள் இல்லை" hint="புதிய நிகழ்வுகள் சேர்க்கப்பட்டவுடன் இங்கே தோன்றும்." />}
      </div>
    </>
  )
}
