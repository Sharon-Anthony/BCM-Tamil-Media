import type { SanityImage } from '@/lib/types'
import { dataset, projectId } from '../env'

/** Build a cdn.sanity.io URL from an image reference (no extra dependency). */
export function imageUrl(image: SanityImage | undefined, width = 900): string | null {
  const ref = image?.asset?._ref
  if (!ref || !projectId) return null
  const match = /^image-([a-zA-Z0-9]+)-(\d+x\d+)-([a-z]+)$/.exec(ref)
  if (!match) return null
  const [, id, size, ext] = match
  return `https://cdn.sanity.io/images/${projectId}/${dataset}/${id}-${size}.${ext}?w=${width}&auto=format&q=80`
}

/** CSS object-position from the editor's hotspot. */
export function focalPoint(image: SanityImage | undefined): string {
  const h = image?.hotspot
  return h ? `${Math.round(h.x * 100)}% ${Math.round(h.y * 100)}%` : '50% 50%'
}
