import { getLocalizedCategory, useTranslation } from "../../i18n/useTranslation";
import SortDropdown from "./SortDropdown";

function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  totalCount,
}) {
  const { lang, t } = useTranslation();

  return (
    <section
      id="menu"
      className="mx-auto w-full max-w-7xl px-4 pt-6 pb-6 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col gap-4 rounded-md border border-[#d6c6b2] bg-[#eae0d2] p-4 sm:gap-5 sm:p-6 dark:border-[#332219] dark:bg-[#1b120d]">
        {/* Top Row: Title + Search + Custom Dropdown */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[#2c1810] sm:text-2xl dark:text-[#f5ebe0]">
              {t.menuFilter.title}
            </h2>
            <p className="mt-1 text-xs text-[#6f4e37] sm:text-sm dark:text-[#c7b3a1]">
              {t.menuFilter.subtitlePrefix} ({totalCount} {t.menuFilter.productWord})
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#9a582d] dark:text-[#c89d74]"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t.menuFilter.searchPlaceholder}
                aria-label={t.menuFilter.searchAria}
                className="h-10.5 w-full rounded-md border border-[#d6c6b2] bg-[#fffdf9] pr-10 pl-10.5 text-sm text-[#2c1810] placeholder-[#9c7e65] transition focus:border-[#9a582d] focus:outline-none dark:border-[#3d291e] dark:bg-[#261a13] dark:text-[#f5ebe0] dark:placeholder-[#8d7460] dark:focus:border-[#d4a373]"
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange("")}
                  aria-label={t.menuFilter.clearSearch}
                  className="absolute top-1/2 right-3.5 -translate-y-1/2 cursor-pointer rounded-sm p-0.5 text-[#9a582d] transition hover:text-[#2c1810] dark:text-[#c89d74] dark:hover:text-[#f5ebe0]"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              )}
            </div>

            {/* Custom Sort Dropdown */}
            <SortDropdown value={sortBy} onChange={onSortChange} />
          </div>
        </div>

        {/* Category Pills */}
        <div
          role="tablist"
          aria-label={t.menuFilter.categoriesAria}
          className="flex flex-wrap items-center gap-2"
        >
          {categories.map((category) => {
            const isSelected = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectCategory(category.id)}
                className={`cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-all duration-200 sm:px-4 sm:py-2 sm:text-sm ${
                  isSelected
                    ? "border-2 border-[#2c1810] bg-[#2c1810] text-[#fffdf9] dark:border-[#d4a373] dark:bg-[#d4a373] dark:text-[#1a100a]"
                    : "border border-[#d6c6b2] bg-[#fffdf9] text-[#2c1810] hover:border-[#9a582d] dark:border-[#3d291e] dark:bg-[#261a13] dark:text-[#f5ebe0] dark:hover:border-[#d4a373]"
                }`}
              >
                {getLocalizedCategory(category, lang)}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default CategoryFilter;
