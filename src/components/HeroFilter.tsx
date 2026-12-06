'use client'
import { useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { PRODUCT_CATEGORIES } from '@/lib/categories'
import GoogleRatingBadge from '@/components/GoogleRatingBadge'
import type { GoogleReviews } from '@/lib/google-reviews'

type Make  = { id: string; name: string; slug: string }
type Model = { id: string; name: string }
type StaticCategory = { slug: string; name: string; onlyMakes?: readonly string[] }

// ── Shared dropdown UI ───────────────────────────────────────────────────────
function DropdownButton({
  label, selected, loading, disabled, open, onToggle,
}: {
  label: string
  selected?: string
  loading?: boolean
  disabled?: boolean
  open: boolean
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      disabled={disabled || loading}
      className={`w-full flex items-center justify-between gap-2 px-4 py-3 rounded-xl border text-sm text-left transition-all duration-150 ${
        disabled || loading
          ? 'bg-surface/50 border-border text-muted/80 cursor-not-allowed'
          : open
            ? 'bg-surface border-accent text-white shadow-lg shadow-accent/10'
            : selected
              ? 'bg-surface border-accent/50 text-white hover:border-accent/80'
              : 'bg-surface border-border text-muted hover:border-border-2 hover:text-white/80'
      }`}
    >
      <span className="truncate">{loading ? 'Зарежда…' : (selected ?? label)}</span>
      {loading ? (
        <svg className="w-4 h-4 shrink-0 text-muted animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" strokeLinecap="round"/>
        </svg>
      ) : (
        <svg className={`w-4 h-4 shrink-0 text-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )}
    </button>
  )
}

function ClearRow({ onClear }: { onClear: () => void }) {
  return (
    <button
      type="button"
      onClick={onClear}
      className="w-full flex items-center gap-2 px-4 py-2.5 text-xs text-accent hover:bg-border transition-colors border-b border-border"
    >
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round"/>
      </svg>
      Изчисти
    </button>
  )
}

// ── Select for dynamic data (id-keyed) ───────────────────────────────────────
function DynSelect<T extends { id: string; name: string }>({
  placeholder, options, value, onChange, disabled, loading, emptyHint,
}: {
  placeholder: string
  options: T[]
  value: T | null
  onChange: (v: T | null) => void
  disabled?: boolean
  loading?: boolean
  emptyHint?: string
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handle)
    return () => document.removeEventListener('mousedown', handle)
  }, [])

  const isDisabled = !!(disabled || loading)

  return (
    <div ref={ref} className="relative w-full">
      <DropdownButton
        label={placeholder}
        selected={value?.name}
        loading={loading}
        disabled={isDisabled}
        open={open}
        onToggle={() => !isDisabled && setOpen(v => !v)}
      />

      {open && (
        <div className="absolute bottom-full left-0 right-0 mb-1.5 bg-surface-2 border border-border rounded-xl shadow-2xl shadow-black/50 z-50 overflow-hidden">
          {value && <ClearRow onClear={() => { onChange(null); setOpen(false) }} />}

          {options.length === 0 ? (
            <p className="px-4 py-3 text-xs text-muted/90 italic">
              {emptyHint ?? 'Няма намерени записи'}
            </p>
          ) : (
            <div className="max-h-52 overflow-y-auto" style={{ scrollbarWidth: 'thin', scrollbarColor: '#cc0000 #1a1a1a' }}>
              {options.map(opt => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => { onChange(opt); setOpen(false) }}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-border ${
                    value?.id === opt.id ? 'text-accent bg-accent/10' : 'text-muted-2 hover:text-white'
                  }`}
                >
                  {opt.name}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ── Select for static categories (slug-keyed) ────────────────────────────────
function CatSelect({
  options, value, onChange,
}: {
  options: readonly StaticCategory[]
  value: StaticCategory | null
  onChange: (v: StaticCategory | null) => void
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handle)
    return () => document.removeEventListener('mousedown', handle)
  }, [])

  return (
    <div ref={ref} className="relative w-full">
      <DropdownButton
        label="Всички категории"
        selected={value?.name}
        open={open}
        onToggle={() => setOpen(v => !v)}
      />

      {open && (
        <div className="absolute bottom-full left-0 right-0 mb-1.5 bg-surface-2 border border-border rounded-xl shadow-2xl shadow-black/50 z-50 overflow-hidden">
          {value && <ClearRow onClear={() => { onChange(null); setOpen(false) }} />}
          <div className="max-h-52 overflow-y-auto" style={{ scrollbarWidth: 'thin', scrollbarColor: '#cc0000 #1a1a1a' }}>
            {options.map(opt => (
              <button
                key={opt.slug}
                type="button"
                onClick={() => { onChange(opt); setOpen(false) }}
                className={`w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-border ${
                  value?.slug === opt.slug ? 'text-accent bg-accent/10' : 'text-muted-2 hover:text-white'
                }`}
              >
                {opt.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// ── Main component ────────────────────────────────────────────────────────────
export default function HeroFilter({ reviews }: { reviews: GoogleReviews }) {
  const router = useRouter()

  const [makes,    setMakes]    = useState<Make[]>([])
  const [models,   setModels]   = useState<Model[]>([])

  const [selectedMake,     setSelectedMake]     = useState<Make | null>(null)
  const [selectedModel,    setSelectedModel]    = useState<Model | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<StaticCategory | null>(null)

  const [makesLoading,  setMakesLoading]  = useState(true)
  const [modelsLoading, setModelsLoading] = useState(false)
  // tracks whether we've already fetched models for this make (vs still loading)
  const [modelsFetched, setModelsFetched] = useState(false)

  useEffect(() => {
    fetch('/api/makes')
      .then(r => r.json())
      .then(d => setMakes(Array.isArray(d) ? d : []))
      .catch(() => setMakes([]))
      .finally(() => setMakesLoading(false))
  }, [])

  useEffect(() => {
    if (!selectedMake) {
      setModels([])
      setSelectedModel(null)
      setModelsFetched(false)
      return
    }
    setModelsLoading(true)
    setModelsFetched(false)
    setSelectedModel(null)
    fetch(`/api/models?make=${selectedMake.slug}`)
      .then(r => r.json())
      .then(d => setModels(Array.isArray(d) ? d : []))
      .catch(() => setModels([]))
      .finally(() => { setModelsLoading(false); setModelsFetched(true) })
  }, [selectedMake])

  useEffect(() => {
    if (selectedCategory?.onlyMakes && selectedMake && !selectedCategory.onlyMakes.includes(selectedMake.slug)) {
      setSelectedCategory(null)
    }
  }, [selectedMake])

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (selectedMake)     params.set('make',     selectedMake.slug)
    if (selectedModel)    params.set('model',    selectedModel.name)
    if (selectedCategory) params.set('category', selectedCategory.slug)
    router.push(`/products?${params.toString()}`)
  }

  const hasFilter = selectedMake || selectedCategory

  return (
    <section className="relative min-h-[85vh] flex flex-col items-center justify-center overflow-hidden">

      {/* Hero photo background */}
      <div className="absolute inset-0 bg-background" />
      {/* Desktop background */}
      <div className="hidden md:block absolute inset-0 bg-cover bg-center bg-no-repeat opacity-55"
        style={{ backgroundImage: 'url(/images/hero.webp)' }} />
      {/* Mobile background — portrait headlights image */}
      <div className="md:hidden absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
        style={{ backgroundImage: 'url(/images/hero-mobile.webp)' }} />
      <div className="absolute inset-0"
        style={{ background: 'linear-gradient(to bottom, rgba(10,10,10,0.5) 0%, rgba(10,10,10,0.2) 40%, rgba(10,10,10,0.7) 100%)' }} />
      <div className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(180,0,0,0.15) 0%, transparent 70%)' }} />

      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 py-8 md:py-16 text-center">

        {/* Badges row (brand badge hidden on mobile: the logo is already in the header) */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-5 md:mb-8">
        <span className="hidden sm:inline-flex items-center gap-2 bg-accent/15 border border-accent/30 text-accent text-xs px-4 py-1.5 rounded-full font-semibold tracking-widest uppercase">
          <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
          </svg>
          LED Ivanov Auto
        </span>

        {/* Google rating badge */}
        <GoogleRatingBadge reviews={reviews} />
        </div>

        {/* Headline */}
        {/* Keyword-first H1 ("LED крушки за фарове"); fixed two-line break so it never orphans a word on mobile. */}
        <h1 className="font-display font-bold leading-[0.95] mb-3 md:mb-4 tracking-wide uppercase"
          style={{ fontSize: 'clamp(2.6rem, 11vw, 5rem)' }}>
          <span className="block text-accent">LED крушки</span>
          <span className="block">за фарове</span>
        </h1>
        <p className="hidden md:block font-display font-bold leading-tight text-white/85 mb-4 md:mb-6 tracking-wide uppercase text-balance"
          style={{ fontSize: 'clamp(1.05rem, 4.2vw, 1.75rem)' }}>
          Шофирай уверено, дори в най-тъмната нощ
        </p>
        <p className="text-muted text-sm sm:text-base max-w-lg mx-auto mb-6 md:mb-10 leading-relaxed text-balance">
          Висококачествени LED крушки за фарове — Plug & Play монтаж, без CanBus грешки, с до 2 години гаранция.
        </p>

        {/* ── Filter card ── */}
        <div className="bg-black/55 backdrop-blur-sm border border-white/8 rounded-2xl overflow-visible max-w-3xl mx-auto text-left p-5">

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

            {/* Марка */}
            <div>
              <p className="text-[11px] text-muted uppercase tracking-widest mb-1.5 font-semibold">Марка</p>
              {makesLoading ? (
                <div className="skeleton rounded-xl h-11.5" />
              ) : (
                <DynSelect
                  placeholder="Избери марка"
                  options={makes}
                  value={selectedMake}
                  onChange={v => { setSelectedMake(v); if (!v) setSelectedModel(null) }}
                />
              )}
            </div>

            {/* Модел */}
            <div>
              <p className="text-[11px] text-muted uppercase tracking-widest mb-1.5 font-semibold">Модел</p>
              <DynSelect
                placeholder={selectedMake ? 'Избери модел' : 'Първо избери марка'}
                options={models}
                value={selectedModel}
                onChange={setSelectedModel}
                disabled={!selectedMake}
                loading={modelsLoading}
                emptyHint={
                  modelsFetched && models.length === 0
                    ? 'Без конкретни модели — ще търси всички за марката'
                    : undefined
                }
              />
            </div>

            {/* Категория */}
            <div>
              <p className="text-[11px] text-muted uppercase tracking-widest mb-1.5 font-semibold">Категория</p>
              <CatSelect
                options={PRODUCT_CATEGORIES.filter(cat =>
                  !cat.onlyMakes || !selectedMake || cat.onlyMakes.includes(selectedMake.slug)
                )}
                value={selectedCategory}
                onChange={setSelectedCategory}
              />
            </div>
          </div>

          {/* Search button */}
          <div className="mt-4">
            <button
              onClick={handleSearch}
              className="w-full bg-accent hover:bg-accent-hover text-white py-3.5 rounded-xl font-bold text-base transition-colors flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35" strokeLinecap="round"/>
              </svg>
              {hasFilter
                ? `Търси${selectedMake ? ` за ${selectedMake.name}${selectedModel ? ` ${selectedModel.name}` : ''}` : ''}${selectedCategory ? ` · ${selectedCategory.name}` : ''}`
                : 'Търси всички продукти'
              }
            </button>
          </div>
        </div>

        {/* Skip filter link */}
        <div className="mt-5">
          <Link href="/products" className="text-muted hover:text-white text-sm transition-colors inline-flex items-center gap-1">
            Виж всички продукти
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
