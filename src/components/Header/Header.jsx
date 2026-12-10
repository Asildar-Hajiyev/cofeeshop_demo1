import { useCallback, useEffect, useState } from "react";
import DesktopNav from "./DesktopNav";
import HeaderLogo from "./HeaderLogo";
import LanguageSelector from "./LanguageSelector";
import MobileMenuButton from "./MobileMenuButton";
import MobileNavDrawer from "./MobileNavDrawer";
import ThemeToggle from "./ThemeToggle";
import { NAV_LINKS } from "./headerData";

function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const closeLangMenu = useCallback(() => {
    setIsLangOpen(false);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsLangOpen(false);
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  const handleLangToggle = () => {
    setIsLangOpen((prev) => !prev);
    setIsMobileMenuOpen(false);
  };

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen((prev) => !prev);
    setIsLangOpen(false);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
          isScrolled
            ? "border-[#d6c6b2]/60 bg-[#eae0d2]/65 shadow-sm backdrop-blur-xl backdrop-saturate-150 dark:border-[#332219]/70 dark:bg-[#1b120d]/65"
            : "border-[#d6c6b2] bg-[#eae0d2]/95 backdrop-blur-md dark:border-[#332219] dark:bg-[#1b120d]/95"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-18 sm:px-6 lg:px-8">
          <HeaderLogo onLogoClick={closeMobileMenu} />

          <DesktopNav links={NAV_LINKS} />

          <div className="flex items-center gap-2 sm:gap-2.5">
            <LanguageSelector
              isOpen={isLangOpen}
              onToggle={handleLangToggle}
              onClose={closeLangMenu}
            />
            <ThemeToggle />
            <MobileMenuButton
              isOpen={isMobileMenuOpen}
              onToggle={handleMobileMenuToggle}
            />
          </div>
        </div>
      </header>

      <MobileNavDrawer
        isOpen={isMobileMenuOpen}
        links={NAV_LINKS}
        onClose={closeMobileMenu}
      />
    </>
  );
}

export default Header;
