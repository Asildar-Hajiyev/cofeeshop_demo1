import ProductCard from "./ProductCard";

function ProductList({
  products,
  isLoading,
  error,
  onRetry,
  onResetFilters,
  onSelectProduct,
}) {
  if (isLoading) {
    return (
      <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div
              key={idx}
              className="h-80 animate-pulse rounded-md border border-[#d6c6b2] bg-[#eae0d2] p-5 dark:border-[#332219] dark:bg-[#1b120d]"
            />
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center rounded-md border border-[#d6c6b2] bg-[#eae0d2] px-6 py-12 text-center dark:border-[#332219] dark:bg-[#1b120d]">
          <p className="text-base font-semibold text-[#2c1810] dark:text-[#f5ebe0]">
            {error}
          </p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-4 cursor-pointer rounded-md bg-[#2c1810] px-5 py-2 text-sm font-semibold text-[#fffdf9] transition hover:bg-[#46291d] dark:bg-[#d4a373] dark:text-[#1a100a]"
          >
            Yenidən yoxla
          </button>
        </div>
      </section>
    );
  }

  if (products.length === 0) {
    return (
      <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center rounded-md border border-[#d6c6b2] bg-[#eae0d2] px-6 py-14 text-center dark:border-[#332219] dark:bg-[#1b120d]">
          <p className="text-lg font-semibold text-[#2c1810] dark:text-[#f5ebe0]">
            Axtarışa uyğun məhsul tapılmadı
          </p>
          <p className="mt-1 text-sm text-[#6f4e37] dark:text-[#c7b3a1]">
            Başqa ad yoxlayın və ya filtrləri sıfırlayın.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 cursor-pointer rounded-md border border-[#2c1810] bg-[#fffdf9] px-5 py-2 text-sm font-semibold text-[#2c1810] transition hover:bg-[#2c1810] hover:text-[#fffdf9] dark:border-[#d4a373] dark:bg-transparent dark:text-[#d4a373] dark:hover:bg-[#d4a373] dark:hover:text-[#1a100a]"
          >
            Filtrləri sıfırla
          </button>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Məhsullar"
      className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onSelect={onSelectProduct}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductList;
