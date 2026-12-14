'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { nav } from '@/lib/site'

export default function Nav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [pathname])

  const active = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <div className="sticky top-0 z-40 border-b border-line bg-white shadow-[0_1px_0_rgba(6,59,120,.06)]">
      <nav aria-label="முதன்மை வழிசெலுத்தல்" className="wrap flex items-center justify-between">
        <ul className="hidden lg:flex">
          {nav.map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                aria-current={active(n.href) ? 'page' : undefined}
                className={`relative flex flex-col px-4 py-2.5 leading-tight transition-colors hover:text-red ${active(n.href) ? 'text-blue' : 'text-ink'}`}
              >
                <span className="font-semibold">{n.ta}</span>
                <span className="text-xs text-mute">{n.en}</span>
                <span className={`absolute inset-x-3 bottom-0 h-[3px] bg-red transition-transform origin-left ${active(n.href) ? 'scale-x-100' : 'scale-x-0'}`} />
              </Link>
            </li>
          ))}
        </ul>

        <span className="py-3 font-display text-lg font-bold text-blue lg:hidden">
          {nav.find((n) => active(n.href))?.ta ?? 'BCM'}
        </span>
        <button
          type="button"
          className="flex items-center gap-2 py-3 font-semibold text-blue lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
            {open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
          {open ? 'மூடு' : 'பட்டி'}
        </button>
      </nav>

      {open && (
        <ul id="mobile-menu" className="wrap grid grid-cols-2 gap-x-4 border-t border-line pb-4 pt-2 lg:hidden">
          {nav.map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                aria-current={active(n.href) ? 'page' : undefined}
                className={`flex items-baseline justify-between border-b border-line py-3 ${active(n.href) ? 'text-red' : ''}`}
              >
                <span className="font-semibold">{n.ta}</span>
                <span className="text-xs text-mute">{n.en}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
