'use client'
import { useState } from 'react'
import Link from 'next/link'
import { SearchInput } from './BrandGrid'
import ModelTile, { type ModelItem } from './ModelTile'
import { normSearch, normModelQuery } from '@/lib/searchNorm'

export default function ModelPicker({ makeSlug, makeName, models }: { makeSlug: string; makeName: string; models: ModelItem[] }) {
  const [query, setQuery] = useState('')
  const q = normModelQuery(query, makeName)
  const shown = q ? models.filter(m => normSearch(m.name).includes(q)) : models

  return (
    <div>
      <SearchInput value={query} onChange={setQuery} label={`Търсене на модел ${makeName}`}
        placeholder={`Търсете модел, напр. ${models[0]?.name ?? ''}`} />

      <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {shown.map(m => (
          <li key={m.id}><ModelTile makeSlug={makeSlug} makeName={makeName} model={m} /></li>
        ))}
      </ul>

      {shown.length === 0 && (
        <p className="text-muted text-center py-6">
          Няма такъв модел. Вижте <Link href={`/products?make=${makeSlug}`} className="text-accent font-bold underline">всички продукти за {makeName}</Link> или се обадете на <a href="tel:+359999997996" className="text-accent font-bold underline">099 999 7996</a>.
        </p>
      )}

      {models.some(m => m.image_url) && (
        <p className="mt-4 text-center text-[11px] text-muted/70">Снимки на моделите: Wikimedia Commons (CC BY-SA)</p>
      )}
    </div>
  )
}
