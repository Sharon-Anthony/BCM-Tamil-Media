'use client'
import { useState } from 'react'

export default function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false)
  const url = () => (typeof window !== 'undefined' ? window.location.href : '')

  const btn = 'inline-flex items-center gap-2 border border-line bg-white px-3.5 py-2 font-semibold transition-colors hover:border-blue hover:text-blue'

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 font-semibold text-mute">பகிர:</span>
      <a
        className={`${btn} hover:!border-[#1da851] hover:!text-[#1da851]`}
        href="#"
        onClick={(e) => { e.preventDefault(); window.open(`https://wa.me/?text=${encodeURIComponent(`${title}\n${url()}`)}`, '_blank', 'noopener') }}
      >
        WhatsApp
      </a>
      <a
        className={btn}
        href="#"
        onClick={(e) => { e.preventDefault(); window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url())}`, '_blank', 'noopener') }}
      >
        Facebook
      </a>
      <button
        type="button"
        className={btn}
        onClick={async () => {
          try { await navigator.clipboard.writeText(url()); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch {}
        }}
      >
        {copied ? 'நகலெடுக்கப்பட்டது' : 'இணைப்பை நகலெடு'}
      </button>
    </div>
  )
}
