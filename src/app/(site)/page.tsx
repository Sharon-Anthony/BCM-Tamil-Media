import Link from 'next/link'
import Cover from '@/components/Cover'
import Ticker from '@/components/Ticker'
import { BusinessRow, ClassCard, EventItem, PostCompact, PostRow, PropertyCard, RestaurantCard, VideoCard } from '@/components/cards'
import { CategoryTag, Empty, SectionHead } from '@/components/ui'
import { timeAgo } from '@/lib/format'
import {
  getBreaking, getBusinesses, getClasses, getEvents, getPopular, getPosts, getProperties, getRentals, getRestaurants, getVideos,
} from '~sanity/lib/data'
export const metadata = { alternates: { canonical: '/' } }

export const revalidate = 60

export default async function Home() {
  const [breaking, posts, popular, events, videos, properties, rentals, restaurants, classes, businesses] = await Promise.all([
    getBreaking(), getPosts({ limit: 12 }), getPopular(5), getEvents(4), getVideos(4),
    getProperties(3), getRentals(4), getRestaurants(3), getClasses(4), getBusinesses(5),
  ])

  const [lead, ...rest] = posts
  const side = rest.slice(0, 3)
  const latest = rest.slice(3, 9)

  return (
    <>
      <Ticker items={breaking} />

      {/* Lead story */}
      <section className="wrap pt-8">
        {lead ? (
          <div className="grid gap-6 lg:grid-cols-12">
            <article className="group relative lg:col-span-8">
              <Link href={`/news/${lead.slug}`} className="block" aria-label={lead.title}>
                <Cover image={lead.image} label={lead.title} priority sizes="(min-width:1024px) 66vw, 100vw" className="aspect-[4/3] w-full sm:aspect-[16/10]" />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-dark via-blue-dark/70 to-transparent" />
              </Link>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 text-white sm:p-8">
                <span className="mb-3 inline-block bg-red px-3 py-0.5 text-sm font-bold">{lead.category?.title ?? 'தலைப்புச் செய்தி'}</span>
                <h1 className="text-2xl font-black sm:text-4xl lg:text-[2.6rem] lg:leading-[1.35]">
                  <span className="link-title">{lead.title}</span>
                </h1>
                {lead.excerpt && <p className="mt-3 hidden max-w-2xl text-white/85 sm:block">{lead.excerpt}</p>}
                <p className="mt-3 text-sm text-white/70">{timeAgo(lead.publishedAt)}</p>
              </div>
            </article>

            <div className="lg:col-span-4">
              <h2 className="mb-1 border-b-2 border-blue pb-2 text-xl font-extrabold">மேலும் முக்கியச் செய்திகள்</h2>
              {side.map((p) => <PostCompact key={p._id} post={p} />)}
            </div>
          </div>
        ) : (
          <Empty title="செய்திகள் இன்னும் சேர்க்கப்படவில்லை" hint="Studio இல் முதல் செய்தியை வெளியிடுங்கள்." />
        )}
      </section>

      {/* Latest + sidebar */}
      <section className="wrap mt-14 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <SectionHead ta="சமீபத்திய செய்திகள்" en="Latest" href="/news" />
          {latest.length ? latest.map((p) => <PostRow key={p._id} post={p} />) : <Empty title="மேலும் செய்திகள் விரைவில்" />}
        </div>

        <aside className="space-y-10 lg:col-span-4">
          <div>
            <SectionHead ta="அதிகம் படிக்கப்பட்டவை" />
            <ol className="divide-y divide-line border-y border-line bg-white">
              {popular.map((p, i) => (
                <li key={p._id} className="group flex gap-4 px-4 py-3.5">
                  <span className="font-display text-3xl font-black leading-none text-red/90">{i + 1}</span>
                  <div>
                    <Link href={`/news/${p.slug}`} className="link-title font-bold leading-snug">{p.title}</Link>
                    {typeof p.views === 'number' && <p className="mt-0.5 text-sm text-mute">{p.views.toLocaleString('ta-IN')} வாசிப்புகள்</p>}
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <SectionHead ta="வரும் நிகழ்வுகள்" href="/events" />
            {events.length ? <ul className="border-y border-line bg-white px-3">{events.map((e) => <EventItem key={e._id} event={e} />)}</ul> : <Empty title="நிகழ்வுகள் இல்லை" />}
          </div>
        </aside>
      </section>

      {/* Video band */}
      {videos.length > 0 && (
        <section className="mt-16 bg-blue-dark py-12 text-white">
          <div className="wrap">
            <SectionHead ta="காணொளிகள்" en="Videos" href="/videos" tone="dark" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {videos.map((v) => <VideoCard key={v._id} video={v} dark />)}
            </div>
          </div>
        </section>
      )}

      {/* Real estate */}
      <section className="wrap mt-16">
        <SectionHead ta="வீடு & வாடகை" en="Real estate" href="/real-estate" />
        {properties.length ? (
          <div className="grid gap-6 md:grid-cols-3">{properties.map((p) => <PropertyCard key={p._id} item={p} />)}</div>
        ) : <Empty title="விற்பனை விளம்பரங்கள் இல்லை" />}
        {rentals.length > 0 && (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {rentals.map((r) => (
              <div key={r._id} className="border-l-4 border-red bg-white px-4 py-3">
                <p className="text-sm font-semibold text-mute">வாடகைக்கு{r.city ? ` · ${r.city}` : ''}</p>
                <p className="font-bold leading-snug">{r.title}</p>
                <p className="mt-0.5 font-display font-black text-blue">{r.price}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* BC Focus */}
      <section className="wrap mt-16">
        <SectionHead ta="BC Focus உணவகங்கள்" en="Restaurant offers" href="/restaurants" />
        {restaurants.length ? (
          <div className="grid gap-6 md:grid-cols-3">{restaurants.map((r) => <RestaurantCard key={r._id} item={r} />)}</div>
        ) : <Empty title="உணவகச் சலுகைகள் இல்லை" />}
      </section>

      {/* Classes + Directory */}
      <section className="wrap mt-16 grid gap-10 lg:grid-cols-2">
        <div>
          <SectionHead ta="வகுப்புகள்" en="Classes" href="/classes" />
          <div className="grid gap-3">{classes.map((c) => <ClassCard key={c._id} item={c} />)}</div>
        </div>
        <div>
          <SectionHead ta="வணிக விவரக்குறிப்பு" en="Directory" href="/directory" />
          <ul className="border-y border-line bg-white px-4">{businesses.map((b) => <BusinessRow key={b._id} item={b} />)}</ul>
        </div>
      </section>
    </>
  )
}
