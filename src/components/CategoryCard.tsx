import Link from 'next/link'

export type SubLink = { name: string; href: string }

// Big dark category banner: photo on the right fading into black, two-line italic title
// (first word red, rest white), red underline, red + silver diagonal at the bottom-left.
// Subcategories drop down under the card on hover (desktop) or show as chips (mobile).
export default function CategoryCard({ name, href, img, subs = [] }: { name: string; href: string; img: string; subs?: SubLink[] }) {
  const [first, ...rest] = name.toUpperCase().split(/\s+/)
  const second = rest.join(' ')
  const longest = Math.max(...name.split(/\s+/).map(w => w.length))
  const size = longest > 11 ? 'text-xl md:text-2xl' : 'text-2xl md:text-[28px]'

  return (
    <div className="group relative">
      <Link
        href={href}
        className="relative block overflow-hidden rounded-md bg-black border border-transparent group-hover:border-accent transition-colors aspect-[16/9]"
      >
        <div
          className="absolute inset-y-0 right-0 w-[68%] bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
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
          <span className="mt-2 h-1 w-12 bg-accent" />
        </div>
      </Link>

      {subs.length > 0 && (
        <>
          <div className="hidden md:group-hover:flex md:group-focus-within:flex absolute left-0 right-0 top-full z-30 -mt-px flex-wrap justify-around gap-x-4 gap-y-2 rounded-b-md border border-t-0 border-accent bg-black/95 px-4 py-4">
            {subs.map(s => (
              <Link key={s.href} href={s.href} className="text-sm text-white/90 hover:text-accent transition-colors">
                {s.name}
              </Link>
            ))}
          </div>
          <div className="md:hidden flex flex-wrap gap-2 mt-2">
            {subs.map(s => (
              <Link key={s.href} href={s.href} className="text-xs rounded-full border border-white/15 px-3 py-1.5 text-white/85 hover:border-accent hover:text-accent">
                {s.name}
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
