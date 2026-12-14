import '../globals.css'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import { isDemo } from '~sanity/lib/data'

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:font-bold">
        உள்ளடக்கத்துக்குச் செல்ல
      </a>
      {isDemo && (
        <div className="bg-amber-100 py-1.5 text-center text-sm text-amber-900">
          இது மாதிரி உள்ளடக்கம். Sanity திட்ட ஐடியைச் சேர்த்தால் உண்மையான செய்திகள் தோன்றும். (Demo content: add your Sanity project ID.)
        </div>
      )}
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  )
}
