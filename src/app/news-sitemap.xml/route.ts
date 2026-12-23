import { site } from '@/lib/site'
import { abs } from '@/lib/seo'
import { getPosts } from '~sanity/lib/data'

export const revalidate = 600

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export async function GET() {
  const since = Date.now() - 48 * 60 * 60 * 1000
  const posts = (await getPosts({ limit: 1000 })).filter((p) => new Date(p.publishedAt).getTime() > since)
  const urls = posts.map((p) => `<url><loc>${esc(abs(`/news/${p.slug}`))}</loc><news:news><news:publication><news:name>${esc(site.name)}</news:name><news:language>ta</news:language></news:publication><news:publication_date>${p.publishedAt}</news:publication_date><news:title>${esc(p.title)}</news:title></news:news></url>`).join('')
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">${urls}</urlset>`, { headers: { 'Content-Type': 'application/xml' } })
}