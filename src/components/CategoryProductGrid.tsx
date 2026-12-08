'use client'
import { useState } from 'react'
import type { Product } from '@/lib/types'
import ProductCard from './ProductCard'

export type Chip = { id: string; name: string; productIds: string[] }

// Ledperf-style: big category buttons on top, the grid below shows only that kind of product.
export default function CategoryProductGrid({ products, chips }: { products: Product[]; chips: Chip[] }) {
  const [active, setActive] = useState<string | null>(null)
  const chip = chips.find(c => c.id === active)
  const shown = chip ? products.filter(p => chip.productIds.includes(p.id)) : products

  const btn = (on: boolean) =>
    `shrink-0 rounded-full px-4 py-2.5 text-sm font-bold border-2 transition-colors ${
      on ? 'bg-accent border-accent text-white' : 'bg-surface border-border hover:border-accent'
    }`

  return (
    <div>
      {chips.length > 1 && (
        <div className="flex flex-wrap gap-2 mb-6">
          <button type="button" onClick={() => setActive(null)} className={btn(active === null)}>
            Всички ({products.length})
          </button>
          {chips.map(c => (
            <button key={c.id} type="button" onClick={() => setActive(c.id)} className={btn(active === c.id)}>
              {c.name} ({c.productIds.length})
            </button>
          ))}
        </div>
      )}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {shown.map((p, i) => <ProductCard key={p.id} product={p} priority={i < 4} />)}
      </div>
    </div>
  )
}
