import Image from 'next/image'
import type { SanityImage } from '@/lib/types'
import { firstGrapheme } from '@/lib/format'
import { focalPoint, imageUrl } from '~sanity/lib/image'

const tones = [
  'bg-gradient-to-br from-blue to-blue-dark',
  'bg-gradient-to-br from-blue-2 to-blue',
  'bg-gradient-to-br from-blue-dark to-[#0b1f3d]',
  'bg-gradient-to-br from-[#7a1220] to-blue-dark',
]

function pick(label: string) {
  let h = 0
  for (const c of label) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return tones[h % tones.length]
}

/** Editor's photo when present; otherwise a typographic cover built from the title's first letter. */
export default function Cover({
  image, label, className = '', sizes = '(min-width:1024px) 40vw, 100vw', src, priority = false,
}: {
  image?: SanityImage; label: string; className?: string; sizes?: string; src?: string | null; priority?: boolean
}) {
  const url = src || imageUrl(image, 1200)
  if (url) {
    return (
      <div className={`relative overflow-hidden bg-blue-dark ${className}`}>
        <Image src={url} alt="" fill sizes={sizes} priority={priority} className="object-cover" style={{ objectPosition: focalPoint(image) }} />
      </div>
    )
  }
  return (
    <div aria-hidden className={`relative overflow-hidden [container-type:size] ${pick(label)} ${className}`}>
      <span className="pointer-events-none absolute -bottom-[0.22em] right-[-0.02em] select-none font-display text-[85cqh] font-black leading-none text-white/10">
        {firstGrapheme(label)}
      </span>
    </div>
  )
}
