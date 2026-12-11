'use client'
import { useState } from 'react'
import Link from 'next/link'
import { SearchInput } from './BrandGrid'
import ModelGroups, { modelMatches, type ModelItem } from './ModelGroups'
import { normModelQuery } from '@/lib/searchNorm'

export default function ModelPicker({ makeSlug, makeName, models }: { makeSlug: string; makeName: string; models: ModelItem[] }) {
  const [query, setQuery] = useState('')
  const q = normModelQuery(query, makeName)
  const shown = models.filter(m => modelMatches(makeSlug, m, q))

  return (
    <div>
      <SearchInput value={query} onChange={setQuery} label={`Търсене на модел ${makeName}`}
        placeholder={`Търсете модел, напр. ${models[0]?.name ?? ''}`} />

      <ModelGroups makeSlug={makeSlug} makeName={makeName} models={shown} />

      {shown.length === 0 && (
        <p className="text-muted text-center py-6">
          Няма такъв модел. Вижте <Link href={`/products?make=${makeSlug}`} className="text-accent font-bold underline">всички продукти за {makeName}</Link> или се обадете на <a href="tel:+359999997996" className="text-accent font-bold underline">099 999 7996</a>.
        </p>
      )}
    </div>
  )
}
