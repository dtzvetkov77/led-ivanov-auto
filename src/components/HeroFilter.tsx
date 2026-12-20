import Link from 'next/link'
import GoogleRatingBadge from '@/components/GoogleRatingBadge'
import type { GoogleReviews } from '@/lib/google-reviews'

// Hero = headline + one clear action. The step-by-step car finder sits right below (#izberi-kola).
export default function HeroFilter({ reviews }: { reviews: GoogleReviews }) {
  return (
    <section className="relative overflow-hidden min-h-[68svh] md:min-h-[calc(100svh-6rem)] flex items-center">
      <div className="absolute inset-0 bg-background" />
      <div className="hidden md:block absolute inset-0 bg-cover bg-center bg-no-repeat opacity-55"
        style={{ backgroundImage: 'url(/images/hero.webp)' }} />
      <div className="md:hidden absolute inset-0 bg-cover bg-top bg-no-repeat opacity-50"
        style={{ backgroundImage: 'url(/images/hero-mobile.webp)' }} />
      <div className="absolute inset-0"
        style={{ background: 'linear-gradient(to bottom, rgba(10,10,10,0.55) 0%, rgba(10,10,10,0.25) 40%, rgba(10,10,10,0.95) 100%)' }} />

      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 py-12 md:py-16 text-center animate-[fadeIn_0.7s_cubic-bezier(0.22,1,0.36,1)_both]">
        <div className="flex justify-center mb-5">
          <GoogleRatingBadge reviews={reviews} />
        </div>

        {/* Keyword-first H1 ("LED крушки за фарове"); fixed two-line break so it never orphans a word on mobile. */}
        <h1 className="font-display font-bold leading-[0.95] mb-4 tracking-wide uppercase"
          style={{ fontSize: 'clamp(2.6rem, 11vw, 5.25rem)' }}>
          <span className="block text-accent">LED крушки</span>
          <span className="block">за фарове</span>
        </h1>
        <p className="text-white/85 text-base sm:text-lg max-w-xl mx-auto mb-8 leading-relaxed text-balance">
          Plug &amp; Play монтаж, без CanBus грешки, до 2 години гаранция.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a href="#izberi-kola"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-full font-black text-base md:text-lg uppercase tracking-wide shadow-[0_10px_30px_-10px_rgba(204,0,0,0.8)] transition-[background-color,transform] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]">
            Изберете вашата кола
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.6"><path d="M12 5v14M6 13l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
          <Link href="/products"
            className="w-full sm:w-auto inline-flex items-center justify-center border-2 border-white/30 hover:border-white text-white px-8 py-3.5 rounded-full font-bold text-base transition-[border-color,transform] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]">
            Всички продукти
          </Link>
        </div>

        <ul className="mt-8 flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-white/80">
          <li>Доставка 1&ndash;2 дни</li>
          <li aria-hidden className="text-white/30">&bull;</li>
          <li>Гаранция до 2 години</li>
          <li aria-hidden className="text-white/30">&bull;</li>
          <li>Помощ по телефона</li>
        </ul>
      </div>

      <a href="#izberi-kola" aria-label="Към избора на кола"
        className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-10 w-10 h-10 items-center justify-center rounded-full border border-white/25 text-white/70 hover:text-white hover:border-white transition-colors">
        <svg viewBox="0 0 24 24" className="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </a>
    </section>
  )
}
