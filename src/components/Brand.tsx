import Link from 'next/link'
import { site, socials } from '@/lib/site'

const icons: Record<string, React.ReactNode> = {
  Facebook: <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.2c0-.9.3-1.5 1.6-1.5h1.6V4a21 21 0 00-2.4-.1c-2.4 0-4 1.4-4 4V10H7.6v3h2.7v8z" />,
  Instagram: <path fill="none" stroke="currentColor" strokeWidth="2" d="M8 4h8a4 4 0 014 4v8a4 4 0 01-4 4H8a4 4 0 01-4-4V8a4 4 0 014-4zm4 4.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM17 7h.01" />,
  YouTube: <path d="M21.6 7.2a2.5 2.5 0 00-1.8-1.8C18.3 5 12 5 12 5s-6.3 0-7.8.4a2.5 2.5 0 00-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 001.8 1.8C5.7 19 12 19 12 19s6.3 0 7.8-.4a2.5 2.5 0 001.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z" />,
  TikTok: <path d="M16 3c.3 2.3 1.7 3.8 4 4v3a7.5 7.5 0 01-4-1.2V15a6 6 0 11-6-6v3.1a3 3 0 103 2.9V3z" />,
}

function Leaf({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 2l2 4 2.5-1-1 6 3.5-3 .8 2.2 3.2-.5-1.5 4.5 1.5 1-6 4 .7 2.3-5-.8V24h-1.400v-3.3l-5 .8.7-2.3-6-4 1.500-1L1 9.7l3.200.5L5 8l3.500 3-1-6L10 6z" />
    </svg>
  )
}

export function Logo({ light = false }: { light?: boolean }) {
  const main = light ? 'text-white' : 'text-blue'
  return (
    <Link href="/" className={`flex shrink-0 flex-col items-center leading-none ${light ? 'xl:items-start' : 'lg:items-start'}`} aria-label={`${site.name} முகப்பு`}>
      <span className={`flex items-center gap-1 text-6xl font-extrabold tracking-tight ${light ? 'text-white' : 'text-red'}`}>
        BCM <Leaf className="h-11 w-11 text-red" />
      </span>
      <span className={`block text-2xl font-extrabold ${main}`}>TAMIL MEDIA</span>
      <span className={`mt-1 block text-xs font-semibold ${main}`}>Our People&ensp;Our Stories&ensp;Our Community</span>
    </Link>
  )
}

export function Socials() {
  return (
    <ul className="flex gap-3">
      {socials.map((s) => (
        <li key={s.name}>
          <a href={s.href} aria-label={s.name} target={s.href === '#' ? undefined : '_blank'} rel="noopener noreferrer"
            className="grid h-9 w-9 place-items-center rounded-full text-white" style={{ backgroundColor: s.color }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" strokeLinecap="round" aria-hidden>{icons[s.name]}</svg>
          </a>
        </li>
      ))}
    </ul>
  )
}
