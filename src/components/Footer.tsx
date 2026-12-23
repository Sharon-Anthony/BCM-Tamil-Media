import Link from 'next/link'
import { site } from '@/lib/site'
import { Logo, Socials } from './Brand'

const links = [
  { href: '/about', ta: 'எங்களை பற்றி' },
  { href: '/contact', ta: 'தொடர்பு கொள்ள' },
  { href: '/advertise', ta: 'விளம்பரம்' },
  { href: '/privacy', ta: 'தனியுரிமை கொள்கை' },
]

export default function Footer() {
  return (
    <footer className="mt-20 bg-blue-dark text-white">
<div className="mx-auto flex w-full max-w-[1400px] flex-col items-center gap-4 px-6 py-6 text-center xl:flex-row xl:justify-between xl:text-left">
        <Logo light />

        <ul className="flex flex-col items-center gap-1 text-[13px] font-semibold sm:flex-row sm:gap-0 sm:divide-x sm:divide-white/30">
          {['தமிழர்களின் வளர்ச்சி', 'சமூக ஒற்றுமை', 'வலுவான எதிர்காலம்'].map((t) => (
           <li key={t} className="whitespace-nowrap px-2.5">{t}</li>
          ))}
        </ul>

        <div className="flex flex-col items-center gap-3 xl:items-end">
          <Socials />
         <ul className="grid grid-cols-2 gap-y-2 text-[13px] sm:flex sm:divide-x sm:divide-white/30">
            {links.map((l) => (
             <li key={l.href} className="whitespace-nowrap px-2.5 last:pr-0"><Link href={l.href} className="hover:underline">{l.ta}</Link></li>
            ))}
          </ul>
          <p className="text-sm text-white/70">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
