import Link from 'next/link'
import { fmtToday } from '@/lib/format'
import { site } from '@/lib/site'
import Nav from './Nav'

export default function Header() {
  return (
    <>
    <header>
      <div className="bg-blue-dark text-[13px] text-white/80">
        <div className="wrap flex items-center justify-between py-1.5">
          <span>{fmtToday()}</span>
          <span className="hidden sm:inline">{site.taglineEn}</span>
        </div>
      </div>

      <div className="bg-blue text-white">
        <div className="wrap flex items-center justify-between gap-6 py-5 sm:py-7">
          <Link href="/" className="flex items-center gap-4" aria-label={`${site.nameTa} முகப்பு`}>
            <span
              className="mark relative grid h-14 place-items-center bg-red px-4 font-sans text-3xl font-extrabold tracking-tight text-white sm:h-16 sm:px-5 sm:text-4xl"
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% 62%, 86% 100%, 0 100%)' }}
            >
              BCM
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-2xl font-black sm:text-4xl">தமிழ் மீடியா</span>
              <span className="mt-1 text-sm text-white/80 sm:text-base">{site.tagline}</span>
            </span>
          </Link>

          {site.email && (
            <a href={`mailto:${site.email}`} className="hidden shrink-0 border border-white/40 px-4 py-2 font-semibold transition-colors hover:bg-white hover:text-blue md:block">
              விளம்பரம் செய்ய
            </a>
          )}
        </div>
      </div>
    </header>
      <Nav />
    </>
  )
}
