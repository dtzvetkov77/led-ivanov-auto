import Link from 'next/link'
import { brandLogo } from '@/lib/brands'

export type ModelItem = { id: string; name: string; slug: string; image_url: string | null }

// Car model card: photo when the model has one, otherwise the brand logo on a dark gradient.
export default function ModelTile({ makeSlug, makeName, model, onClick }: {
  makeSlug: string; makeName: string; model: ModelItem; onClick?: () => void
}) {
  return (
    <Link
      href={`/marki/${makeSlug}/${model.slug}`}
      onClick={onClick}
      className="group flex flex-col h-full bg-surface border border-border rounded-2xl overflow-hidden hover:border-accent hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-12px_rgba(204,0,0,0.5)] focus-visible:border-accent transition-all duration-200"
    >
      <div className="relative aspect-16/10 bg-linear-to-br from-neutral-100 to-neutral-300 overflow-hidden">
        {model.image_url
          ? <>
              <img src={model.image_url} alt={`${makeName} ${model.name}`} loading="lazy" decoding="async"
                className="absolute inset-0 w-full h-full object-cover saturate-[0.9] group-hover:saturate-100 group-hover:scale-105 transition-all duration-300" />
              {/* Photos come from different sources: a shared dark fade at the bottom makes the grid read as one set. */}
              <div className="absolute inset-0 bg-linear-to-t from-black/45 via-transparent to-transparent pointer-events-none" />
            </>
          : <div className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-surface-2 to-background">
              <img src={brandLogo(makeSlug)} alt="" loading="lazy" className="w-1/3 h-1/2 object-contain opacity-25 grayscale invert" />
            </div>}
      </div>
      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <span className="font-bold text-sm md:text-base leading-tight">
          <span className="text-muted font-semibold">{makeName}</span> {model.name}
        </span>
        <span className="text-accent text-lg leading-none group-hover:translate-x-0.5 transition-transform" aria-hidden>&rsaquo;</span>
      </div>
    </Link>
  )
}
