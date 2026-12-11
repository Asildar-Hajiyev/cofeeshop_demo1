import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useTranslation } from "../i18n/useTranslation";
import { selectNewsItems, selectNewsTags } from "../redux/slices/newsSlice";

function News() {
  const { lang, t } = useTranslation();
  const newsTags = useSelector(selectNewsTags);
  const newsItems = useSelector(selectNewsItems);
  const [selectedTagId, setSelectedTagId] = useState("all");
  const [activeArticle, setActiveArticle] = useState(null);

  useEffect(() => {
    if (!activeArticle) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") setActiveArticle(null);
    };
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [activeArticle]);

  const filteredNews =
    selectedTagId === "all"
      ? newsItems
      : newsItems.filter((item) => item.tagId === selectedTagId);

  const activeLocalized = activeArticle
    ? (activeArticle.translations[lang] ?? activeArticle.translations.AZE)
    : null;

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Header + Filter */}
      <div className="mb-7 flex flex-col gap-4 rounded-md border border-[#d6c6b2] bg-[#eae0d2] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6 dark:border-[#332219] dark:bg-[#1b120d]">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#2c1810] sm:text-3xl dark:text-[#f5ebe0]">
            {t.news.title}
          </h1>
          <p className="mt-1 text-xs text-[#6f4e37] sm:text-sm dark:text-[#c7b3a1]">
            {t.news.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {newsTags.map((tag) => {
            const isSelected = selectedTagId === tag.id;
            return (
              <button
                key={tag.id}
                type="button"
                onClick={() => setSelectedTagId(tag.id)}
                className={`cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  isSelected
                    ? "border-2 border-[#2c1810] bg-[#2c1810] text-[#fffdf9] dark:border-[#d4a373] dark:bg-[#d4a373] dark:text-[#1a100a]"
                    : "border border-[#d6c6b2] bg-[#fffdf9] text-[#2c1810] hover:border-[#9a582d] dark:border-[#3d291e] dark:bg-[#261a13] dark:text-[#f5ebe0] dark:hover:border-[#d4a373]"
                }`}
              >
                {tag.labels[lang] ?? tag.labels.AZE}
              </button>
            );
          })}
        </div>
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredNews.map((item) => {
          const localized = item.translations[lang] ?? item.translations.AZE;
          return (
            <article
              key={item.id}
              onClick={() => setActiveArticle(item)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-md border border-[#dfd1c0] bg-[#fffdf9] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9a582d]/60 hover:shadow-md dark:border-[#332219] dark:bg-[#1b120d] dark:hover:border-[#5a3d2d]"
            >
              <div className="relative aspect-4/3 w-full overflow-hidden bg-[#eae0d2] dark:bg-[#261a13]">
                <img
                  src={item.image}
                  alt={localized.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-sm border border-[#dfd1c0]/90 bg-[#fffdf9]/90 px-2.5 py-1 text-xs font-semibold text-[#9a582d] backdrop-blur-xs dark:border-[#3d291e] dark:bg-[#1b120d]/90 dark:text-[#d4a373]">
                  {localized.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <span className="text-xs font-medium text-[#8b6b54] dark:text-[#a8907d]">
                    {localized.date}
                  </span>
                  <h2 className="mt-2 text-lg font-bold tracking-tight text-[#2c1810] dark:text-[#f5ebe0]">
                    {localized.title}
                  </h2>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#5c4030] dark:text-[#c7b3a1]">
                    {localized.summary}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* News Detail Modal */}
      {activeArticle && activeLocalized && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveArticle(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-xs sm:p-6"
        >
          <div className="no-scrollbar relative max-h-[94dvh] w-full max-w-2xl overflow-y-auto rounded-md border border-[#d6c6b2] bg-[#fffdf9] shadow-2xl dark:border-[#332219] dark:bg-[#1b120d]">
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              aria-label={t.products.closeBtn}
              className="absolute top-3 right-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[#d6c6b2] bg-[#fffdf9]/95 text-[#2c1810] transition hover:bg-[#eae0d2] dark:border-[#3d291e] dark:bg-[#1b120d]/95 dark:text-[#f5ebe0] dark:hover:bg-[#322219]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4.5 w-4.5"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>

            <div className="h-48 w-full bg-[#eae0d2] sm:h-64 dark:bg-[#261a13]">
              <img
                src={activeArticle.image}
                alt={activeLocalized.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-5 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="rounded-sm border border-[#d6c6b2] bg-[#f4ede4] px-2.5 py-0.5 text-xs font-semibold text-[#9a582d] dark:border-[#3d291e] dark:bg-[#261a13] dark:text-[#d4a373]">
                  {activeLocalized.tag}
                </span>
                <span className="text-xs text-[#8b6b54] dark:text-[#a8907d]">
                  {activeLocalized.date}
                </span>
              </div>

              <h2 className="mt-3 text-xl font-bold tracking-tight text-[#2c1810] sm:text-2xl dark:text-[#f5ebe0]">
                {activeLocalized.title}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#5c4030] sm:text-base dark:text-[#c7b3a1]">
                {activeLocalized.content}
              </p>

              <div className="mt-6 flex justify-end border-t border-[#efe5d8] pt-4 dark:border-[#2e1e15]">
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="cursor-pointer rounded-md bg-[#2c1810] px-6 py-2 text-sm font-semibold text-[#fffdf9] transition hover:bg-[#46291d] dark:bg-[#d4a373] dark:text-[#1a100a] dark:hover:bg-[#e3b78b]"
                >
                  {t.products.closeBtn}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default News;
