import { testimonials } from '../../data/homepageData'
import useInView from '../../hooks/useInView'
import SectionLabel from '../ui/SectionLabel'

const Testimonials = () => {
  const { ref, isInView } = useInView({ threshold: 0.2, rootMargin: '0px 0px -10% 0px' })

  return (
    <section
      ref={ref}
      className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16 md:px-8 md:py-32"
      aria-label="Customer testimonials"
    >
      <SectionLabel label="Testimonials" />
      <h2 className="mb-8 font-display text-[2rem] font-medium leading-[1.04] tracking-[-0.02em] text-brand-text sm:text-4xl md:mb-14">
        What Our Customers Say
      </h2>

      <div className="grid gap-8 md:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <div
            key={testimonial.name}
            style={{ transitionDelay: `${index * 140}ms` }}
            className={`motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none transform transition-all duration-700 ease-out ${
              isInView ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <article className="h-full rounded-lg border border-brand-border bg-white p-6 shadow-soft sm:p-8">
              <p className="font-display text-xl leading-relaxed text-brand-text/85 sm:text-2xl">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div className="mt-6 border-t border-brand-border pt-4">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-brand-text">
                  {testimonial.name}
                </p>
                <p className="mt-1 text-sm text-brand-mutedText">{testimonial.role}</p>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Testimonials
