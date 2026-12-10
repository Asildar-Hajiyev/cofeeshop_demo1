import { useEffect, useState } from "react";
import { getLocalizedProduct, useTranslation } from "../../i18n/useTranslation";

function ProductDetailsModal({ product, onClose }) {
  const { lang, t } = useTranslation();
  const [hasImageError, setHasImageError] = useState(false);

  const localized = getLocalizedProduct(product, lang);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  const isAvailable = localized.inStock !== false;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-details-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-xs sm:p-6"
    >
      <div className="no-scrollbar relative grid max-h-[94dvh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-md border border-[#d6c6b2] bg-[#fffdf9] shadow-2xl md:grid-cols-2 md:overflow-hidden dark:border-[#332219] dark:bg-[#1b120d]">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label={t.products.closeBtn}
          className="absolute top-3 right-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[#d6c6b2] bg-[#fffdf9]/95 text-[#2c1810] shadow-xs backdrop-blur-xs transition hover:bg-[#eae0d2] sm:top-4 sm:right-4 sm:h-10 sm:w-10 dark:border-[#3d291e] dark:bg-[#1b120d]/95 dark:text-[#f5ebe0] dark:hover:bg-[#322219]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4.5 w-4.5 sm:h-5 sm:w-5"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        {/* Left: Product Image */}
        <div className="relative h-44 w-full shrink-0 bg-[#eae0d2] sm:h-56 md:h-auto md:min-h-112 dark:bg-[#261a13]">
          {localized.image && !hasImageError ? (
            <img
              src={localized.image}
              alt={localized.name}
              onError={() => setHasImageError(true)}
              className="h-full w-full object-cover"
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
                className="h-14 w-14 opacity-70"
              >
                <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
                <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
                <line x1="6" x2="6" y1="2" y2="4" />
                <line x1="10" x2="10" y1="2" y2="4" />
                <line x1="14" x2="14" y1="2" y2="4" />
              </svg>
            </div>
          )}
        </div>

        {/* Right: Detailed Product Info */}
        <div className="flex flex-col justify-between p-4 sm:p-6 md:p-8">
          <div>
            <div className="flex flex-wrap items-center gap-2 md:pr-10">
              <span className="rounded-sm border border-[#d6c6b2] bg-[#f4ede4] px-2.5 py-0.5 text-xs font-semibold text-[#9a582d] sm:px-3 sm:py-1 dark:border-[#3d291e] dark:bg-[#261a13] dark:text-[#d4a373]">
                {localized.category}
              </span>
              <span className="rounded-sm border border-[#dfd1c0] bg-[#fffdf9] px-2.5 py-0.5 text-xs font-semibold text-[#6f4e37] sm:px-3 sm:py-1 dark:border-[#3d291e] dark:bg-[#261a13] dark:text-[#c7b3a1]">
                {localized.size}
              </span>
            </div>

            <h2
              id="product-details-title"
              className="mt-2.5 text-xl font-bold tracking-tight text-[#2c1810] sm:mt-4 sm:text-2xl md:text-3xl dark:text-[#f5ebe0]"
            >
              {localized.name}
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-[#5c4030] sm:mt-3 sm:text-base dark:text-[#c7b3a1]">
              {localized.description}
            </p>

            <dl className="mt-4 grid grid-cols-3 gap-2 rounded-md border border-[#e5d8c8] bg-[#faf6f0] p-3 text-xs sm:mt-6 sm:gap-3 sm:p-4 sm:text-sm dark:border-[#332219] dark:bg-[#140d09]">
              <div>
                <dt className="text-[11px] text-[#8b6b54] sm:text-xs dark:text-[#a8907d]">
                  {t.products.categoryLabel}
                </dt>
                <dd className="mt-0.5 truncate font-semibold text-[#2c1810] dark:text-[#f5ebe0]">
                  {localized.category}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] text-[#8b6b54] sm:text-xs dark:text-[#a8907d]">
                  {t.products.sizeLabel}
                </dt>
                <dd className="mt-0.5 font-semibold text-[#2c1810] dark:text-[#f5ebe0]">
                  {localized.size}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] text-[#8b6b54] sm:text-xs dark:text-[#a8907d]">
                  {t.products.statusLabel}
                </dt>
                <dd className="mt-0.5 font-semibold text-[#2c1810] dark:text-[#f5ebe0]">
                  {isAvailable ? t.products.available : t.products.outOfStock}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-[#efe5d8] pt-3.5 sm:mt-6 sm:pt-5 dark:border-[#2e1e15]">
            <div>
              <span className="block text-[11px] text-[#8b6b54] sm:text-xs dark:text-[#a8907d]">
                {t.products.priceLabel}
              </span>
              <span className="text-2xl font-bold text-[#2c1810] sm:text-3xl dark:text-[#f5ebe0]">
                {localized.price.toFixed(2)} ₼
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-md bg-[#2c1810] px-6 py-2 text-sm font-semibold text-[#fffdf9] transition hover:bg-[#46291d] sm:px-7 sm:py-2.5 dark:bg-[#d4a373] dark:text-[#1a100a] dark:hover:bg-[#e3b78b]"
            >
              {t.products.closeBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailsModal;
