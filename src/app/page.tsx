import { createPublicClient } from '@/lib/supabase/server'
import type { Product } from '@/lib/types'
import HeroFilter from '@/components/HeroFilter'
import CarFinder from '@/components/CarFinder'
import { getGoogleReviews } from '@/lib/google-reviews'
import BestsellersGrid from '@/components/BestsellersGrid'
import ProductSlider from '@/components/ProductSlider'
import TestimonialsSlider from '@/components/TestimonialsSlider'
import HomePartnersSection from '@/components/HomePartnersSection'
import Link from 'next/link'
import Image from 'next/image'
import { PRODUCT_CATEGORIES } from '@/lib/categories'
import { optImg } from '@/lib/img'
import { sortMakes, type Make } from '@/lib/brands'

const STATIC_PARTNERS = [
  { slug: 'kostas-garage',     name: "Kosta's Garage",      city: 'Бяла Слатина',                    phone: '+359895756194', cover_image: null as string | null, logo_url: null as string | null },
  { slug: 'dbr-tint',          name: 'DBR.tint',             city: 'с. Долна Бела Речка, обл. Монтана', phone: '+359885850342', cover_image: null, logo_url: null },
  { slug: 'antonio-dinchev',   name: 'Антонио Динчев',       city: 'Козлодуй',                         phone: '+359887723742', cover_image: null, logo_url: null },
  { slug: 'dzumbi-folio',      name: 'DZUMBI FOLIO',         city: 'Гоце Делчев',                      phone: '+359896853262', cover_image: null, logo_url: null },
  { slug: 'zlatnite-race-ses', name: 'Златните Ръце-СЕС',   city: 'с. Искра, обл. Силистра',          phone: '+359899872135', cover_image: null, logo_url: null },
  { slug: 'erik-auto',         name: 'Ерик Ауто',            city: 'Червен Бряг',                      phone: '+359877449103', cover_image: null, logo_url: null },
]

export const metadata = { alternates: { canonical: '/' } }

// Cookie-free Supabase client + ISR: the home page is served from cache instead of rendered per request.
export const revalidate = 600

export default async function HomePage() {
  const supabase = createPublicClient()
  const [{ data: partnersData }, { data: categoriesData }, { data: makesData }] = await Promise.all([
    supabase.from('partners').select('slug,name,city,phone,cover_image,logo_url').eq('published', true).order('position'),
    supabase.from('categories').select('id,name,slug,parent_id,image_url').order('name'),
    supabase.from('makes').select('id,name,slug'),
  ])
  // Bestsellers = every published LED bulb (led-krushki + its subcategories)
  const bulbCat = (categoriesData ?? []).find(c => c.slug === 'led-krushki')
  const bulbCatIds = bulbCat ? [bulbCat.id, ...(categoriesData ?? []).filter(c => c.parent_id === bulbCat.id).map(c => c.id)] : []
  const { data: pc } = bulbCatIds.length
    ? await supabase.from('product_categories').select('product_id').in('category_id', bulbCatIds)
    : { data: [] }
  const bulbIds = [...new Set((pc ?? []).map(r => r.product_id as string))]
  // Only the fields ProductCard needs; full rows (descriptions etc.) bloated the RSC payload.
  let productsQuery = supabase.from('products').select('id,name,slug,price,sale_price,images,stock_quantity,attributes,variations').eq('published', true)
  productsQuery = bulbIds.length
    ? productsQuery.in('id', bulbIds)
    : bulbCatIds.length ? productsQuery.in('category_id', bulbCatIds) : productsQuery.limit(8)
  const { data: allBulbs } = await productsQuery.order('position').order('created_at', { ascending: false })
  // Pinned to the top in this order (H7 200W, 180W, xenon replacements, parking lights); rest keep admin order
  const PINNED = [
    'led-krushki-h7-200w-60000lm-580-yarkost',
    '180w-led-krushki',
    '50000lum-180w-led-krushki-h4',
    'led-zamestitel-na-ksenon-d1sd2s-rd3sd4sd5sd8s-110w-6000k',
    'premium-led-d2s-110w',
    'led-zamestitel-na-ksenon-d5s-110w-6000k',
    'led-gabaritni-krushki-t10-w5w-360-osvetyavane',
    'naj-silnite-gabaritni-krushki-t10',
  ]
  const pinRank = (slug: string) => { const i = PINNED.indexOf(slug); return i === -1 ? PINNED.length : i }
  const products = (allBulbs ?? [])
    .filter(p => !/модул/i.test(p.name))
    .map((p, i) => ({ p, i }))
    .sort((a, b) => pinRank(a.p.slug) - pinRank(b.p.slug) || a.i - b.i)
    .map(x => ({ ...x.p, images: (x.p.images ?? []).slice(0, 1) }) as unknown as Product)

  const PARTNERS = (partnersData && partnersData.length > 0) ? partnersData : STATIC_PARTNERS
  const allDbCats = (categoriesData ?? []) as { id: string; name: string; slug: string; parent_id: string | null; image_url: string | null }[]
  const dbSubcategories = allDbCats
    .filter(c => c.parent_id)
    .sort((a, b) => {
      const rank = (name: string) => {
        if (name.toLowerCase().includes('към') || name.toLowerCase().includes('дълг')) return 0
        if (name.toLowerCase().includes('габарит')) return 1
        return 2
      }
      return rank(a.name) - rank(b.name)
    })

  return (
    <>
      {/* ── Hero filter ───────────────────────────────────────────────── */}
      <HeroFilter reviews={await getGoogleReviews()} />

      {/* ── Car finder: brand -> model -> products ─────────────────────── */}
      <CarFinder makes={sortMakes((makesData ?? []) as Make[])} />

      {/* ── Bestsellers ───────────────────────────────────────────────── */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="text-xs font-bold tracking-[4px] uppercase text-accent mb-3 block">ТОП ПРОДУКТИ</span>
            <h2 className="text-2xl md:text-3xl font-black mb-2">НАЙ-ПРОДАВАНИ</h2>
            <p className="text-muted text-sm">Разгледай най-популярните продукти от LED IVANOV AUTO</p>
          </div>
          <BestsellersGrid products={products} />
          <div className="text-center mt-8">
            <Link href="/products"
              className="inline-block border border-accent text-accent hover:bg-accent hover:text-white px-8 py-3 rounded-lg font-bold transition-colors">
              ВСИЧКИ ПРОДУКТИ
            </Link>
          </div>
        </div>
      </section>

      {/* ── Product series slider ─────────────────────────────────────── */}
      <ProductSlider />

      {/* ── Subcategory shortcuts ─────────────────────────────────────── */}
      {dbSubcategories.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 pt-14 pb-0">
          <div className="text-center mb-8">
            <span className="text-xs font-bold tracking-[4px] uppercase text-accent mb-3 block">НАМЕРЕТЕ ЛЕД КРУШКИ ЗА:</span>
          </div>
          <div className={`grid gap-4 ${dbSubcategories.length <= 2 ? 'grid-cols-2' : dbSubcategories.length === 3 ? 'grid-cols-3' : 'grid-cols-2 md:grid-cols-4'}`}>
            {dbSubcategories.map((cat, i) => {
              const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
              const img = cat.image_url ?? `${supabaseUrl}/storage/v1/object/public/product-images/categories/${cat.slug}.webp`
              const hue = (i * 55 + 0) % 360
              return (
                <Link
                  key={cat.slug}
                  href={`/products?category=${cat.slug === 'migachi' ? 'byagashti-migachi' : cat.slug}`}
                  className="group relative rounded-2xl overflow-hidden border border-border hover:border-accent transition-all duration-200 aspect-video flex items-end p-4"
                >
                  <div className="absolute inset-0"
                    style={{ background: `linear-gradient(135deg, hsl(${hue} 60% 10%) 0%, #0d0d0d 100%)` }} />
                  <div className="absolute inset-0 bg-cover bg-center opacity-60 group-hover:opacity-80 transition-opacity"
                    style={{ backgroundImage: `url(${optImg(img, 640)})` }} />
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
                  <span className="relative z-10 text-sm font-black uppercase leading-tight group-hover:text-accent transition-colors tracking-wide">
                    {cat.name.toUpperCase()}
                  </span>
                </Link>
              )
            })}
          </div>
        </section>
      )}

      {/* ── Categories ───────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <div className="text-center mb-10">
          <span className="text-xs font-bold tracking-[4px] uppercase text-accent mb-3 block">ПРОДУКТИ</span>
          <h2 className="text-2xl md:text-3xl font-black mb-2">КАТЕГОРИИ</h2>
          <p className="text-muted text-sm">LED крушки, ксенон лампи и авто аксесоари за всяка марка и модел</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
          {PRODUCT_CATEGORIES.map((cat, i) => {
            const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
            const img = allDbCats.find(c => c.slug === cat.slug)?.image_url
              ?? `${supabaseUrl}/storage/v1/object/public/product-images/categories/${cat.slug}.webp`
            const hue = (i * 37 + 200) % 360
            return (
              <Link
                key={cat.slug}
                href={`/products?category=${cat.slug}`}
                className="group relative rounded-xl overflow-hidden border border-border hover:border-accent transition-all duration-200 aspect-square flex items-end p-2.5"
              >
                <div className="absolute inset-0"
                  style={{ background: `linear-gradient(135deg, hsl(${hue} 50% 12%) 0%, #0d0d0d 100%)` }} />
                <div className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${optImg(img, 640)})` }} />
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent group-hover:from-black/50 transition-all" />
                <span className="relative z-10 text-[10px] font-bold leading-tight group-hover:text-accent transition-colors">
                  {cat.name.toUpperCase()}
                </span>
              </Link>
            )
          })}
        </div>
      </section>

      {/* ── Location map ─────────────────────────────────────────────── */}
      <section className="py-14 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-xs font-bold tracking-[4px] uppercase text-accent mb-3 block">НАМЕРЕТЕ НИ</span>
          <h2 className="text-2xl md:text-3xl font-black mb-2">НАШИЯТ СЕРВИЗ</h2>
          <p className="text-muted text-sm mb-8">ж.к. Малинова долина, ул. „Георги Русев" 2, 1734 София</p>
          <a
            href="https://maps.google.com/?q=ул.+Георги+Русев+2,+жк+Малинова+долина,+1734+София"
            target="_blank"
            rel="noopener noreferrer"
            className="block relative max-w-xl mx-auto rounded-2xl overflow-hidden border border-border shadow-xl shadow-black/30 hover:border-accent/50 transition-colors group"
          >
            <div className="relative h-[480px] md:h-[600px]">
              <Image
                src="/images/servis.jpg"
                alt="Сервиз LED Ivanov Auto — ж.к. Малинова долина, София"
                fill
                sizes="(max-width: 640px) 100vw, 576px"
                className="object-cover object-[center_15%] group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 pb-6 pt-16 bg-linear-to-t from-black/70 to-transparent flex items-end justify-center">
              <span className="inline-flex items-center gap-2 bg-black/70 backdrop-blur-sm text-white text-sm font-bold px-5 py-2.5 rounded-full border border-white/20">
                <svg className="w-4 h-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Отвори в Google Maps
              </span>
            </div>
          </a>
        </div>
      </section>

      {/* ── Services ─────────────────────────────────────────────────── */}
      <ServicesSection />

      {/* ── Testimonials ─────────────────────────────────────────────── */}
      <TestimonialsSlider />

      {/* ── Partners ─────────────────────────────────────────────────── */}
      <HomePartnersSection partners={PARTNERS} />

      {/* ── Trust badges ─────────────────────────────────────────────── */}
      <section className="py-12 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            {
              icon: <svg className="w-8 h-8 mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h11a2 2 0 012 2v3m0 0h1.172a2 2 0 011.414.586l2.828 2.828A2 2 0 0121 13.172V17a2 2 0 01-2 2h-1m-6 0a2 2 0 100 4 2 2 0 000-4zm6 0a2 2 0 100 4 2 2 0 000-4z" strokeLinecap="round" strokeLinejoin="round"/></svg>,
              title: 'Бърза доставка', sub: 'Еконт / Спиди',
            },
            {
              icon: <svg className="w-8 h-8 mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round"/></svg>,
              title: 'до 2 год. гаранция', sub: 'На всички продукти',
            },
            {
              icon: <svg className="w-8 h-8 mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round"/></svg>,
              title: 'Plug & Play', sub: 'Монтаж за 5 мин.',
            },
            {
              icon: <svg className="w-8 h-8 mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" strokeLinecap="round" strokeLinejoin="round"/></svg>,
              title: '24/7 поддръжка', sub: 'Viber / Messenger',
            },
          ].map(b => (
            <div key={b.title}>
              <div className="text-accent mb-3">{b.icon}</div>
              <p className="font-bold text-sm mb-1">{b.title}</p>
              <p className="text-muted text-xs">{b.sub}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

const SERVICES = [
  {
    slug: 'headlight-polishing',
    name: 'Полиране на фарове',
    desc: 'Премахваме пожълтяването и мътността — фаровете изглеждат и светят като нови. UV-защитно запечатване с гаранция.',
    heroImg: '/images/services/headlight-polishing-hero.jpg',
  },
  {
    slug: 'headlight-tinting',
    name: 'Фолиране на фарове',
    desc: 'PPF фолио за защита от UV лъчи, камъчета и надрасквания. Запазва прозрачността и стойността на автомобила.',
    heroImg: null,
  },
  {
    slug: 'headlight-alignment',
    name: 'Регулиране на фарове',
    desc: 'Правилната насоченост на фаровете е задължителна за ГТП и за безопасност на пътя. Обслужваме всички марки.',
    heroImg: null,
  },
]

async function ServicesSection() {
  const supabase = createPublicClient()

  const previews = await Promise.all(
    SERVICES.map(async s => {
      const { data: pair } = await supabase
        .from('service_before_after')
        .select('before_url, after_url, label')
        .eq('service', s.slug)
        .eq('published', true)
        .limit(1)
        .maybeSingle()

      let fallbackImg: string | null = null
      if (!pair) {
        const { data: img } = await supabase
          .from('service_images')
          .select('url')
          .eq('service', s.slug)
          .eq('published', true)
          .order('position')
          .limit(1)
          .maybeSingle()
        fallbackImg = img?.url ?? null
      }

      return { ...s, pair: pair ?? null, fallbackImg }
    })
  )

  return (
    <section className="py-16 px-4 bg-surface border-y border-border">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-bold tracking-[4px] uppercase text-accent mb-3 block">СЕРВИЗ</span>
          <h2 className="text-2xl md:text-3xl font-black mb-2">НАШИТЕ УСЛУГИ</h2>
          <p className="text-muted text-sm">Професионална грижа за фаровете на вашия автомобил</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {previews.map(s => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group bg-background border border-border rounded-2xl overflow-hidden hover:border-accent transition-all duration-200"
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden bg-surface-2">
                {s.pair ? (
                  <div className="absolute inset-0 grid grid-cols-2">
                    <div className="relative overflow-hidden border-r border-border/50">
                      <img src={optImg(s.pair.before_url, 640)} width={320} height={360} loading="lazy" alt={`Преди — ${s.name}`} className="absolute inset-0 w-full h-full object-cover" />
                      <span className="absolute bottom-2 left-2 text-[10px] font-bold bg-black/70 text-white px-2 py-0.5 rounded z-10">ПРЕДИ</span>
                    </div>
                    <div className="relative overflow-hidden">
                      <img src={optImg(s.pair.after_url, 640)} width={320} height={360} loading="lazy" alt={`След — ${s.name}`} className="absolute inset-0 w-full h-full object-cover" />
                      <span className="absolute bottom-2 right-2 text-[10px] font-bold bg-accent/90 text-white px-2 py-0.5 rounded z-10">СЛЕД</span>
                    </div>
                  </div>
                ) : s.fallbackImg ? (
                  <img src={optImg(s.fallbackImg, 828)} width={640} height={360} loading="lazy" alt={s.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : s.heroImg ? (
                  <img src={optImg(s.heroImg, 828)} width={640} height={360} loading="lazy" alt={s.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <svg className="w-12 h-12 text-border" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                      <circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>
                    </svg>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-black text-base mb-2 group-hover:text-accent transition-colors">{s.name}</h3>
                <p className="text-muted text-sm leading-relaxed mb-4">{s.desc}</p>
                <span className="inline-flex items-center gap-1.5 text-accent text-xs font-bold uppercase tracking-wider">
                  Научи повече
                  <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/services"
            className="inline-block border border-accent text-accent hover:bg-accent hover:text-white px-8 py-3 rounded-lg font-bold transition-colors"
          >
            ВСИЧКИ УСЛУГИ
          </Link>
        </div>
      </div>
    </section>
  )
}
