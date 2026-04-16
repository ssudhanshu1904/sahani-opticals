import { useState } from 'react'
import type { Category } from '../../types/home'

interface CategoryCardProps {
  category: Category
}

const CategoryCard = ({ category }: CategoryCardProps) => {
  const [imageError, setImageError] = useState(false)

  return (
    <article className="category-brand-shell group relative h-full overflow-hidden rounded-xl border border-brand-border bg-white shadow-soft transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-medium">
      <div className="relative aspect-[4/4] overflow-hidden bg-white">
        {!imageError ? (
          <img
            src={category.image}
            alt={category.alt}
            className="h-full w-full object-cover transition-all duration-500 ease-out group-hover:scale-[1.05] group-hover:brightness-105"
            loading="lazy"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-brand-muted">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-brand-mutedText">
              {category.title}
            </span>
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

        <div className="absolute inset-x-0 bottom-4 px-4 text-center sm:bottom-6 sm:px-5">
          <p className="category-brand-title font-display text-[1.4rem] font-medium uppercase tracking-[0.08em] text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)] sm:text-[2.05rem]">
            {category.title}
          </p>
        </div>
      </div>
    </article>
  )
}

export default CategoryCard
