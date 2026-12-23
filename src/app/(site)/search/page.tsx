import type { Metadata } from 'next'
import { PostRow } from '@/components/cards'
import { Empty, PageHead } from '@/components/ui'
import { getPosts } from '~sanity/lib/data'

export const metadata: Metadata = { title: 'தேடல்', robots: { index: false, follow: true } }

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = '' } = await searchParams
  const term = String(q).trim().toLowerCase()
  const posts = term
    ? (await getPosts({ limit: 200 })).filter((p) => `${p.title} ${p.excerpt ?? ''}`.toLowerCase().includes(term))
    : []

  return (
    <>
      <PageHead ta="தேடல்" en="Search" intro={term ? `“${q}” – ${posts.length}` : undefined} />
      <div className="wrap max-w-4xl py-8">
        {posts.length ? posts.map((p) => <PostRow key={p._id} post={p} />) : <Empty title="செய்திகள் கிடைக்கவில்லை" hint="வேறு சொல்லைத் தேடிப் பாருங்கள்." />}
      </div>
    </>
  )
}
