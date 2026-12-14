import { client, hasSanity } from './client'
import { q } from './queries'
import * as demo from './demo'
import type {
  Breaking, Business, Category, ClassItem, CommunityEvent, Post, Property, Rental, Restaurant, Video,
} from '@/lib/types'

async function run<T>(query: string, params: Record<string, unknown>, empty: T): Promise<T> {
  try {
    return await client.fetch<T>(query, params, { next: { revalidate: 60, tags: ['sanity'] } })
  } catch (err) {
    console.error('[sanity] fetch failed:', err)
    return empty
  }
}

const today = () => new Date().toISOString().slice(0, 10)
const byDateDesc = (a?: string, b?: string) => (b || '').localeCompare(a || '')

export const isDemo = !hasSanity

export async function getBreaking(): Promise<Breaking[]> {
  return hasSanity ? run(q.breaking, {}, []) : demo.demoBreaking
}

export async function getCategories(): Promise<Category[]> {
  return hasSanity ? run(q.categories, {}, []) : demo.demoCategories
}

export async function getPosts(opts: { category?: string; limit?: number } = {}): Promise<Post[]> {
  const { category = '', limit = 20 } = opts
  if (hasSanity) return run(q.posts, { category, limit }, [])
  return demo.demoPosts.filter((p) => !category || p.category?.slug === category).slice(0, limit)
}

export async function getPopular(limit = 5): Promise<Post[]> {
  if (hasSanity) return run(q.popular, { limit }, [])
  return [...demo.demoPosts].sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, limit)
}

export async function getPost(slug: string): Promise<{ post: Post; related: Post[] } | null> {
  if (hasSanity) {
    const post = await run<Post | null>(q.post, { slug }, null)
    if (!post) return null
    const related = await run<Post[]>(q.related, { slug, category: post.category?.slug || '' }, [])
    return { post, related }
  }
  const post = demo.demoPosts.find((p) => p.slug === slug)
  if (!post) return null
  const related = demo.demoPosts.filter((p) => p.slug !== slug && p.category?.slug === post.category?.slug).slice(0, 3)
  return { post, related: related.length ? related : demo.demoPosts.filter((p) => p.slug !== slug).slice(0, 3) }
}

export async function getVideos(limit = 12): Promise<Video[]> {
  if (hasSanity) return run(q.videos, { limit }, [])
  return [...demo.demoVideos].sort((a, b) => byDateDesc(a.date, b.date)).slice(0, limit)
}

export async function getEvents(limit = 12): Promise<CommunityEvent[]> {
  if (hasSanity) return run(q.events, { limit, today: today() }, [])
  return demo.demoEvents.filter((e) => e.date >= today()).slice(0, limit)
}

export async function getProperties(limit = 12): Promise<Property[]> {
  return hasSanity ? run(q.properties, { limit }, []) : demo.demoProperties.slice(0, limit)
}

export async function getRentals(limit = 12): Promise<Rental[]> {
  return hasSanity ? run(q.rentals, { limit }, []) : demo.demoRentals.slice(0, limit)
}

export async function getClasses(limit = 24): Promise<ClassItem[]> {
  return hasSanity ? run(q.classes, { limit }, []) : demo.demoClasses.slice(0, limit)
}

export async function getRestaurants(limit = 24): Promise<Restaurant[]> {
  return hasSanity ? run(q.restaurants, { limit }, []) : demo.demoRestaurants.slice(0, limit)
}

export async function getBusinesses(limit = 100): Promise<Business[]> {
  return hasSanity ? run(q.businesses, { limit }, []) : demo.demoBusinesses.slice(0, limit)
}
