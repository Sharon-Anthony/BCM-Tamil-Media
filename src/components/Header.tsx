import Image from 'next/image'
import { Suspense } from 'react'
import { Logo, Socials } from './Brand'
import Nav from './Nav'

export default function Header() {
  return (
    <>
      <header className="relative overflow-hidden bg-[#eaf5fe]">
        <Image src="/header.jpg" alt="" fill priority sizes="100vw" className="object-cover object-right-bottom" />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/70 to-transparent" aria-hidden />

        <div className="wrap relative flex flex-col items-center gap-4 py-4 lg:flex-row lg:justify-between">
          <Logo />

          <div className="text-center text-blue">
            <p className="font-display text-lg font-extrabold sm:text-2xl">
              தமிழர்களின் குரல்<br />கனடாவிலிருந்து உலகிற்கு...
            </p>
            <p className="mt-2 text-xs font-bold">News • Community • Opportunities • A Stronger Tamil Community</p>
          </div>

          <div className="flex w-full max-w-xs flex-col items-center gap-3">
            <Socials />
            <form action="/search" role="search" className="flex w-full items-center rounded-md border border-line bg-white">
              <input name="q" type="search" required placeholder="தேடல்..." aria-label="தேடல்" className="min-w-0 flex-1 bg-transparent px-3 py-1.5" />
              <button type="submit" aria-label="தேடு" className="px-3 text-blue">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden><path d="M11 4a7 7 0 100 14 7 7 0 000-14zm5 12l4 4" /></svg>
              </button>
            </form>
          </div>
        </div>
      </header>
      <Suspense fallback={<div className="h-12 bg-blue" />}>
        <Nav />
      </Suspense>
    </>
  )
}
