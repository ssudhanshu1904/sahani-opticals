import SectionLabel from '../ui/SectionLabel'

const Hero = () => {
  const lineOne = 'See the World'
  const lineTwo = 'with Clarity & Style'

  return (
    <section className="mx-auto grid w-full max-w-5xl gap-8 px-4 py-10 sm:px-6 sm:py-12 md:grid-cols-2 md:items-center md:px-8 md:py-20">
      <div className="space-y-6">
        <div className="hero-fadeup" style={{ animationDelay: '0.05s' }}>
          <SectionLabel label="Luxury Eyewear House" />
        </div>
        <h1 className="max-w-xl font-display text-[2.15rem] font-medium leading-[1.04] tracking-[-0.02em] text-brand-text sm:text-[3rem] md:text-[4.35rem]">
          {lineOne.split('').map((char, index) => (
            <span
              key={`l1-${index}-${char}`}
              className="hero-char"
              style={{ animationDelay: `${0.08 + index * 0.012}s` }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
          <br />
          <em className="hero-gold-text not-italic">
            {lineTwo.split('').map((char, index) => (
              <span
                key={`l2-${index}-${char}`}
                className="hero-char"
                style={{ animationDelay: `${0.28 + index * 0.014}s` }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </em>
        </h1>
        <p className="hero-fadeup max-w-xl text-base leading-relaxed text-brand-mutedText sm:text-lg" style={{ animationDelay: '0.55s' }}>
          Premium eyewear crafted for comfort, precision, and elegance.
        </p>
        <div className="hero-fadeup flex flex-col items-stretch gap-3 sm:flex-row sm:items-center" style={{ animationDelay: '0.68s' }}>
          <button
            type="button"
            className="min-h-[44px] touch-manipulation rounded-md bg-brand-accent px-6 py-3 text-sm font-semibold tracking-[0.05em] text-white shadow-soft transition-all duration-200 ease-out hover:bg-brand-accentSecondary hover:shadow-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring focus-visible:ring-offset-2"
          >
            Explore Collection
          </button>
          <button
            type="button"
            className="min-h-[44px] touch-manipulation rounded-md border border-brand-text px-6 py-3 text-sm font-semibold tracking-[0.05em] text-brand-text transition-all duration-200 ease-out hover:border-brand-accent hover:bg-brand-muted hover:text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring focus-visible:ring-offset-2"
          >
            Book Eye Test
          </button>
        </div>
      </div>

      <div className="hero-image-reveal relative" style={{ animationDelay: '0.35s' }}>
        <div className="absolute -left-3 -top-3 h-16 w-16 border border-brand-accent/40 sm:h-24 sm:w-24" aria-hidden="true" />
        <div className="overflow-hidden rounded-lg border border-brand-border bg-white p-3 shadow-medium">
          <img
            src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1200&q=80"
            alt="Premium gold-rimmed eyeglasses on ivory background"
            className="h-[280px] w-full object-cover sm:h-[340px] md:h-[460px]"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
