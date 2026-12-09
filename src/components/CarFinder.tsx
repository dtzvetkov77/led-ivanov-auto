'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import BrandGrid, { SearchInput } from './BrandGrid'
import FinderSteps from './FinderSteps'
import ModelTile, { type ModelItem } from './ModelTile'
import { normSearch, normModelQuery } from '@/lib/searchNorm'
import { brandLogo, type Make } from '@/lib/brands'

const HASH = '#izberi-kola'

// Home-page car finder: step 1 brand -> step 2 model (in place) -> step 3 /marki/<make>/<model> products.
// The chosen make lives in the URL hash so the phone's back button returns to step 1,
// and coming back from a model page reopens step 2.
export default function CarFinder({ makes }: { makes: Make[] }) {
  const [make, setMake] = useState<Make | null>(null)
  const [models, setModels] = useState<ModelItem[] | null>(null)
  const [query, setQuery] = useState('')
  const ref = useRef<HTMLElement>(null)
  const current = useRef<string | null>(null)

  const open = useCallback((m: Make | null) => {
    current.current = m?.slug ?? null
    setMake(m)
    setQuery('')
    setModels(null)
    if (!m) return
    fetch(`/api/models?make=${encodeURIComponent(m.slug)}`)
      .then(r => r.json())
      .then((d: ModelItem[]) => { if (current.current === m.slug) setModels(Array.isArray(d) ? d : []) })
      .catch(() => { if (current.current === m.slug) setModels([]) })
  }, [])

  // Restore from the hash on load and on back/forward.
  useEffect(() => {
    const sync = () => {
      const h = window.location.hash
      const slug = h.startsWith(`${HASH}/`) ? decodeURIComponent(h.slice(HASH.length + 1)) : null
      const m = slug ? makes.find(x => x.slug === slug) ?? null : null
      if ((current.current ?? null) !== (m?.slug ?? null)) open(m)
    }
    sync()
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [makes, open])

  const scrollTop = () => ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  const pick = (m: Make) => {
    history.pushState(null, '', `${HASH}/${m.slug}`)
    open(m)
    scrollTop()
  }
  const back = () => {
    if (window.location.hash.startsWith(`${HASH}/`)) history.back()
    else open(null)
    scrollTop()
  }

  const q = normModelQuery(query, make?.name ?? '')
  const shownModels = (models ?? []).filter(m => !q || normSearch(m.name).includes(q))

  return (
    <section ref={ref} id="izberi-kola" className="scroll-mt-20 relative py-12 md:py-16 px-4 bg-surface border-y border-border overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-64 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at top, rgba(204,0,0,0.18), transparent 70%)' }} />

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <span className="text-xs font-bold tracking-[4px] uppercase text-accent mb-3 block">Подбор по автомобил</span>
          <h2 className="text-2xl md:text-4xl font-black mb-2">Намерете крушки за вашата кола</h2>
          <p className="text-muted text-sm md:text-base">Три лесни стъпки. Показваме само продуктите, които стават на колата ви.</p>
        </div>

        <div className="mb-8">
          <FinderSteps
            current={make ? 2 : 1}
            steps={[{ label: 'Марка', value: make?.name }, { label: 'Модел' }, { label: 'Продукти' }]}
          />
        </div>

        <div className="bg-background/60 border border-border rounded-3xl p-4 sm:p-6 md:p-8 backdrop-blur-sm">
          {!make ? (
            <div key="step1" className="animate-[fadeIn_.35s_ease-out]">
              <h3 className="text-center text-lg md:text-xl font-black mb-5">Стъпка 1: Изберете марката</h3>
              <BrandGrid makes={makes} onPick={pick} />
            </div>
          ) : (
            <div key={`step2-${make.slug}`} className="animate-[fadeIn_.35s_ease-out]">
              <div className="flex items-center justify-between gap-3 mb-5">
                <button type="button" onClick={back}
                  className="inline-flex items-center gap-1.5 text-sm md:text-base font-bold text-muted hover:text-white border border-border-2 rounded-full px-4 py-2 transition-colors">
                  <span aria-hidden>&larr;</span> Смени марката
                </button>
                <div className="flex items-center gap-2.5">
                  <span className="bg-white rounded-xl p-1.5"><img src={brandLogo(make.slug)} alt="" className="w-8 h-8 object-contain" /></span>
                  <span className="font-black text-lg uppercase">{make.name}</span>
                </div>
              </div>
              <h3 className="text-center text-lg md:text-xl font-black mb-5">Стъпка 2: Изберете модела</h3>
              <SearchInput value={query} onChange={setQuery} label={`Търсене на модел ${make.name}`}
                placeholder={`Търсете модел, напр. ${models?.[0]?.name ?? ''}`} />

              {models === null ? (
                <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3" aria-busy>
                  {Array.from({ length: 8 }, (_, i) => (
                    <li key={i} className="rounded-2xl bg-surface-2 aspect-4/3 animate-pulse" />
                  ))}
                </ul>
              ) : (
                <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                  {shownModels.map(m => (
                    <li key={m.id}><ModelTile makeSlug={make.slug} makeName={make.name} model={m} /></li>
                  ))}
                </ul>
              )}

              {models !== null && shownModels.length === 0 && (
                <p className="text-center text-muted py-6">Няма такъв модел.</p>
              )}

              <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
                <Link href={`/products?make=${make.slug}`} className="font-bold text-accent underline underline-offset-4">
                  Не знам модела &mdash; покажи всички за {make.name}
                </Link>
                <span className="hidden sm:inline text-border-2">|</span>
                <a href="tel:+359999997996" className="font-bold text-muted hover:text-white">Помощ: 099 999 7996</a>
              </div>
              {models?.some(m => m.image_url) && (
                <p className="mt-4 text-center text-[11px] text-muted/70">Снимки на моделите: Wikimedia Commons (CC BY-SA)</p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
