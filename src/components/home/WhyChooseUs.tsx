const features = [
  {
    title: 'High Quality Frames',
    description:
      'Expertly selected materials and precise finishing for long-lasting elegance.',
  },
  {
    title: 'Affordable Pricing',
    description:
      'Premium quality eyewear with transparent pricing designed for real value.',
  },
  {
    title: 'Free Eye Checkup',
    description:
      'In-store specialists provide complimentary eye tests for perfect lens matching.',
  },
]

const WhyChooseUs = () => {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 md:px-10 md:py-24">
      <h2 className="mb-8 font-display text-[2rem] font-medium leading-[1.04] tracking-[-0.02em] text-brand-text sm:text-4xl md:mb-14">
        Why Choose Us
      </h2>
      <div className="grid gap-4 sm:gap-6 md:grid-cols-3">
        {features.map((feature) => (
          <article
            key={feature.title}
            className="rounded-sm border border-brand-border bg-white/70 p-6 shadow-soft sm:p-8"
          >
            <div
              className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-accent/60 text-brand-accent"
              aria-hidden="true"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
            </div>
            <h3 className="font-display text-[1.5rem] font-medium leading-[1.04] tracking-[-0.02em] text-brand-text sm:text-2xl">
              {feature.title}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-brand-text/75">
              {feature.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default WhyChooseUs
