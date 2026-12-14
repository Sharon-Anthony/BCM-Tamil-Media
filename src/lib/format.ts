const TA = 'ta-IN'

export function fmtDate(iso?: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }) {
  if (!iso) return ''
  const d = new Date(iso.length === 10 ? `${iso}T12:00:00` : iso)
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString(TA, opts)
}

export function fmtToday() {
  return new Date().toLocaleDateString(TA, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Vancouver' })
}

export function timeAgo(iso?: string) {
  if (!iso) return ''
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60000)
  if (mins < 1) return 'இப்போது'
  if (mins < 60) return `${mins} நிமிடம் முன்`
  const hrs = Math.round(mins / 60)
  if (hrs < 24) return `${hrs} மணி நேரம் முன்`
  if (hrs < 48) return 'நேற்று'
  return fmtDate(iso)
}

export function telHref(phone?: string) {
  return phone ? `tel:+1${phone.replace(/\D/g, '').replace(/^1/, '')}` : undefined
}

export function youtubeId(url?: string) {
  if (!url) return null
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)
  return m ? m[1] : null
}

export function firstGrapheme(text: string) {
  try {
    const seg = new Intl.Segmenter('ta', { granularity: 'grapheme' })
    for (const s of seg.segment(text.trim())) return s.segment
  } catch {}
  return Array.from(text.trim())[0] || ''
}
