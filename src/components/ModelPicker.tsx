'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import FinderSteps from './FinderSteps'
import ModelStepper from './ModelStepper'
import { buildFamilies, type ModelItem } from './ModelGroups'

// /marki/<make>: model step then generation step. The open model is kept in the hash (#<model>)
// so the phone's back button returns to the model list.
export default function ModelPicker({ makeSlug, makeName, models, header }: {
  makeSlug: string; makeName: string; models: ModelItem[]; header?: React.ReactNode
}) {
  const [family, setFamily] = useState<string | null>(null)
  const pushed = useRef(0)

  useEffect(() => {
    const sync = () => setFamily(window.location.hash ? decodeURIComponent(window.location.hash.slice(1)) : null)
    sync()
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  const top = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  const onFamily = (slug: string | null) => {
    if (slug) { history.pushState(null, '', `#${slug}`); pushed.current++; setFamily(slug) }
    else if (pushed.current > 0) { pushed.current--; history.back() }
    else { history.replaceState(null, '', window.location.pathname + window.location.search); setFamily(null) }
    top()
  }

  const families = useMemo(() => buildFamilies(makeSlug, models), [makeSlug, models])
  const famName = family ? families.find(f => f.slug === family)?.name : undefined

  return (
    <div>
      <div className="mb-8">
        <FinderSteps current={famName ? 3 : 2} steps={[
          { label: 'Марка', value: makeName, href: '/#izberi-kola' },
          { label: 'Модел', value: famName },
          { label: 'Генерация' },
          { label: 'Продукти' },
        ]} />
      </div>

      {header}

      <ModelStepper makeSlug={makeSlug} makeName={makeName} models={models}
        familySlug={famName ? family : null} onFamily={onFamily} />

    </div>
  )
}
