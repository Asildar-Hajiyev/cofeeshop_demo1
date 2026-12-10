import { useEffect, useRef, useState } from "react";
import FlagIcon from "./FlagIcon";
import { LANGUAGES } from "./headerData";

function LanguageSelector({ isOpen, onToggle, onClose }) {
  const [selectedLang, setSelectedLang] = useState(() => {
    const saved = localStorage.getItem("lang");
    return LANGUAGES.some((item) => item.code === saved) ? saved : "AZE";
  });

  const menuRef = useRef(null);

  useEffect(() => {
    const current = LANGUAGES.find((item) => item.code === selectedLang);
    if (current) {
      document.documentElement.lang = current.htmlLang;
    }
    localStorage.setItem("lang", selectedLang);
  }, [selectedLang]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [onClose]);

  const handleSelect = (code) => {
    setSelectedLang(code);
    onClose();
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        aria-label="Dil seçimi"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        onClick={onToggle}
        className="flex h-10 cursor-pointer items-center gap-2 rounded-md border border-[#d6c6b2] bg-[#fffdf9] px-3 text-xs font-semibold tracking-wide text-[#2c1810] transition hover:border-[#9a582d] hover:bg-[#f4ede4] sm:text-sm dark:border-[#3d291e] dark:bg-[#261a13] dark:text-[#f5ebe0] dark:hover:border-[#5c3e2e] dark:hover:bg-[#322219]"
      >
        <FlagIcon code={selectedLang} />
        <span>{selectedLang}</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`h-3.5 w-3.5 text-[#6f4e37] transition-transform duration-200 dark:text-[#c89d74] ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {isOpen && (
        <ul
          role="listbox"
          aria-label="Dillər"
          className="absolute right-0 mt-2 w-44 overflow-hidden rounded-md border border-[#d6c6b2] bg-[#fffdf9] p-1.5 shadow-lg dark:border-[#3d291e] dark:bg-[#231711]"
        >
          {LANGUAGES.map((lang) => {
            const isSelected = selectedLang === lang.code;
            return (
              <li key={lang.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(lang.code)}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-sm px-3 py-2 text-left text-sm transition ${
                    isSelected
                      ? "bg-[#2c1810] font-semibold text-[#fffdf9] dark:bg-[#d4a373] dark:text-[#1b120d]"
                      : "text-[#2c1810] hover:bg-[#f4ede4] dark:text-[#e6d5c3] dark:hover:bg-[#322219]"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <FlagIcon code={lang.code} />
                    <span>{lang.label}</span>
                  </span>
                  <span className="text-xs opacity-75">{lang.code}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default LanguageSelector;
