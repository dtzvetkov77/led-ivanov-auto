'use client'
import { useState } from 'react'
import Link from 'next/link'

type Item = { id: string; name: string; slug: string }

export default function ModelPicker({ makeSlug, makeName, models }: { makeSlug: string; makeName: string; models: Item[] }) {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase().replace(/\s+/g, '')
  const shown = q ? models.filter(m => m.name.toLowerCase().replace(/\s+/g, '').includes(q)) : models

  return (
    <div>
      <div className="relative max-w-md mb-5">
        <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" strokeLinecap="round" />
        </svg>
        <input
          type="search"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder={`Напишете модела, напр. ${models[0]?.name ?? ''}`}
          aria-label={`Търсене на модел ${makeName}`}
          className="w-full bg-white text-black placeholder:text-neutral-500 rounded-xl pl-12 pr-4 py-3.5 text-base focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </div>

      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-3">
        {shown.map(m => (
          <li key={m.id}>
            <Link
              href={`/marki/${makeSlug}/${m.slug}`}
              className="flex items-center justify-center text-center min-h-14 h-full bg-surface border-2 border-border hover:border-accent focus-visible:border-accent rounded-xl px-3 py-3 font-bold text-base leading-tight transition-colors"
            >
              {makeName} {m.name}
            </Link>
          </li>
        ))}
      </ul>

      {shown.length === 0 && (
        <p className="text-muted py-6">
          Няма такъв модел. Вижте <Link href={`/products?make=${makeSlug}`} className="text-accent font-bold underline">всички продукти за {makeName}</Link> или се обадете на <a href="tel:+359999997996" className="text-accent font-bold underline">099 999 7996</a>.
        </p>
      )}
    </div>
  )
}
