import { useTranslation } from "../../i18n/useTranslation";
import FooterBrand from "./FooterBrand";
import FooterContact from "./FooterContact";
import FooterHours from "./FooterHours";
import FooterLinks from "./FooterLinks";

function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-[#d6c6b2] bg-[#eae0d2] transition-colors duration-300 dark:border-[#332219] dark:bg-[#1b120d]">
      <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4">
          <FooterBrand />
          <FooterLinks />
          <FooterHours />
          <FooterContact />
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#d6c6b2] pt-6 text-xs text-[#6f4e37] sm:flex-row dark:border-[#332219] dark:text-[#a8907d]">
          <p>
            © {currentYear} {t.footer.copyright}
          </p>
          <div className="flex items-center gap-5">
            <a
              href="#privacy"
              className="transition-colors hover:text-[#2c1810] dark:hover:text-[#f5ebe0]"
            >
              {t.footer.privacy}
            </a>
            <a
              href="#terms"
              className="transition-colors hover:text-[#2c1810] dark:hover:text-[#f5ebe0]"
            >
              {t.footer.terms}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
