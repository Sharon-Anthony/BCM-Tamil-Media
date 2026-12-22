'use client'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { nav } from '@/lib/site'

export default function Nav() {
  const pathname = usePathname()
  const category = useSearchParams().get('category')
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [pathname, category])

  const active = (href: string) => {
    const [path, query] = href.split('?')
    if (query) return pathname === path && category === new URLSearchParams(query).get('category')
    return path === '/' ? pathname === '/' : pathname.startsWith(path)
  }

  const items = nav.map((n) => (
    <li key={n.href} className="lg:flex-1">
      <Link
        href={n.href}
        aria-current={active(n.href) ? 'page' : undefined}
        className={`block whitespace-nowrap px-4 py-3 font-bold transition-colors hover:bg-red lg:px-2 lg:text-center ${active(n.href) ? 'bg-red' : ''}`}
      >
        {n.ta}
      </Link>
    </li>
  ))

  return (
    <div className="sticky top-0 z-40 bg-blue text-white">
      <nav aria-label="முதன்மை வழிசெலுத்தல்" className="wrap">
        <ul className="hidden lg:flex">{items}</ul>
        <button type="button" className="flex w-full items-center justify-end gap-2 py-3 font-bold lg:hidden"
          aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((v) => !v)}>
          {open ? '✕ மூடு' : '☰ பட்டி'}
        </button>
        {open && <ul id="mobile-menu" className="border-t border-white/20 pb-2 lg:hidden">{items}</ul>}
      </nav>
    </div>
  )
}
