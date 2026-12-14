import Link from 'next/link'
import { nav, site } from '@/lib/site'

export default function Footer() {
  return (
    <footer className="mt-20 bg-blue-dark text-white">
      <div className="h-1.5 bg-red" />
      <div className="wrap grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-black">{site.nameTa}</p>
          <p className="mt-2 max-w-sm text-white/75">{site.description}</p>
          {site.email && (
            <a href={`mailto:${site.email}`} className="mt-4 inline-block font-semibold underline underline-offset-4">
              {site.email}
            </a>
          )}
        </div>
        <nav aria-label="பக்கங்கள்">
          <p className="mb-3 font-bold">பக்கங்கள்</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-white/80">
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href} className="hover:text-white hover:underline">{n.ta}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="mb-3 font-bold">சேவைப் பகுதி</p>
          <p className="text-white/80">வான்கூவர், பர்னபி, சர்ரி, ரிச்மண்ட் மற்றும் பிரிட்டிஷ் கொலம்பியா முழுவதும்.</p>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="wrap flex flex-wrap justify-between gap-2 py-4 text-sm text-white/60">
          <span>© {new Date().getFullYear()} {site.name}. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.</span>
          <span>{site.taglineEn}</span>
        </div>
      </div>
    </footer>
  )
}
