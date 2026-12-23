import { notFound } from 'next/navigation'
import { PageHead } from '@/components/ui'
import { fmtDate } from '@/lib/format'
import { JsonLd, abs, pageMeta } from '@/lib/seo'
import { getEvents } from '~sanity/lib/data'

export const revalidate = 60

type Props = { params: Promise<{ id: string }> }

const findEvent = async (id: string) => (await getEvents(200)).find((e) => e._id === id)

export async function generateMetadata({ params }: Props) {
  const event = await findEvent((await params).id)
  if (!event) return {}
  return pageMeta(event.title, `/events/${event._id}`, [event.title, event.date, event.venue].filter(Boolean).join(' | '))
}

export default async function EventPage({ params }: Props) {
  const event = await findEvent((await params).id)
  if (!event) notFound()
  const day = fmtDate(event.date, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'Event',
        name: event.title,
        startDate: event.date,
        eventStatus: 'https://schema.org/EventScheduled',
        url: abs(`/events/${event._id}`),
        location: {
          '@type': 'Place',
          name: event.venue || 'British Columbia',
          address: { '@type': 'PostalAddress', addressRegion: 'BC', addressCountry: 'CA' },
        },
      }} />
      <PageHead ta={event.title} en="Community event" />
      <div className="wrap max-w-3xl py-10">
        <p><strong>தேதி:</strong> {day}</p>
        {event.time && <p><strong>நேரம்:</strong> {event.time}</p>}
        {event.venue && <p><strong>இடம்:</strong> {event.venue}</p>}
      </div>
    </>
  )
}