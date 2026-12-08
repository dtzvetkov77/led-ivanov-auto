import GoogleRatingBadge from '@/components/GoogleRatingBadge'
import BrandGrid from '@/components/BrandGrid'
import type { GoogleReviews } from '@/lib/google-reviews'
import type { Make } from '@/lib/brands'

// Hero = headline + brand logos. Picking a logo leads to /marki/<make> (models), then /marki/<make>/<model> (products).
export default function HeroFilter({ reviews, makes }: { reviews: GoogleReviews; makes: Make[] }) {
  return (
    <section id="marki" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-background" />
      <div className="hidden md:block absolute inset-0 bg-cover bg-center bg-no-repeat opacity-45"
        style={{ backgroundImage: 'url(/images/hero.webp)' }} />
      <div className="md:hidden absolute inset-0 bg-cover bg-top bg-no-repeat opacity-40"
        style={{ backgroundImage: 'url(/images/hero-mobile.webp)' }} />
      <div className="absolute inset-0"
        style={{ background: 'linear-gradient(to bottom, rgba(10,10,10,0.55) 0%, rgba(10,10,10,0.35) 35%, rgba(10,10,10,0.85) 100%)' }} />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-3 sm:px-4 pt-6 pb-8 md:pt-12 md:pb-14 text-center">
        <div className="flex justify-center mb-4">
          <GoogleRatingBadge reviews={reviews} />
        </div>

        {/* Keyword-first H1 ("LED крушки за фарове"); fixed two-line break so it never orphans a word on mobile. */}
        <h1 className="font-display font-bold leading-[0.95] mb-3 tracking-wide uppercase"
          style={{ fontSize: 'clamp(2.3rem, 10vw, 4.5rem)' }}>
          <span className="block text-accent">LED крушки</span>
          <span className="block">за фарове</span>
        </h1>
        <p className="text-white/85 text-sm sm:text-base max-w-lg mx-auto mb-6 leading-relaxed text-balance">
          Plug &amp; Play монтаж, без CanBus грешки, до 2 години гаранция.
        </p>

        <h2 className="text-lg sm:text-2xl font-black uppercase tracking-wide mb-1">
          Изберете марката на колата
        </h2>
        <p className="text-white/75 text-sm mb-4">Натиснете логото, после модела и ще видите само подходящите продукти.</p>

        <BrandGrid makes={makes} />
      </div>
    </section>
  )
}
