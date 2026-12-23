import type { Metadata } from 'next'
import Link from 'next/link'
import { PostRow } from '@/components/cards'
import { Empty, PageHead } from '@/components/ui'
import { getCategories, getPosts } from '~sanity/lib/data'
import { pageMeta } from '@/lib/seo'
import { nav } from '@/lib/site'

export const revalidate = 60
export async function generateMetadata({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams
  const item = nav.find((n) => n.href === `/news?category=${category}`)
  return item ? pageMeta(item.ta, item.href) : pageMeta('செய்திகள்', '/news')
}

export default async function NewsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category = '' } = await searchParams
  const [categories, posts] = await Promise.all([getCategories(), getPosts({ category, limit: 40 })])
  const chip = (active: boolean) =>
    `whitespace-nowrap border px-4 py-1.5 font-semibold transition-colors ${active ? 'border-blue bg-blue text-white' : 'border-line bg-white hover:border-blue hover:text-blue'}`

  return (
    <>
      <PageHead ta="செய்திகள்" en="News" intro="உள்ளூர், கனடா, இலங்கை மற்றும் உலகச் செய்திகள் ஒரே இடத்தில்." />
      <div className="wrap py-8">
        <nav aria-label="வகைகள்" className="hide-scroll -mx-4 mb-8 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <Link href="/news" className={chip(!category)} aria-current={!category ? 'page' : undefined}>அனைத்தும்</Link>
          {categories.map((c) => (
            <Link key={c.slug} href={`/news?category=${c.slug}`} className={chip(category === c.slug)} aria-current={category === c.slug ? 'page' : undefined}>
              {c.title}
            </Link>
          ))}
        </nav>
        <div className="max-w-4xl">
          {posts.length ? posts.map((p) => <PostRow key={p._id} post={p} />) : <Empty title="இந்த வகையில் செய்திகள் இல்லை" hint="வேறொரு வகையைத் தேர்ந்தெடுக்கவும்." />}
        </div>
      </div>
    </>
  )
}
