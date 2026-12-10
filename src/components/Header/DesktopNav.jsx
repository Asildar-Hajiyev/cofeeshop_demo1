import { NavLink } from "react-router-dom";
import { useTranslation } from "../../i18n/useTranslation";

function DesktopNav({ links }) {
  const { t } = useTranslation();

  return (
    <nav className="hidden md:block" aria-label={t.header.mainNavAria}>
      <ul className="flex items-center gap-7 lg:gap-9">
        {links.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `relative py-1.5 text-sm font-medium transition-colors duration-200 lg:text-[15px] ${
                  isActive
                    ? "text-[#9a582d] dark:text-[#d4a373]"
                    : "text-[#2c1810] hover:text-[#9a582d] dark:text-[#e6d5c3] dark:hover:text-[#d4a373]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {t.nav[item.key]}
                  {isActive && (
                    <span className="absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-[#9a582d] dark:bg-[#d4a373]" />
                  )}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default DesktopNav;
