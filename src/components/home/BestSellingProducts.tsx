import { useRef, useState } from 'react'
import { products } from '../../data/homepageData'
import useInView from '../../hooks/useInView'
import ProductCard from '../ui/ProductCard'

const BestSellingProducts = () => {
  const { ref, isInView } = useInView({ threshold: 0.2, rootMargin: '0px 0px -10% 0px' })
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const [activeDot, setActiveDot] = useState(0)
  const [burstPhase, setBurstPhase] = useState<'a' | 'b'>('a')

  const syncDotState = () => {
    const scroller = scrollRef.current

    if (!scroller) {
      return
    }

    const maxScroll = scroller.scrollWidth - scroller.clientWidth

    if (maxScroll <= 0) {
      setActiveDot(0)
      return
    }

    const ratio = scroller.scrollLeft / maxScroll
    setActiveDot(Math.min(3, Math.max(0, Math.round(ratio * 3))))
  }

  const shiftCarousel = (direction: 'left' | 'right') => {
    const scroller = scrollRef.current

    if (!scroller) {
      return
    }

    const distance = Math.max(280, scroller.clientWidth * 0.72)
    const offset = direction === 'left' ? -distance : distance

    setBurstPhase((prev) => (prev === 'a' ? 'b' : 'a'))
    scroller.scrollBy({ left: offset, behavior: 'smooth' })

    window.setTimeout(syncDotState, 260)
  }

  return (
    <section
      ref={ref}
      className="px-4 py-12 sm:px-6 sm:py-16 md:px-8 md:py-28"
      aria-label="Best selling products"
    >
      <div className="mx-auto w-full max-w-[90rem] bg-[#efefef] px-4 py-10 sm:px-6 sm:py-12 md:px-10 md:py-16">
        <div className="mx-auto mb-8 max-w-5xl text-center sm:mb-10 md:mb-12">
          <h2 className="font-display text-[2rem] font-medium leading-[1.04] tracking-[-0.02em] text-brand-text sm:text-4xl md:text-5xl">
            Best Selling Products
          </h2>
        </div>

        <div className="relative mx-auto w-full max-w-7xl">
          <button
            type="button"
            onClick={() => shiftCarousel('left')}
            aria-label="Previous products"
            className="absolute -left-1 top-1/2 z-10 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-brand-border bg-white/95 text-brand-text shadow-soft transition-all duration-200 ease-out hover:border-brand-accent hover:text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring focus-visible:ring-offset-2 sm:h-9 sm:w-9 md:-left-3 md:h-10 md:w-10"
          >
            <span className="text-xl leading-none">‹</span>
          </button>

          <button
            type="button"
            onClick={() => shiftCarousel('right')}
            aria-label="Next products"
            className="absolute -right-1 top-1/2 z-10 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-brand-border bg-white/95 text-brand-text shadow-soft transition-all duration-200 ease-out hover:border-brand-accent hover:text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring focus-visible:ring-offset-2 sm:h-9 sm:w-9 md:-right-3 md:h-10 md:w-10"
          >
            <span className="text-xl leading-none">›</span>
          </button>

          <div
            ref={scrollRef}
            onScroll={syncDotState}
            className="hide-scrollbar grid snap-x snap-mandatory grid-flow-col auto-cols-[88%] gap-5 overflow-x-auto pb-4 sm:auto-cols-[48%] sm:gap-8 lg:auto-cols-[31%] lg:gap-10 xl:auto-cols-[24%]"
          >
            {products.map((product, index) => (
              <div
                key={product.name}
                style={{
                  transitionDelay: `${index * 120}ms`,
                  animationDelay: `${index * 60}ms`,
                }}
                className={`snap-start motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none transform transition-all duration-700 ease-out ${
                  burstPhase === 'a' ? 'product-burst-a' : 'product-burst-b'
                } ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-center gap-2">
            {[0, 1, 2, 3].map((dot) => (
              <span
                key={dot}
                className={`h-2 rounded-full transition-all duration-200 ease-out ${
                  activeDot === dot ? 'w-5 bg-brand-accent' : 'w-2 bg-brand-border'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-10 text-center sm:mt-12 md:mt-14">
          <button
            type="button"
            className="min-h-[44px] touch-manipulation rounded-none bg-brand-accent px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all duration-200 ease-out hover:bg-brand-accentSecondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring focus-visible:ring-offset-2 sm:px-8 sm:text-sm sm:tracking-[0.16em]"
          >
            View All Products
          </button>
        </div>
      </div>
    </section>
  )
}

export default BestSellingProducts
