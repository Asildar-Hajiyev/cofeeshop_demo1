import { useRef, useState } from "react";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { getLocalizedProduct, useTranslation } from "../../i18n/useTranslation";
import ProductCard from "../Products/ProductCard";

function PopularCarousel({ products, isLoading, onSelectProduct }) {
  const { lang, t } = useTranslation();
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  if (isLoading) {
    return (
      <section className="mx-auto w-full max-w-7xl px-4 pt-8 pb-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-center justify-between">
          <div className="h-7 w-48 animate-pulse rounded-sm bg-[#eae0d2] dark:bg-[#261a13]" />
          <div className="flex gap-2">
            <div className="h-10 w-10 animate-pulse rounded-md bg-[#eae0d2] dark:bg-[#261a13]" />
            <div className="h-10 w-10 animate-pulse rounded-md bg-[#eae0d2] dark:bg-[#261a13]" />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div
              key={idx}
              className="h-80 animate-pulse rounded-md border border-[#d6c6b2] bg-[#eae0d2] dark:border-[#332219] dark:bg-[#1b120d]"
            />
          ))}
        </div>
      </section>
    );
  }

  if (products.length === 0) return null;

  return (
    <section
      aria-label={t.popular.title}
      className="mx-auto w-full max-w-7xl px-4 pt-8 pb-4 sm:px-6 lg:px-8"
    >
      {/* Header + Mobile Counter + Navigation Buttons */}
      <div className="mb-4 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-xl font-bold tracking-tight text-[#2c1810] sm:text-3xl dark:text-[#f5ebe0]">
            {t.popular.title}
          </h2>
          <p className="mt-1 text-xs text-[#6f4e37] sm:text-sm dark:text-[#c7b3a1]">
            {t.popular.subtitle}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <span className="mr-0.5 rounded-sm border border-[#d6c6b2] bg-[#fffdf9] px-2 py-0.5 text-[11px] font-semibold text-[#6f4e37] sm:hidden dark:border-[#3d291e] dark:bg-[#261a13] dark:text-[#d4a373]">
            {activeIndex + 1} / {products.length}
          </span>

          <button
            type="button"
            aria-label={t.popular.prev}
            onClick={() => swiperRef.current?.slidePrev()}
            className="group flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[#d6c6b2] bg-[#fffdf9] text-[#2c1810] transition-all duration-200 hover:border-[#9a582d] hover:bg-[#eae0d2] hover:shadow-sm active:scale-90 sm:h-10 sm:w-10 dark:border-[#3d291e] dark:bg-[#261a13] dark:text-[#f5ebe0] dark:hover:border-[#d4a373] dark:hover:bg-[#322219]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5 sm:h-4.5 sm:w-4.5"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          <button
            type="button"
            aria-label={t.popular.next}
            onClick={() => swiperRef.current?.slideNext()}
            className="group flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[#d6c6b2] bg-[#fffdf9] text-[#2c1810] transition-all duration-200 hover:border-[#9a582d] hover:bg-[#eae0d2] hover:shadow-sm active:scale-90 sm:h-10 sm:w-10 dark:border-[#3d291e] dark:bg-[#261a13] dark:text-[#f5ebe0] dark:hover:border-[#d4a373] dark:hover:bg-[#322219]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 sm:h-4.5 sm:w-4.5"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Swiper Carousel */}
      <Swiper
        modules={[Autoplay, Pagination]}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        loop={products.length > 1}
        speed={750}
        grabCursor={true}
        touchRatio={1.15}
        longSwipesRatio={0.25}
        autoplay={{
          delay: 2800,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        spaceBetween={20}
        slidesPerView={1}
        pagination={{ clickable: true }}
        breakpoints={{
          640: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 4,
          },
        }}
        className="popular-swiper pb-1"
      >
        {products.map((product) => (
          <SwiperSlide key={product.id} className="h-auto">
            <ProductCard
              product={getLocalizedProduct(product, lang)}
              onSelect={onSelectProduct}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default PopularCarousel;
