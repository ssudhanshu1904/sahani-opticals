import type { Product } from '../../types/home'

interface ProductCardProps {
  product: Product
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <article className="group text-center">
      <div className="flex h-48 items-center justify-center overflow-hidden bg-transparent sm:h-56 md:h-64">
        <img
          src={product.image}
          alt={product.alt}
          className="h-full w-full object-contain mix-blend-multiply transition-all duration-200 ease-out group-hover:scale-[1.02]"
          loading="lazy"
        />
      </div>
      <div className="mt-4 px-1 sm:mt-6 sm:px-2">
        <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.08em] text-brand-text sm:text-base sm:tracking-[0.14em]">
          {product.name}
        </h3>
        <p className="mt-1.5 font-sans text-lg uppercase tracking-[0.05em] text-brand-mutedText sm:mt-2 sm:text-xl sm:tracking-[0.08em]">
          {product.price}
        </p>
      </div>
    </article>
  )
}

export default ProductCard
