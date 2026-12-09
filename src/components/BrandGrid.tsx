'use client'
import { useState } from 'react'
import Link from 'next/link'
import { brandLogo, type Make } from '@/lib/brands'
import { normSearch } from '@/lib/searchNorm'

// How many logos show before "Всички марки" on phones; desktop always shows every make.
const MOBILE_INITIAL = 12

// Step 1 of the car finder. Cards stay real links to /marki/<make> (crawlable, work without JS);
// with onPick the click is handled in place instead.
export default function BrandGrid({ makes, onPick }: { makes: Make[]; onPick?: (m: Make) => void }) {
  const [query, setQuery] = useState('')
  const [expanded, setExpanded] = useState(false)

  const q = normSearch(query.trim())
  const shown = q ? makes.filter(m => normSearch(m.name).includes(q) || normSearch(m.slug).includes(q)) : makes
  const collapsed = !q && !expanded

  return (
    <div>
      <SearchInput value={query} onChange={setQuery} placeholder="Търсете марка, напр. BMW" label="Търсене на марка" />

      <ul className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2.5 sm:gap-3">
        {shown.map((m, i) => (
          <li key={m.id} className={collapsed && i >= MOBILE_INITIAL ? 'hidden md:block' : ''}>
            <Link
              href={`/marki/${m.slug}`}
              onClick={onPick ? e => { e.preventDefault(); onPick(m) } : undefined}
              className="group flex flex-col items-center justify-center gap-2 bg-white rounded-2xl px-2 pt-4 pb-3 h-full ring-1 ring-black/5 shadow-[0_4px_14px_-6px_rgba(0,0,0,0.6)] hover:-translate-y-0.5 hover:ring-2 hover:ring-accent focus-visible:ring-2 focus-visible:ring-accent transition-all duration-200"
            >
              <img
                src={brandLogo(m.slug)}
                alt=""
                width={64}
                height={64}
                loading="lazy"
                className="w-12 h-12 sm:w-14 sm:h-14 object-contain group-hover:scale-105 transition-transform"
              />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wide text-neutral-800 text-center leading-tight">
                {m.name}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {shown.length === 0 && (
        <p className="text-center text-sm text-muted py-6">
          Няма такава марка. Обадете се на <a href="tel:+359999997996" className="text-accent font-bold underline">099 999 7996</a> и ще ви помогнем.
        </p>
      )}

      {collapsed && makes.length > MOBILE_INITIAL && (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="md:hidden mt-4 w-full bg-surface-2 border border-border-2 rounded-xl py-3.5 font-bold text-base"
        >
          Покажи всички марки ({makes.length})
        </button>
      )}
    </div>
  )
}

export function SearchInput({ value, onChange, placeholder, label }: {
  value: string; onChange: (v: string) => void; placeholder: string; label: string
}) {
  return (
    <div className="relative max-w-md mx-auto mb-5">
      <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" strokeLinecap="round" />
      </svg>
      <input
        type="search"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={label}
        className="w-full bg-white text-black placeholder:text-neutral-500 rounded-full pl-12 pr-4 py-3.5 text-base shadow-[0_4px_14px_-6px_rgba(0,0,0,0.6)] focus:outline-none focus:ring-2 focus:ring-accent"
      />
    </div>
  )
}
