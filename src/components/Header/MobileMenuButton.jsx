import { useTranslation } from "../../i18n/useTranslation";

function MobileMenuButton({ isOpen, onToggle }) {
  const { t } = useTranslation();

  return (
    <button
      type="button"
      aria-label={isOpen ? t.header.menuClose : t.header.menuOpen}
      aria-expanded={isOpen}
      onClick={onToggle}
      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-[#d6c6b2] bg-[#2c1810] text-[#fffdf9] transition hover:bg-[#46291d] md:hidden dark:border-[#3d291e] dark:bg-[#d4a373] dark:text-[#1b120d] dark:hover:bg-[#e3b78b]"
    >
      {isOpen ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
        >
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
        >
          <line x1="4" x2="20" y1="6" y2="6" />
          <line x1="4" x2="20" y1="12" y2="12" />
          <line x1="4" x2="20" y1="18" y2="18" />
        </svg>
      )}
    </button>
  );
}

export default MobileMenuButton;
