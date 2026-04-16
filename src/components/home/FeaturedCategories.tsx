import { categories } from '../../data/homepageData'
import useInView from '../../hooks/useInView'
import CategoryCard from '../ui/CategoryCard'
import SectionLabel from '../ui/SectionLabel'

const FeaturedCategories = () => {
  const { ref, isInView } = useInView({ threshold: 0.32, rootMargin: '0px 0px -5% 0px' })

  return (
    <section
      ref={ref}
      className="mx-4 w-auto max-w-[92rem] rounded-2xl bg-[#efefef] px-4 py-10 sm:mx-auto sm:w-full sm:px-6 sm:py-12 md:px-12 md:py-16 lg:px-16"
      aria-label="Featured categories"
    >
      <div className="mx-auto max-w-[84rem]">
      <SectionLabel label="Featured Brands" />
      <div className="mb-8 flex flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="font-display text-[2rem] font-medium leading-[1.04] tracking-[-0.02em] text-brand-text sm:text-4xl md:text-[2.8rem]">
            Featured Categories
          </h2>
          <p className="mt-3 max-w-2xl text-base text-brand-mutedText sm:text-lg">
            Curated eyewear essentials designed for everyday sophistication.
          </p>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category, index) => (
          <div
            key={category.title}
            style={{ ['--category-delay' as string]: `${220 + index * 130}ms` }}
            className={`category-card-enter ${isInView ? 'category-card-enter-active' : ''}`}
          >
            <CategoryCard category={category} />
          </div>
        ))}
      </div>
      </div>
    </section>
  )
}

export default FeaturedCategories
