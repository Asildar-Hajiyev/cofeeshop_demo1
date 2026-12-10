import { useState } from "react";
import { useTranslation } from "../../i18n/useTranslation";

function ProductCard({ product, onSelect }) {
  const { t } = useTranslation();
  const [hasImageError, setHasImageError] = useState(false);
  const isAvailable = product.inStock !== false;

  return (
    <article
      onClick={() => onSelect?.(product)}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-md border border-[#dfd1c0] bg-[#fffdf9] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9a582d]/60 hover:shadow-md active:scale-[0.985] dark:border-[#332219] dark:bg-[#1b120d] dark:hover:border-[#5a3d2d]"
    >
      <div className="relative aspect-4/3 w-full overflow-hidden bg-[#eae0d2] dark:bg-[#261a13]">
        {product.image && !hasImageError ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={() => setHasImageError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-[#9a582d] dark:text-[#d4a373]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-10 w-10 opacity-70"
            >
              <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
              <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
              <line x1="6" x2="6" y1="2" y2="4" />
              <line x1="10" x2="10" y1="2" y2="4" />
              <line x1="14" x2="14" y1="2" y2="4" />
            </svg>
          </div>
        )}

        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="inline-flex items-center rounded-sm border border-[#dfd1c0]/90 bg-[#fffdf9]/90 px-2.5 py-1 text-xs font-semibold text-[#9a582d] backdrop-blur-xs dark:border-[#3d291e] dark:bg-[#1b120d]/90 dark:text-[#d4a373]">
            {product.category}
          </span>
          {!isAvailable && (
            <span className="inline-flex items-center rounded-sm border border-[#dfd1c0]/90 bg-[#2c1810]/85 px-2.5 py-1 text-xs font-semibold text-[#fffdf9] backdrop-blur-xs dark:border-[#3d291e] dark:bg-[#d4a373]/90 dark:text-[#1a100a]">
              {t.products.outOfStock}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold tracking-tight text-[#2c1810] dark:text-[#f5ebe0]">
          {product.name}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#5c4030] dark:text-[#c7b3a1]">
          {product.description}
        </p>
      </div>
    </article>
  );
}

export default ProductCard;
