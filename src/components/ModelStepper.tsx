'use client'
import { useMemo, useState } from 'react'
import { SearchInput } from './BrandGrid'
import { buildFamilies, FamilyGrid, GenerationList, ModelSearchResults, hasGenerations, modelMatches, type ModelItem } from './ModelGroups'
import { normModelQuery } from '@/lib/searchNorm'

// Model step then generation step, one after the other. The open family is controlled by the
// parent (it keeps it in the URL hash so the phone's back button steps back).
export default function ModelStepper({ makeSlug, makeName, models, familySlug, onFamily, onPick, showBack = true }: {
  makeSlug: string
  makeName: string
  models: ModelItem[] | null
  familySlug: string | null
  onFamily: (slug: string | null) => void
  onPick?: () => void
  showBack?: boolean
}) {
  const [query, setQuery] = useState('')
  const families = useMemo(() => buildFamilies(makeSlug, models ?? []), [makeSlug, models])
  const family = familySlug ? families.find(f => f.slug === familySlug && hasGenerations(f)) ?? null : null
  const q = normModelQuery(query, makeName)
  const found = useMemo(
    () => q ? buildFamilies(makeSlug, (models ?? []).filter(m => modelMatches(makeSlug, m, q))) : families,
    [q, makeSlug, models, families])

  if (family) return (
    <div key={`gen-${family.slug}`} className="animate-[fadeIn_.3s_ease-out]">
      {showBack && (
        <button type="button" onClick={() => onFamily(null)}
          className="inline-flex items-center gap-1.5 text-sm md:text-base font-bold text-muted hover:text-white border border-border-2 rounded-full px-4 py-2 mb-5 transition-colors">
          <span aria-hidden>&larr;</span> Смени модела
        </button>
      )}
      <h3 className="text-center text-lg md:text-xl font-black">Стъпка 3: Изберете генерацията</h3>
      <p className="text-center text-muted text-sm md:text-base mt-1 mb-5">
        {makeName} <span className="text-white font-bold">{family.name}</span> &middot; вижте годините на производство
      </p>
      <GenerationList makeSlug={makeSlug} family={family} onPick={onPick} />
    </div>
  )

  return (
    <div key="models" className="animate-[fadeIn_.3s_ease-out]">
      <h3 className="text-center text-lg md:text-xl font-black mb-5">Стъпка 2: Изберете модела</h3>
      <SearchInput value={query} onChange={setQuery} label={`Търсене на модел ${makeName}`}
        placeholder={`Търсете модел, напр. ${families[0]?.name ?? ''}`} />

      {models === null ? (
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3" aria-busy>
          {Array.from({ length: 8 }, (_, i) => <li key={i} className="rounded-xl bg-surface-2 h-[68px] animate-pulse" />)}
        </ul>
      ) : found.length === 0 ? (
        <p className="text-center text-muted py-6">Няма такъв модел.</p>
      ) : q ? (
        <ModelSearchResults makeSlug={makeSlug} families={found} onPick={onPick} />
      ) : (
        <FamilyGrid makeSlug={makeSlug} families={families} onOpen={f => { setQuery(''); onFamily(f.slug) }} onPick={onPick} />
      )}
    </div>
  )
}
