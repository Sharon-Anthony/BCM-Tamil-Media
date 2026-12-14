import type { Breaking } from '@/lib/types'

export default function Ticker({ items }: { items: Breaking[] }) {
  if (!items.length) return null
  const loop = [...items, ...items]
  return (
    <section aria-label="முக்கியச் செய்திகள்" className="bg-ink text-white">
      <div className="wrap flex items-stretch">
        <span className="relative z-10 flex shrink-0 items-center gap-2 bg-red py-2 pl-3 pr-5 font-bold" style={{ clipPath: 'polygon(0 0, 100% 0, calc(100% - 12px) 100%, 0 100%)' }}>
          <span className="h-2 w-2 rounded-full bg-white" aria-hidden />
          முக்கியச் செய்தி
        </span>
        <div className="ticker min-w-0 flex-1 overflow-hidden" tabIndex={0}>
          <ul className="ticker-track flex items-center py-2">
            {loop.map((b, i) => (
              <li key={`${b._id}-${i}`} aria-hidden={i >= items.length} className="flex items-center whitespace-nowrap">
                <span className="px-6">{b.text}</span>
                <span className="h-1.5 w-1.5 rotate-45 bg-red" aria-hidden />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
