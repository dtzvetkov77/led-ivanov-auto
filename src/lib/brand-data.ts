import { cache } from 'react'
import { createPublicClient } from '@/lib/supabase/server'
import type { Product } from '@/lib/types'
import type { Chip } from '@/components/CategoryProductGrid'
import type { ModelItem } from '@/components/ModelGroups'
import { modelSlug, sortModels, type Make } from '@/lib/brands'
import { catalogModels } from '@/lib/modelInfo'

const CARD_FIELDS = 'id,name,slug,price,sale_price,images,stock_quantity,attributes,variations'

export const getMake = cache(async (slug: string): Promise<Make | null> => {
  const { data } = await createPublicClient().from('makes').select('id,name,slug').eq('slug', slug).maybeSingle()
  return data
})

// DB models of a make, plus the catalogue generations (lib/modelInfo) the DB does not list yet.
// Catalogue-only entries get id 'virtual:<slug>': they have no product links of their own.
export const getModels = cache(async (makeId: string, makeSlug: string): Promise<ModelItem[]> => {
  const { data } = await createPublicClient().from('models').select('id, name').eq('make_id', makeId)
  const db = (data ?? []) as { id: string; name: string }[]
  const known = new Set(db.map(m => m.name))
  const all = [...db, ...catalogModels(makeSlug).filter(n => !known.has(n)).map(name => ({ id: `virtual:${modelSlug(name)}`, name }))]
  const seen = new Set<string>()
  return sortModels(all)
    .map(m => ({ id: m.id, name: m.name, slug: modelSlug(m.name) }))
    .filter(m => m.slug && !seen.has(m.slug) && seen.add(m.slug))
})

// Product-type chips in the order a customer looks for them; car-make categories (AUDI, SAAB...) are left out.
// Keyed by category slug ("Къси и дълги халогени" has an empty slug, so it is matched by name).
const CHIPS: { key: string; label: string }[] = [
  { key: 'name:Къси и дълги халогени', label: 'Фарове (къси и дълги)' },
  { key: 'led-krushki-gabariti', label: 'Габарити' },
  { key: 'byagashti-migachi-migachi', label: 'Мигачи' },
  { key: 'byagashti-migachi', label: 'Бягащи мигачи' },
  { key: 'dnevni-svetlini', label: 'Дневни светлини' },
  { key: 'led-krushki-zadna-predavka', label: 'Задна предавка' },
  { key: 'led-plafoni-za-nomer', label: 'Плафони за номер' },
  { key: 'led', label: 'Осветление за купе' },
  { key: 'led-krushki', label: 'Други LED крушки' },
  { key: 'bmw-babreci', label: 'BMW бъбреци' },
  { key: 'avtoaksesoari', label: 'Автоаксесоари' },
  { key: 'стикери', label: 'Стикери' },
  { key: 'klyuchodarzhateli', label: 'Ключодържатели' },
]
const chipKey = (c: { slug: string; name: string }) => (c.slug ? c.slug : `name:${c.name}`)

// Published products for these ids, in admin order, plus category chips built from product_categories.
export async function getProductsWithChips(ids: string[]): Promise<{ products: Product[]; chips: Chip[] }> {
  if (ids.length === 0) return { products: [], chips: [] }
  const supabase = createPublicClient()
  const [{ data: rows }, { data: pc }, { data: cats }] = await Promise.all([
    supabase.from('products').select(CARD_FIELDS).eq('published', true).in('id', ids)
      .order('position').order('created_at', { ascending: false }),
    supabase.from('product_categories').select('product_id,category_id').in('product_id', ids),
    supabase.from('categories').select('id,name,slug,parent_id'),
  ])
  const products = (rows ?? []).map(p => ({ ...p, images: (p.images ?? []).slice(0, 1) }) as unknown as Product)
  const live = new Set(products.map(p => p.id))

  const order = new Map(CHIPS.map((c, i) => [c.key, i]))
  const catById = new Map((cats ?? []).filter(c => order.has(chipKey(c))).map(c => [c.id, c]))

  const byProduct = new Map<string, Set<string>>()
  for (const r of pc ?? []) {
    if (!live.has(r.product_id) || !catById.has(r.category_id)) continue
    if (!byProduct.has(r.product_id)) byProduct.set(r.product_id, new Set())
    byProduct.get(r.product_id)!.add(r.category_id)
  }

  // Use the most specific category: drop a parent when the product also sits in one of its children.
  const chipMap = new Map<string, Set<string>>()
  for (const [pid, set] of byProduct) {
    for (const cid of set) {
      const hasChild = [...set].some(o => catById.get(o)?.parent_id === cid)
      if (hasChild) continue
      if (!chipMap.has(cid)) chipMap.set(cid, new Set())
      chipMap.get(cid)!.add(pid)
    }
  }

  const chips = [...chipMap]
    .map(([id, set]) => ({ id, rank: order.get(chipKey(catById.get(id)!))!, productIds: [...set] }))
    .sort((a, b) => a.rank - b.rank)
    .map(({ id, rank, productIds }) => ({ id, name: CHIPS[rank].label, productIds }))

  // "Всички" lists bulbs before accessories too: by best chip rank, admin order within a rank.
  const best = new Map<string, number>()
  for (const [pid, set] of byProduct) {
    best.set(pid, Math.min(...[...set].map(cid => order.get(chipKey(catById.get(cid)!))!)))
  }
  const sorted = products
    .map((p, i) => ({ p, i, r: best.get(p.id) ?? CHIPS.length }))
    .sort((a, b) => a.r - b.r || a.i - b.i)
    .map(x => x.p)
  return { products: sorted, chips }
}

