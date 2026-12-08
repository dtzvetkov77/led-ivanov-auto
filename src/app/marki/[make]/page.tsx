import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import ModelPicker from '@/components/ModelPicker'
import FinderSteps from '@/components/FinderSteps'
import { JsonLd } from '@/components/JsonLd'
import { brandLogo } from '@/lib/brands'
import { getMake, getModels } from '@/lib/brand-data'

export const revalidate = 600

type Props = { params: Promise<{ make: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const make = await getMake((await params).make)
  if (!make) return {}
  const title = `LED крушки за ${make.name} — изберете модела | LED Ivanov Auto`
  const description = `LED крушки за фарове, габарити, мигачи и дневни светлини за ${make.name}. Изберете модела и вижте само подходящите продукти. Plug & Play, до 2 години гаранция.`
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/marki/${make.slug}` },
    openGraph: { title, description, url: `https://www.ledivanovauto.com/marki/${make.slug}` },
  }
}

export default async function MakePage({ params }: Props) {
  const make = await getMake((await params).make)
  if (!make) notFound()
  const models = await getModels(make.id)

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 md:py-10">
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Начало', item: 'https://www.ledivanovauto.com/' },
          { '@type': 'ListItem', position: 2, name: make.name, item: `https://www.ledivanovauto.com/marki/${make.slug}` },
        ],
      }} />

      <div className="mb-8">
        <FinderSteps current={2} steps={[
          { label: 'Марка', value: make.name, href: '/#izberi-kola' },
          { label: 'Модел' },
          { label: 'Продукти' },
        ]} />
      </div>

      <Link href="/#izberi-kola" className="inline-flex items-center gap-1.5 text-sm font-bold text-muted hover:text-white border border-border-2 rounded-full px-4 py-2 mb-5 transition-colors">
        <span aria-hidden>&larr;</span> Смени марката
      </Link>

      <div className="flex items-center gap-4 mb-6">
        <div className="bg-white rounded-xl p-2 shrink-0">
          <img src={brandLogo(make.slug)} alt={make.name} width={64} height={64} className="w-14 h-14 md:w-16 md:h-16 object-contain" />
        </div>
        <div>
          <h1 className="text-2xl md:text-4xl font-black leading-tight">LED крушки за {make.name}</h1>
          <p className="text-muted text-base mt-1">Изберете модела на колата</p>
        </div>
      </div>

      {models.length > 0
        ? <ModelPicker makeSlug={make.slug} makeName={make.name} models={models} />
        : <p className="text-muted mb-4">Няма въведени модели за {make.name}.</p>}

      <div className="mt-8 flex flex-col sm:flex-row gap-3">
        <Link href={`/products?make=${make.slug}`}
          className="text-center bg-accent hover:bg-accent/90 text-white px-6 py-3.5 rounded-xl font-bold text-base transition-colors">
          Не знам модела &mdash; покажи всички за {make.name}
        </Link>
        <a href="tel:+359999997996"
          className="text-center border-2 border-border hover:border-accent px-6 py-3.5 rounded-xl font-bold text-base transition-colors">
          Помощ по телефона: 099 999 7996
        </a>
      </div>
    </div>
  )
}
