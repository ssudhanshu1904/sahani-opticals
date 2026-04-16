const CtaSection = () => {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 md:px-10 md:py-24">
      <div className="rounded-sm border border-brand-border bg-white px-4 py-10 text-center shadow-soft sm:px-6 sm:py-12 md:px-10 md:py-14">
        <h2 className="font-display text-[2rem] font-medium leading-[1.12] tracking-[-0.015em] text-brand-text sm:text-4xl md:text-5xl">
          Find Your Perfect Vision Today
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-base text-brand-text/75 sm:mt-4 md:text-lg">
          Discover timeless eyewear designed to elevate your everyday look.
        </p>
        <button
          type="button"
          className="mt-6 min-h-[44px] rounded-sm bg-brand-text px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-brand-background transition duration-200 ease-out hover:bg-brand-accent sm:mt-8 sm:px-7 sm:tracking-[0.14em]"
        >
          Shop Now
        </button>
      </div>
    </section>
  )
}

export default CtaSection
