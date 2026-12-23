import Image from 'next/image'
import Link from 'next/link'
import type { Business, ClassItem, CommunityEvent, Post, Property, Rental, Restaurant, Video } from '@/lib/types'
import { fmtDate, telHref, timeAgo, youtubeId } from '@/lib/format'
import Cover from './Cover'
import { CategoryTag } from './ui'

/* ---------- News ---------- */

export function PostRow({ post }: { post: Post }) {
  return (
    <article className="group grid grid-cols-[1fr_112px] gap-4 border-b border-line py-5 sm:grid-cols-[1fr_200px] sm:gap-6 first:pt-0">
      <div>
        <CategoryTag category={post.category} />
        <h3 className="mt-1 text-lg font-bold sm:text-xl">
          <Link href={`/news/${post.slug}`} className="link-title">{post.title}</Link>
        </h3>
        {post.excerpt && <p className="mt-1.5 hidden text-mute sm:line-clamp-2">{post.excerpt}</p>}
        <p className="mt-2 text-sm text-mute">{timeAgo(post.publishedAt)}</p>
      </div>
      <Link href={`/news/${post.slug}`} tabIndex={-1} aria-hidden>
        <Cover image={post.image} label={post.title} className="aspect-[4/3] w-full" sizes="200px" />
      </Link>
    </article>
  )
}

export function PostTile({ post }: { post: Post }) {
  return (
    <article className="group">
      <Link href={`/news/${post.slug}`} tabIndex={-1} aria-hidden>
        <Cover image={post.image} label={post.title} className="aspect-[16/10] w-full" sizes="(min-width:1024px) 30vw, 100vw" />
      </Link>
      <div className="mt-3">
        <CategoryTag category={post.category} />
        <h3 className="mt-1 text-lg font-bold">
          <Link href={`/news/${post.slug}`} className="link-title">{post.title}</Link>
        </h3>
        <p className="mt-1.5 text-sm text-mute">{timeAgo(post.publishedAt)}</p>
      </div>
    </article>
  )
}

export function PostCompact({ post }: { post: Post }) {
  return (
    <article className="group grid grid-cols-[96px_1fr] gap-3 border-b border-line py-3.5 last:border-0 lg:py-4">
      <Link href={`/news/${post.slug}`} tabIndex={-1} aria-hidden>
        <Cover image={post.image} label={post.title} className="aspect-square w-full" sizes="96px" />
      </Link>
      <div>
        <CategoryTag category={post.category} />
        <h3 className="mt-0.5 font-bold leading-snug">
          <Link href={`/news/${post.slug}`} className="link-title">{post.title}</Link>
        </h3>
      </div>
    </article>
  )
}

/* ---------- Video ---------- */

export function VideoCard({ video, dark = false }: { video: Video; dark?: boolean }) {
  const id = youtubeId(video.youtubeUrl)
  const thumb = !video.image && id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null
  const inner = (
    <>
      <div className="relative">
        <Cover image={video.image} src={thumb} label={video.title} className="aspect-video w-full" sizes="(min-width:1024px) 25vw, 80vw" />
        <span className="absolute bottom-0 left-0 grid h-12 w-12 place-items-center bg-red text-white transition-transform group-hover:scale-110">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M7 4.5v15l13-7.5z" /></svg>
        </span>
        {video.duration && (
          <span className="absolute bottom-2 right-2 bg-black/75 px-1.5 text-sm font-semibold text-white">{video.duration}</span>
        )}
      </div>
      <h3 className="mt-3 font-bold leading-snug"><span className="link-title">{video.title}</span></h3>
      {video.date && <p className={`mt-1 text-sm ${dark ? 'text-white/60' : 'text-mute'}`}>{fmtDate(video.date)}</p>}
    </>
  )
  return video.youtubeUrl ? (
    <a href={video.youtubeUrl} target="_blank" rel="noopener noreferrer" className="group block" aria-label={`${video.title} (YouTube இல் திறக்கும்)`}>{inner}</a>
  ) : (
    <div className="group block">{inner}</div>
  )
}

/* ---------- Events ---------- */

export function EventItem({ event }: { event: CommunityEvent }) {
  const day = fmtDate(event.date, { day: 'numeric' })
  const month = fmtDate(event.date, { month: 'short' })
  const weekday = fmtDate(event.date, { weekday: 'long' })
  return (
    <li className="grid grid-cols-[72px_1fr] gap-4 border-b border-line py-4 last:border-0">
      <time dateTime={event.date} className="flex flex-col items-center justify-center bg-blue py-2 text-white">
        <span className="font-display text-3xl font-black leading-none">{day}</span>
        <span className="mt-1 text-sm">{month}</span>
      </time>
      <div>
        <h3 className="text-lg font-bold leading-snug">
          <Link href={`/events/${event._id}`} className="link-title">{event.title}</Link>
        </h3>
        <p className="mt-0.5 text-mute">
          {weekday}{event.time ? `, ${event.time}` : ''}
        </p>
        {event.venue && (
          <p className="mt-0.5 flex items-center gap-1.5 text-mute">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" className="text-red" aria-hidden><path d="M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z" /></svg>
            {event.venue}
          </p>
        )}
      </div>
    </li>
  )
}

/* ---------- Real estate ---------- */

function Spec({ n, label }: { n?: number; label: string }) {
  return n || n === 0 ? <span><b className="text-ink">{n}</b> {label}</span> : null
}

export function PropertyCard({ item }: { item: Property | Rental }) {
  const sqft = 'sqft' in item ? item.sqft : undefined
  return (
    <article className="group overflow-hidden border border-line bg-white">
      <div className="relative">
        <Cover image={item.image} label={item.title} className="aspect-[16/10] w-full sm:aspect-[4/3]" sizes="(min-width:1024px) 30vw, 100vw" />
        {item.city && <span className="absolute left-0 top-3 bg-white px-3 py-1 text-sm font-bold text-blue">{item.city}</span>}
      </div>
      <div className="p-4">
        {item.price && <p className="font-display text-2xl font-black text-blue">{item.price}</p>}
        <h3 className="mt-1 font-bold leading-snug">
          <Link href={`/real-estate/${item._id}`} className="link-title">{item.title}</Link>
        </h3>
        <p className="mt-2 flex flex-wrap gap-x-4 text-sm text-mute">
          <Spec n={item.beds} label="படுக்கை" />
          <Spec n={item.baths} label="குளியல்" />
          <Spec n={sqft} label="ச.அடி" />
        </p>
      </div>
    </article>
  )
}

/* ---------- Classes ---------- */

export function ClassCard({ item }: { item: ClassItem }) {
  return (
    <article className="grid grid-cols-[84px_1fr] items-center gap-4 border border-line bg-white p-3">
      <Cover image={item.image} label={item.title} className="aspect-square w-full" sizes="84px" />
      <div>
        <h3 className="font-bold leading-snug">{item.title}</h3>
        {item.phone && (
          <a href={telHref(item.phone)} className="mt-1 inline-flex items-center gap-1.5 font-semibold text-blue hover:text-red">
            <PhoneIcon /> {item.phone}
          </a>
        )}
      </div>
    </article>
  )
}

/* ---------- BC Focus restaurants ---------- */

export function RestaurantCard({ item }: { item: Restaurant }) {
  return (
    <article className="flex flex-col overflow-hidden border border-line bg-white">
      <Cover image={item.image} label={item.name} className="aspect-[16/9] w-full" sizes="(min-width:1024px) 30vw, 100vw" />
      <div className="flex-1 p-4">
        <h3 className="text-xl font-extrabold text-blue">{item.name}</h3>
        {item.tagline && <p className="text-mute">{item.tagline}</p>}
        {item.address && <p className="mt-2 text-sm">{item.address}</p>}
        {item.phone && (
          <a href={telHref(item.phone)} className="mt-1 inline-flex items-center gap-1.5 font-semibold text-blue hover:text-red">
            <PhoneIcon /> {item.phone}
          </a>
        )}
      </div>
      {item.offer && (
        <div className="relative border-t-2 border-dashed border-red bg-red/[0.06] px-4 py-3">
          <span className="absolute -left-2.5 -top-[11px] h-5 w-5 rounded-full bg-paper" aria-hidden />
          <span className="absolute -right-2.5 -top-[11px] h-5 w-5 rounded-full bg-paper" aria-hidden />
          <p className="font-bold text-red">{item.offer}</p>
        </div>
      )}
    </article>
  )
}

/* ---------- Directory ---------- */

export function BusinessRow({ item }: { item: Business }) {
  return (
    <li className="grid gap-x-4 gap-y-0.5 border-b border-line py-3 sm:grid-cols-[1fr_auto] last:border-0">
      <div>
        <h3 className="font-bold">{item.name}</h3>
        <p className="text-sm text-mute">
          {item.category}{item.category && item.address ? ' – ' : ''}{item.address}
        </p>
      </div>
      {item.phone && (
        <a href={telHref(item.phone)} className="inline-flex items-center gap-1.5 self-center font-semibold text-blue hover:text-red">
          <PhoneIcon /> {item.phone}
        </a>
      )}
    </li>
  )
}

function PhoneIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11 11 0 003.5.56 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.2.2 2.4.56 3.5a1 1 0 01-.25 1z" />
    </svg>
  )
}
