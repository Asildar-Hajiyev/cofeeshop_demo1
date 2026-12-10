import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "../../i18n/useTranslation";

function MobileNavDrawer({ isOpen, links, onClose }) {
  const { t } = useTranslation();

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const handleBackdropClick = (event) => {
    if (!event.target.closest("a, button")) {
      onClose();
    }
  };

  return (
    <nav
      aria-label={t.header.mobileNavAria}
      aria-hidden={!isOpen}
      inert={!isOpen}
      onClick={handleBackdropClick}
      className={`fixed inset-0 z-40 flex h-dvh w-full flex-col overflow-y-auto bg-[#f4ede4] px-6 pt-20 pb-10 transition-all duration-300 ease-out md:hidden dark:bg-[#140d09] ${
        isOpen
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-2 opacity-0"
      }`}
    >
      <ul className="mx-auto my-auto flex w-full max-w-xs flex-col gap-2 text-center">
        {links.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              end={item.path === "/"}
              onClick={onClose}
              className={({ isActive }) =>
                `block w-full rounded-md bg-transparent px-5 py-3.5 text-xl transition-colors duration-200 ${
                  isActive
                    ? "border-2 border-[#2c1810] font-bold text-[#2c1810] dark:border-[#d4a373] dark:text-[#d4a373]"
                    : "border border-[#d6c6b2] font-medium text-[#2c1810] hover:border-[#9a582d] dark:border-[#36241a] dark:text-[#f5ebe0] dark:hover:border-[#d4a373]"
                }`
              }
            >
              {t.nav[item.key]}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default MobileNavDrawer;
