import { useEffect, useRef, useState } from "react";
import { useTranslation } from "../../i18n/useTranslation";

function SortDropdown({ value, onChange }) {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const sortOptions = t.menuFilter.sortOptions;
  const selectedOption =
    sortOptions.find((opt) => opt.value === value) ?? sortOptions[0];

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleSelect = (nextValue) => {
    onChange(nextValue);
    setIsOpen(false);
  };

  return (
    <div className="relative w-full sm:w-64" ref={dropdownRef}>
      <button
        type="button"
        aria-label={t.menuFilter.sortAria}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex h-10.5 w-full cursor-pointer items-center justify-between gap-3 rounded-md border border-[#d6c6b2] bg-[#fffdf9] px-4 text-sm font-medium text-[#2c1810] transition hover:border-[#9a582d] focus:border-[#9a582d] focus:outline-none dark:border-[#3d291e] dark:bg-[#261a13] dark:text-[#f5ebe0] dark:hover:border-[#5c3e2e] dark:focus:border-[#d4a373]"
      >
        <span className="truncate">{selectedOption.label}</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`h-4 w-4 shrink-0 text-[#6f4e37] transition-transform duration-200 dark:text-[#c89d74] ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {isOpen && (
        <ul
          role="listbox"
          aria-label={t.menuFilter.sortAria}
          className="absolute right-0 left-0 z-30 mt-2 overflow-hidden rounded-md border border-[#d6c6b2] bg-[#fffdf9] p-1.5 shadow-lg dark:border-[#3d291e] dark:bg-[#231711]"
        >
          {sortOptions.map((option) => {
            const isSelected = option.value === value;
            return (
              <li key={option.value}>
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(option.value)}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-sm px-3.5 py-2.5 text-left text-sm transition ${
                    isSelected
                      ? "bg-[#2c1810] font-semibold text-[#fffdf9] dark:bg-[#d4a373] dark:text-[#1a100a]"
                      : "text-[#2c1810] hover:bg-[#f4ede4] dark:text-[#e6d5c3] dark:hover:bg-[#322219]"
                  }`}
                >
                  <span>{option.label}</span>
                  {isSelected && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5 shrink-0"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default SortDropdown;
