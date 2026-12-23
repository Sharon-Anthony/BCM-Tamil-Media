import type { Metadata } from 'next'
import { PortableText } from 'next-sanity'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Cover from '@/components/Cover'
import ShareButtons from '@/components/ShareButtons'
import { PostTile } from '@/components/cards'
import { CategoryTag } from '@/components/ui'
import { fmtDate } from '@/lib/format'
import { getPost } from '~sanity/lib/data'
import { imageUrl } from '~sanity/lib/image'
import { JsonLd, abs } from '@/lib/seo'
import { site } from '@/lib/site'

export const revalidate = 60

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const data = await getPost(slug)
  if (!data) return { title: 'செய்தி கிடைக்கவில்லை' }
  const img = imageUrl(data.post.image, 1200)
  const { title, excerpt: description, publishedAt } = data.post
  const url = `/news/${slug}`
  const images = [img || '/opengraph-image']
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: site.name, locale: 'ta_CA', type: 'article', publishedTime: publishedAt, images },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const data = await getPost(slug)
  if (!data) notFound()
  const { post, related } = data

  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'NewsArticle',
            headline: post.title,
            description: post.excerpt,
            datePublished: post.publishedAt,
            inLanguage: 'ta',
            image: [abs(imageUrl(post.image, 1200) || '/opengraph-image')],
            mainEntityOfPage: abs(`/news/${slug}`),
            author: post.author ? { '@type': 'Person', name: post.author } : { '@type': 'Organization', name: site.name, url: abs('/') },
            dateModified: post._updatedAt || post.publishedAt,
            publisher: { '@id': abs('/#org') },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [['முகப்பு', '/'], ['செய்திகள்', '/news'], [post.title, `/news/${slug}`]]
              .map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
          },
        ],
      }} />
      <article className="wrap max-w-[860px] pt-8">
        <nav aria-label="பிரெட்க்ரம்ப்" className="mb-4 text-sm text-mute">
          <Link href="/" className="hover:underline">முகப்பு</Link> / <Link href="/news" className="hover:underline">செய்திகள்</Link>
        </nav>
        <CategoryTag category={post.category} />
        <h1 className="mt-2 text-3xl font-black text-blue sm:text-[2.6rem] sm:leading-[1.4]">{post.title}</h1>
        {post.excerpt && <p className="mt-4 text-xl text-mute">{post.excerpt}</p>}
        <p className="mt-4 border-y border-line py-3 text-sm text-mute">
          {post.author && <span>{post.author} · </span>}
          <time dateTime={post.publishedAt}>{fmtDate(post.publishedAt, { day: 'numeric', month: 'long', year: 'numeric', hour: 'numeric', minute: '2-digit' })}</time>
          {typeof post.views === 'number' && <span> · {post.views.toLocaleString('ta-IN')} வாசிப்புகள்</span>}
        </p>

        <Cover image={post.image} label={post.title} priority sizes="860px" className="mt-6 aspect-[16/9] w-full" />

        <div className="prose-ta mt-8 text-[1.15rem] leading-[1.95]">
          {post.body?.length ? (
            <PortableText
              value={post.body}
              components={{
                types: {
                  image: ({ value }: any) => {
                    const src = imageUrl(value, 1400)
                    // eslint-disable-next-line @next/next/no-img-element
                    return src ? <img src={src} alt={value.alt || ''} loading="lazy" /> : null
                  },
                },
              }}
            />
          ) : (
            <p>{post.excerpt}</p>
          )}
        </div>

        <div className="mt-8 border-t border-line pt-6"><ShareButtons title={post.title} /></div>
      </article>

      {related.length > 0 && (
        <section className="wrap mt-16">
          <h2 className="mb-6 border-b-2 border-blue pb-2 text-2xl font-extrabold">தொடர்புடைய செய்திகள்</h2>
          <div className="grid gap-6 md:grid-cols-3">{related.map((p) => <PostTile key={p._id} post={p} />)}</div>
        </section>
      )}
    </>
  )
}
