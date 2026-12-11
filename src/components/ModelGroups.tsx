import Link from 'next/link'
import { modelInfo, type ModelInfo } from '@/lib/modelInfo'
import { normSearch } from '@/lib/searchNorm'

export type ModelItem = { id: string; name: string; slug: string; image_url: string | null }
type Row = ModelItem & ModelInfo

const startYear = (r: Row) => parseInt(r.years.replace(/\D+/, ' ').trim(), 10) || 9999

// Search text for a model: its DB name plus family and generation label ("Серия 3", "Golf 5 (Mk5)").
export function modelMatches(makeSlug: string, m: ModelItem, q: string) {
  if (!q) return true
  const i = modelInfo(makeSlug, m.name)
  return [m.name, i.family, i.label, `${i.family} ${i.label}`].some(s => normSearch(s).includes(q))
}

// Text-only model list: models of one family (A4 → B5, B6…; Серия 3 → E46, E90…) share a card,
// stand-alone models get a compact tile. Each row shows production years.
export default function ModelGroups({ makeSlug, makeName, models, onPick }: {
  makeSlug: string; makeName: string; models: ModelItem[]; onPick?: () => void
}) {
  const groups = new Map<string, Row[]>()
  for (const m of models) {
    const row = { ...m, ...modelInfo(makeSlug, m.name) }
    const g = groups.get(row.family)
    if (g) g.push(row); else groups.set(row.family, [row])
  }
  const families = [...groups.entries()]
    .map(([family, rows]) => [family, rows.sort((a, b) =>
      Number(b.label.startsWith('Всички')) - Number(a.label.startsWith('Всички')) || startYear(a) - startYear(b) || a.label.localeCompare(b.label, 'bg', { numeric: true }))] as const)
    .sort((a, b) => a[0].localeCompare(b[0], 'bg', { numeric: true }))

  const href = (m: Row) => `/marki/${makeSlug}/${m.slug}`

  return (
    <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 [column-fill:balance]">
      {families.map(([family, rows]) => rows.length === 1 && rows[0].label === family ? (
        <Link key={family} href={href(rows[0])} onClick={onPick}
          className="group mb-3 break-inside-avoid flex items-center justify-between gap-2 rounded-xl border border-border bg-surface px-4 py-3 hover:border-accent focus-visible:border-accent transition-colors">
          <span className="min-w-0">
            <span className="block font-black text-base leading-tight truncate">{family}</span>
            {rows[0].years && <span className="block text-xs text-muted mt-0.5">{rows[0].years}</span>}
          </span>
          <span className="text-accent text-lg leading-none group-hover:translate-x-0.5 transition-transform" aria-hidden>&rsaquo;</span>
        </Link>
      ) : (
        <section key={family} aria-label={`${makeName} ${family}`}
          className="mb-3 break-inside-avoid rounded-xl border border-border bg-surface overflow-hidden">
          <h3 className="px-4 pt-3 pb-2 font-black text-base leading-tight border-b border-border">
            <span className="text-accent">{family}</span>
            <span className="ml-2 text-xs font-semibold text-muted">{rows.length} {rows.length === 1 ? 'вариант' : 'варианта'}</span>
          </h3>
          <ul>
            {rows.map(r => (
              <li key={r.id}>
                <Link href={href(r)} onClick={onPick}
                  className="group flex items-baseline justify-between gap-3 px-4 py-2 text-sm hover:bg-surface-2 hover:text-accent focus-visible:bg-surface-2 transition-colors">
                  <span className="font-bold">{r.label}</span>
                  <span className="text-xs text-muted whitespace-nowrap group-hover:text-accent/80">{r.years}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
