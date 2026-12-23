import type { MetadataRoute } from 'next'
import { nav } from '@/lib/site'
import { abs } from '@/lib/seo'
import { getEvents, getPosts, getProperties, getRentals } from '~sanity/lib/data'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const paths = [...nav.map((n) => n.href), '/news', '/classes', '/real-estate', '/directory']
    const posts = await getPosts({ limit: 1000 })
    const events = await getEvents(200)
    const listings = [...(await getProperties(200)), ...(await getRentals(200))]
    return [
        ...paths.map((p) => ({ url: abs(p) })),
        ...posts.map((p) => ({ url: abs(`/news/${p.slug}`), lastModified: p.publishedAt })),
        ...events.map((e) => ({ url: abs(`/events/${e._id}`) })),
        ...listings.map((l) => ({ url: abs(`/real-estate/${l._id}`) })),
    ]
}