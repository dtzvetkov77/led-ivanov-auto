import Link from 'next/link'

// Big dark category banner: photo on the right fading into black, two-line title
// (first word red, rest white), short red underline and a red slanted corner.
export default function CategoryCard({ name, href, img }: { name: string; href: string; img: string }) {
  const [first, ...rest] = name.toUpperCase().split(/\s+/)
  const second = rest.join(' ')
  const longest = Math.max(...name.split(/\s+/).map(w => w.length))
  const size = longest > 11 ? 'text-[15px] md:text-base' : 'text-lg md:text-xl'

  return (
    <Link
      href={href}
      className="group relative block overflow-hidden rounded-xl bg-[#0b0b0b] border border-white/5 hover:border-accent/60 transition-colors aspect-[16/10]"
    >
      <div
        className="absolute inset-y-0 right-0 w-[72%] bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
        style={{ backgroundImage: `url(${img})` }}
      />
      <div className="absolute inset-0 bg-linear-to-r from-[#0b0b0b] via-[#0b0b0b]/85 via-35% to-transparent" />
      <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />

      {/* red slanted corner */}
      <div className="absolute left-0 bottom-0 w-[42%] h-[22%] bg-linear-to-r from-accent to-accent/70 [clip-path:polygon(0_35%,100%_100%,0_100%)]" />
      <div className="absolute left-0 bottom-0 w-[48%] h-[26%] bg-white/10 [clip-path:polygon(0_55%,100%_100%,0_100%)]" />

      <div className="relative z-10 h-full flex flex-col justify-center pl-5 pr-[40%] md:pl-6">
        <span className={`font-black uppercase leading-[1.05] tracking-tight [text-shadow:0_2px_10px_rgb(0_0_0/0.8)] ${size}`}>
          <span className={`block ${second ? 'text-accent' : 'text-white'}`}>{first}</span>
          {second && <span className="block text-white">{second}</span>}
        </span>
        <span className="mt-3 h-[3px] w-9 rounded-full bg-accent transition-all duration-300 group-hover:w-14" />
      </div>
    </Link>
  )
}
