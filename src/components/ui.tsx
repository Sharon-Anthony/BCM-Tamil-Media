import Link from 'next/link'
import type { Category } from '@/lib/types'

export function SectionHead({ ta, en, href, tone = 'light' }: { ta: string; en?: string; href?: string; tone?: 'light' | 'dark' }) {
  return (
    <div className={`mb-6 flex items-end justify-between gap-4 border-b-2 pb-2 ${tone === 'dark' ? 'border-white/25' : 'border-blue'}`}>
      <div className="flex items-baseline gap-3">
        <span className="inline-block h-6 w-1.5 translate-y-1 bg-red" aria-hidden />
        <h2 className="text-2xl font-extrabold sm:text-3xl">{ta}</h2>
        {en && <span className={`hidden text-sm sm:inline ${tone === 'dark' ? 'text-white/60' : 'text-mute'}`}>{en}</span>}
      </div>
      {href && (
        <Link href={href} className={`shrink-0 font-semibold hover:underline ${tone === 'dark' ? 'text-white' : 'text-blue'}`}>
          அனைத்தும் ›
        </Link>
      )}
    </div>
  )
}

export function PageHead({ ta, en, intro }: { ta: string; en: string; intro?: string }) {
  return (
    <div className="bg-blue text-white">
      <div className="wrap py-10 sm:py-14">
        <p className="text-white/70">{en}</p>
        <h1 className="mt-1 text-4xl font-black sm:text-5xl">{ta}</h1>
        {intro && <p className="mt-3 max-w-2xl text-lg text-white/85">{intro}</p>}
      </div>
    </div>
  )
}

export function CategoryTag({ category, light = false }: { category?: Category; light?: boolean }) {
  if (!category) return null
  return (
    <span className={`inline-flex items-center gap-1.5 text-sm font-bold ${light ? 'text-white' : 'text-red'}`}>
      <span className={`h-2 w-2 ${light ? 'bg-red' : 'bg-red'}`} aria-hidden />
      {category.title}
    </span>
  )
}

export function Empty({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="border border-dashed border-line bg-white px-6 py-14 text-center">
      <p className="font-display text-xl font-bold text-blue">{title}</p>
      {hint && <p className="mt-1 text-mute">{hint}</p>}
    </div>
  )
}
