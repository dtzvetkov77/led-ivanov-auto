import { slugify } from '@/lib/slugify'

export type Make = { id: string; name: string; slug: string }
export type Model = { id: string; name: string }

// Most common makes in Bulgaria first; the rest follow alphabetically.
const POPULAR = [
  'volkswagen', 'bmw', 'audi', 'mercedes', 'opel', 'ford', 'renault', 'peugeot',
  'toyota', 'skoda', 'citroen', 'honda', 'mazda', 'nissan', 'hyundai', 'kia',
]

export function sortMakes<T extends Make>(makes: T[]): T[] {
  const rank = (slug: string) => { const i = POPULAR.indexOf(slug); return i === -1 ? POPULAR.length : i }
  return [...makes].sort((a, b) => rank(a.slug) - rank(b.slug) || a.name.localeCompare(b.name))
}

// Logos live in public/brands/<make slug>.png
export const brandLogo = (slug: string) => `/brands/${slug}.png`

// Models have no slug column: derive one from the name ("E46 Facelift" -> "e46-facelift").
export const modelSlug = (name: string) => slugify(name)

// "E30, E36, E46 ... F10" in natural order instead of "E30, E34, E36, E39, E46, E46 Facelift" mixed by insert time
export function sortModels<T extends Model>(models: T[]): T[] {
  return [...models].sort((a, b) => a.name.localeCompare(b.name, 'bg', { numeric: true, sensitivity: 'base' }))
}
