'use client'
import { useState } from 'react'
import Link from 'next/link'
import { brandLogo, type Make } from '@/lib/brands'

// How many logos show before "Всички марки" on phones; desktop always shows every make.
const MOBILE_INITIAL = 12

export default function BrandGrid({ makes }: { makes: Make[] }) {
  const [query, setQuery] = useState('')
  const [expanded, setExpanded] = useState(false)

  const q = query.trim().toLowerCase()
  const shown = q ? makes.filter(m => m.name.toLowerCase().includes(q) || m.slug.includes(q)) : makes
  const collapsed = !q && !expanded

  return (
    <div>
      <div className="relative max-w-md mx-auto mb-4">
        <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" strokeLinecap="round" />
        </svg>
        <input
          type="search"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Напишете марката, напр. BMW"
          aria-label="Търсене на марка"
          className="w-full bg-white text-black placeholder:text-neutral-500 rounded-xl pl-12 pr-4 py-3.5 text-base focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </div>

      <ul className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2 sm:gap-3">
        {shown.map((m, i) => (
          <li key={m.id} className={collapsed && i >= MOBILE_INITIAL ? 'hidden md:block' : ''}>
            <Link
              href={`/marki/${m.slug}`}
              className="group flex flex-col items-center justify-center gap-1.5 bg-white rounded-xl px-2 pt-3 pb-2 h-full border-2 border-transparent hover:border-accent focus-visible:border-accent transition-colors"
            >
              <img
                src={brandLogo(m.slug)}
                alt=""
                width={56}
                height={56}
                loading="lazy"
                className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
              />
              <span className="text-[12px] sm:text-[13px] font-bold text-neutral-900 text-center leading-tight group-hover:text-accent">
                {m.name}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {shown.length === 0 && (
        <p className="text-center text-sm text-white/80 py-6">
          Няма такава марка. Обадете се на <a href="tel:+359999997996" className="text-accent font-bold underline">099 999 7996</a> и ще ви помогнем.
        </p>
      )}

      {collapsed && makes.length > MOBILE_INITIAL && (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="md:hidden mt-3 w-full bg-white/10 border border-white/20 text-white rounded-xl py-3.5 font-bold text-base"
        >
          Покажи всички марки ({makes.length})
        </button>
      )}
    </div>
  )
}
