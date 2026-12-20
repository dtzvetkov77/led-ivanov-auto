import Link from 'next/link'

type Step = { label: string; value?: string; href?: string }

// "1 Марка -> 2 Модел -> 3 Генерация -> 4 Продукти" progress bar shared by the home finder and the /marki pages.
export default function FinderSteps({ current, steps }: { current: number; steps: Step[] }) {
  return (
    <ol className="flex items-start w-full max-w-3xl mx-auto" aria-label="Стъпки">
      {steps.map((s, i) => {
        const n = i + 1
        const done = n < current
        const active = n === current
        const circle = (
          <span className={`flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-full text-sm md:text-base font-black shrink-0 transition-colors ${
            done ? 'bg-accent text-white' : active ? 'bg-white text-black ring-4 ring-accent/40' : 'bg-surface-2 text-muted border border-border-2'
          }`}>
            {done
              ? <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              : n}
          </span>
        )
        const text = (
          <span className="mt-2 text-center leading-tight">
            <span className={`block text-[10px] sm:text-[11px] md:text-xs uppercase tracking-[0.5px] sm:tracking-[2px] font-bold ${active ? 'text-white' : 'text-muted'}`}>{s.label}</span>
            {s.value && <span className="block text-xs md:text-sm font-bold text-accent mt-0.5 max-w-20 md:max-w-32 truncate">{s.value}</span>}
          </span>
        )
        return (
          <li key={s.label} className="flex-1 flex items-start" aria-current={active ? 'step' : undefined}>
            {done && s.href
              ? <Link href={s.href} className="flex flex-col items-center flex-1 group">{circle}{text}</Link>
              : <div className="flex flex-col items-center flex-1">{circle}{text}</div>}
            {n < steps.length && <span className={`h-0.5 flex-1 mt-[18px] md:mt-5 -mx-5 md:-mx-10 rounded ${done ? 'bg-accent' : 'bg-border-2'}`} aria-hidden />}
          </li>
        )
      })}
    </ol>
  )
}
