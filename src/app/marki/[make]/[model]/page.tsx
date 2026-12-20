import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import CategoryProductGrid from '@/components/CategoryProductGrid'
import FinderSteps from '@/components/FinderSteps'
import { JsonLd } from '@/components/JsonLd'
import { createPublicClient } from '@/lib/supabase/server'
import { brandLogo, modelSlug } from '@/lib/brands'
import { getMake, getModels, getProductsWithChips } from '@/lib/brand-data'
import { modelInfo } from '@/lib/modelInfo'

export const revalidate = 600

type Props = { params: Promise<{ make: string; model: string }> }

async function resolve(params: Props['params']) {
  const { make: makeSlug, model: slug } = await params
  const make = await getMake(makeSlug)
  if (!make) return null
  const model = (await getModels(make.id, makeSlug)).find(m => m.slug === slug)
  if (!model) return null
  return { make, model }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = await resolve(params)
  if (!r) return {}
  const full = `${r.make.name} ${r.model.name}`
  const title = `LED крушки за ${full} | LED Ivanov Auto`
  const description = `Подходящи LED крушки за ${full}: фарове, габарити, мигачи, дневни светлини. Plug & Play монтаж, без CanBus грешки, до 2 години гаранция.`
  const path = `/marki/${r.make.slug}/${r.model.slug}`
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: `https://www.ledivanovauto.com${path}` },
  }
}

export default async function ModelPage({ params }: Props) {
  const r = await resolve(params)
  if (!r) notFound()
  const { make, model } = r
  const supabase = createPublicClient()

  // Products linked to this model; if none are linked yet, show everything for the make.
  // Catalogue-only generations (id 'virtual:…') have no links: they go straight to the make's range.
  const { data: pm } = model.id.startsWith('virtual:') ? { data: [] }
    : await supabase.from('product_models').select('product_id').eq('model_id', model.id)
  let ids = [...new Set((pm ?? []).map(x => x.product_id as string))]
  let fallback = false
  if (ids.length === 0) {
    const { data: mk } = await supabase.from('product_makes').select('product_id').eq('make_id', make.id)
    ids = [...new Set((mk ?? []).map(x => x.product_id as string))]
    fallback = true
  }
  const { products, chips } = await getProductsWithChips(ids)
  const full = `${make.name} ${model.name}`
  const info = modelInfo(make.slug, model.name)

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 md:py-10">
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Начало', item: 'https://www.ledivanovauto.com/' },
          { '@type': 'ListItem', position: 2, name: make.name, item: `https://www.ledivanovauto.com/marki/${make.slug}` },
          { '@type': 'ListItem', position: 3, name: full, item: `https://www.ledivanovauto.com/marki/${make.slug}/${model.slug}` },
        ],
      }} />

      <div className="mb-8">
        <FinderSteps current={4} steps={[
          { label: 'Марка', value: make.name, href: '/#izberi-kola' },
          { label: 'Модел', value: info.family, href: `/marki/${make.slug}` },
          { label: 'Генерация', value: info.label.startsWith('Всички') ? 'Всички' : info.label, href: `/marki/${make.slug}#${modelSlug(info.family)}` },
          { label: 'Продукти' },
        ]} />
      </div>

      <Link href={`/marki/${make.slug}`} className="inline-flex items-center gap-1.5 text-sm font-bold text-muted hover:text-white border border-border-2 rounded-full px-4 py-2 mb-5 transition-colors">
        <span aria-hidden>&larr;</span> Друг модел {make.name}
      </Link>

      <div className="flex items-center gap-4 mb-6">
        <div className="bg-white rounded-xl p-2 shrink-0">
          <img src={brandLogo(make.slug)} alt={make.name} width={64} height={64} className="w-12 h-12 md:w-16 md:h-16 object-contain" />
        </div>
        <div>
          <h1 className="text-2xl md:text-4xl font-black leading-tight">LED крушки за {full}</h1>
          {(() => { const i = modelInfo(make.slug, model.name); const parts = [i.family !== model.name && i.family, i.label !== model.name && !i.label.startsWith('Всички') && i.label, i.years].filter(Boolean)
            return parts.length > 0 && <p className="text-sm font-bold text-accent mt-1">{parts.join(' · ')}</p> })()}
          <p className="text-muted text-base mt-1">
            {fallback
              ? `Все още няма продукти, отбелязани за ${model.name}. Показваме всички за ${make.name}.`
              : 'Изберете какво търсите, за да видите само него.'}
          </p>
        </div>
      </div>

      {products.length > 0
        ? <CategoryProductGrid products={products} chips={chips} />
        : <p className="text-muted py-10 text-lg">Няма намерени продукти за {full}.</p>}

      <div className="mt-10 rounded-xl border-2 border-border p-5 text-center">
        <p className="font-bold text-lg mb-1">Не сте сигурни коя крушка ви трябва?</p>
        <p className="text-muted mb-4">Обадете се, ще ви кажем точно коя е за вашата кола.</p>
        <a href="tel:+359999997996" className="inline-block bg-accent hover:bg-accent/90 text-white px-8 py-3.5 rounded-xl font-bold text-lg transition-colors">
          099 999 7996
        </a>
      </div>
    </div>
  )
}
