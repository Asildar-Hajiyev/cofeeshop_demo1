import { Link } from "react-router-dom";
import { useTranslation } from "../../i18n/useTranslation";
import { FOOTER_LINKS } from "./footerData";

function FooterLinks() {
  const { t } = useTranslation();

  return (
    <div>
      <h3 className="text-sm font-bold tracking-wide text-[#2c1810] uppercase dark:text-[#f5ebe0]">
        {t.footer.menuTitle}
      </h3>
      <ul className="mt-4 flex flex-col gap-2.5">
        {FOOTER_LINKS.map((item) => (
          <li key={item.path}>
            <Link
              to={item.path}
              className="text-sm text-[#5c4030] transition-colors hover:text-[#9a582d] dark:text-[#c7b3a1] dark:hover:text-[#d4a373]"
            >
              {t.nav[item.key]}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FooterLinks;
