import Link from 'next/link'
import { modelInfo, type ModelInfo } from '@/lib/modelInfo'
import { modelSlug } from '@/lib/brands'
import { normSearch } from '@/lib/searchNorm'

export type ModelItem = { id: string; name: string; slug: string }
type Row = ModelItem & ModelInfo
// One model family (A4, Серия 3, Golf) with its generations sorted oldest first.
// `all` is the DB model that covers the whole family ("Всички A4"), kept apart from the generations.
export type Family = { name: string; slug: string; years: string; rows: Row[]; all?: Row }

const isAll = (r: Row) => r.label.startsWith('Всички')
const startYear = (r: Row) => parseInt(r.years.replace(/\D+/, ' ').trim(), 10) || 9999

// Family order: numbered series first (Серия 1…8), then X, Z, M and i lines, then the rest A–Z.
const FAMILY_RANK: [RegExp, number][] = [[/^Серия \d/, 0], [/^X\d/, 1], [/^Z(\d|$)/, 2], [/^M\d|^M модели/, 3], [/^i[A-Z0-9]/, 4]]
const familyRank = (f: string) => FAMILY_RANK.find(([re]) => re.test(f))?.[1] ?? 5

// Year span of a whole family: earliest start to latest end, "от …" while a generation is still made.
function spanYears(rows: Row[]) {
  const dated = rows.filter(r => r.years)
  if (!dated.length) return ''
  const from = Math.min(...dated.map(startYear))
  if (dated.some(r => r.years.startsWith('от'))) return `от ${from}`
  const to = Math.max(...dated.flatMap(r => (r.years.match(/\d{4}/g) ?? []).map(Number)))
  return from === to ? `${from}` : `${from} – ${to}`
}

export function buildFamilies(makeSlug: string, models: ModelItem[]): Family[] {
  const groups = new Map<string, Row[]>()
  for (const m of models) {
    const row = { ...m, ...modelInfo(makeSlug, m.name) }
    const g = groups.get(row.family)
    if (g) g.push(row); else groups.set(row.family, [row])
  }
  return [...groups.entries()]
    .map(([name, rows]) => {
      const gens = rows.filter(r => !isAll(r))
        .sort((a, b) => startYear(a) - startYear(b) || a.label.localeCompare(b.label, 'bg', { numeric: true }))
      const all = gens.length ? rows.find(isAll) : undefined
      return { name, slug: modelSlug(name), years: spanYears(gens.length ? gens : rows) || all?.years || '', rows: gens.length ? gens : rows, all }
    })
    .sort((a, b) => familyRank(a.name) - familyRank(b.name) || a.name.localeCompare(b.name, 'bg', { numeric: true }))
}

// A family needs the generation step when it has more than one choice.
export const hasGenerations = (f: Family) => f.rows.length > 1 || !!f.all

// Search text for a model: its DB name plus family and generation label ("Серия 3", "Golf 5 (Mk5)").
export function modelMatches(makeSlug: string, m: ModelItem, q: string) {
  if (!q) return true
  const i = modelInfo(makeSlug, m.name)
  return [m.name, i.family, i.label, `${i.family} ${i.label}`].some(s => normSearch(s).includes(q))
}

const href = (makeSlug: string, r: ModelItem) => `/marki/${makeSlug}/${r.slug}`
const tile = 'group flex items-center justify-between gap-3 w-full h-full text-left rounded-xl border border-border bg-surface px-4 py-3.5 hover:-translate-y-0.5 hover:border-accent focus-visible:border-accent active:translate-y-0 transition-[transform,border-color] duration-200'
const Chevron = () => <span className="text-accent text-2xl leading-none shrink-0 group-hover:translate-x-0.5 transition-transform" aria-hidden>&rsaquo;</span>

function TileText({ title, sub }: { title: React.ReactNode; sub?: React.ReactNode }) {
  return (
    <span className="min-w-0">
      <span className="block font-black text-base md:text-lg leading-tight">{title}</span>
      {sub && <span className="block text-xs md:text-sm text-muted mt-1">{sub}</span>}
    </span>
  )
}

// Step "Модел": one tile per family. A family with several generations opens the generation step,
// a family with a single model goes straight to its products.
export function FamilyGrid({ makeSlug, families, onOpen, onPick }: {
  makeSlug: string; families: Family[]; onOpen: (f: Family) => void; onPick?: () => void
}) {
  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
      {families.map(f => {
        const many = hasGenerations(f)
        const sub = <>{f.years}{many && <>{f.years && ' · '}{f.rows.length} {f.rows.length === 1 ? 'генерация' : 'генерации'}</>}</>
        return (
          <li key={f.slug}>
            {many
              ? <button type="button" onClick={() => onOpen(f)} className={tile}><TileText title={f.name} sub={sub} /><Chevron /></button>
              : <Link href={href(makeSlug, f.rows[0])} onClick={onPick} className={tile}><TileText title={f.name} sub={sub} /><Chevron /></Link>}
          </li>
        )
      })}
    </ul>
  )
}

// Step "Генерация": the generations of one family, oldest first, then "Не знам генерацията".
export function GenerationList({ makeSlug, family, onPick }: {
  makeSlug: string; family: Family; onPick?: () => void
}) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {family.rows.map(r => (
        <li key={r.id}>
          <Link href={href(makeSlug, r)} onClick={onPick} className={tile}>
            <TileText title={r.label} sub={r.years} /><Chevron />
          </Link>
        </li>
      ))}
      {family.all && (
        <li>
          <Link href={href(makeSlug, family.all)} onClick={onPick}
            className="group flex items-center justify-between gap-3 w-full h-full rounded-xl border border-dashed border-border-2 px-4 py-3.5 hover:border-accent transition-colors">
            <TileText title="Не знам генерацията" sub={`Всички продукти за ${family.name}`} /><Chevron />
          </Link>
        </li>
      )}
    </ul>
  )
}

// While searching: the matching models as one flat list, each going straight to its products.
export function ModelSearchResults({ makeSlug, families, onPick }: {
  makeSlug: string; families: Family[]; onPick?: () => void
}) {
  const rows = families.flatMap(f => f.all ? [...f.rows, f.all] : f.rows)
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {rows.map(r => (
        <li key={r.id}>
          <Link href={href(makeSlug, r)} onClick={onPick} className={tile}>
            <TileText
              title={r.label === r.family || r.label.includes(r.family) ? r.label : <>{r.family} <span className="text-accent">{r.label}</span></>}
              sub={r.years} />
            <Chevron />
          </Link>
        </li>
      ))}
    </ul>
  )
}
