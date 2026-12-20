import Link from 'next/link'

export type SubLink = { name: string; href: string }

// Dark category banner: photo on the right fading into black, two-line italic title
// (first word red, rest white), red underline, red + silver diagonal at the bottom-left.
// Subcategories sit under the banner as always-visible chips, so a customer sees every
// option without hovering. The card lifts 2px and the photo zooms slightly on hover.
export default function CategoryCard({ name, href, img, subs = [] }: { name: string; href: string; img: string; subs?: SubLink[] }) {
  const [first, ...rest] = name.toUpperCase().split(/\s+/)
  const second = rest.join(' ')
  const longest = Math.max(...name.split(/\s+/).map(w => w.length))
  const size = longest > 11 ? 'text-xl md:text-2xl' : 'text-2xl md:text-[28px]'

  return (
    <div className="group h-full flex flex-col rounded-lg border border-border bg-surface overflow-hidden transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-accent/70 hover:shadow-[0_18px_40px_-20px_rgba(204,0,0,0.55)]">
      <Link href={href} className="relative block overflow-hidden bg-black aspect-[16/9]">
        <div
          className="absolute inset-y-0 right-0 w-[68%] bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          style={{ backgroundImage: `url(${img})` }}
        />
        <div className="absolute inset-0 bg-linear-to-r from-black via-black/90 via-30% to-transparent to-75%" />

        {/* silver + red diagonal */}
        <div className="absolute left-0 bottom-0 w-[40%] h-[42%] bg-linear-to-b from-[#9a9a9a] to-[#e5e5e5] [clip-path:polygon(0_0,100%_100%,0_100%)]" />
        <div className="absolute left-0 bottom-0 w-[40%] h-[42%] bg-linear-to-r from-[#c40000] to-[#8a0000] [clip-path:polygon(0_0,100%_100%,72%_100%,0_38%)]" />

        <div className="relative z-10 h-full flex flex-col justify-center pl-6 pr-[38%] pb-[10%]">
          <span className={`font-black italic uppercase leading-[1.02] tracking-tight [text-shadow:0_2px_12px_rgb(0_0_0/0.9)] ${size}`}>
            <span className="block text-accent">{first}</span>
            {second && <span className="block text-white">{second}</span>}
          </span>
          <span className="mt-2 h-1 w-12 bg-accent transition-[width] duration-300 group-hover:w-20" />
        </div>
      </Link>

      <div className="flex-1 flex flex-col gap-3 px-4 py-4">
        {subs.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {subs.map(s => (
              <li key={s.href}>
                <Link
                  href={s.href}
                  className="inline-flex items-center rounded-full border border-border-2 bg-surface-2 px-3 py-1.5 text-[13px] text-white/85 hover:border-accent hover:text-white hover:bg-accent/15 transition-colors"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
        <Link
          href={href}
          className="mt-auto inline-flex items-center gap-1.5 self-start text-sm font-bold text-accent hover:text-white transition-colors"
        >
          Виж всички
          <svg viewBox="0 0 24 24" className="w-4 h-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </Link>
      </div>
    </div>
  )
}
