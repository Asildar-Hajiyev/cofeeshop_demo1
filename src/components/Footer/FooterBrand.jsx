import { Link } from "react-router-dom";
import logo from "../../assets/logojpg.jpg";
import { useTranslation } from "../../i18n/useTranslation";

function FooterBrand() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-4">
      <Link to="/" className="flex w-fit items-center gap-3">
        <div className="h-11 w-15 overflow-hidden rounded-md bg-[#dfd2c3] ring-1 ring-[#3b2316]/10 dark:ring-[#f5ebe0]/15">
          <img
            src={logo}
            alt="Coffee House Logo"
            className="h-full w-full scale-115 object-cover"
          />
        </div>
        <span className="text-lg font-bold tracking-tight text-[#2c1810] dark:text-[#f5ebe0]">
          Coffee House
        </span>
      </Link>

      <p className="max-w-xs text-sm leading-relaxed text-[#5c4030] dark:text-[#c7b3a1]">
        {t.footer.description}
      </p>

      <div className="flex items-center gap-2.5 pt-1">
        <a
          href="#instagram"
          aria-label="Instagram"
          className="flex h-9 w-9 items-center justify-center rounded-md border border-[#d6c6b2] bg-[#fffdf9]/80 text-[#2c1810] transition hover:border-[#9a582d] hover:text-[#9a582d] dark:border-[#3d291e] dark:bg-transparent dark:text-[#e6d5c3] dark:hover:border-[#d4a373] dark:hover:text-[#d4a373]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
          </svg>
        </a>

        <a
          href="#facebook"
          aria-label="Facebook"
          className="flex h-9 w-9 items-center justify-center rounded-md border border-[#d6c6b2] bg-[#fffdf9]/80 text-[#2c1810] transition hover:border-[#9a582d] hover:text-[#9a582d] dark:border-[#3d291e] dark:bg-transparent dark:text-[#e6d5c3] dark:hover:border-[#d4a373] dark:hover:text-[#d4a373]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
          </svg>
        </a>

        <a
          href="#tiktok"
          aria-label="TikTok"
          className="flex h-9 w-9 items-center justify-center rounded-md border border-[#d6c6b2] bg-[#fffdf9]/80 text-[#2c1810] transition hover:border-[#9a582d] hover:text-[#9a582d] dark:border-[#3d291e] dark:bg-transparent dark:text-[#e6d5c3] dark:hover:border-[#d4a373] dark:hover:text-[#d4a373]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
          </svg>
        </a>
      </div>
    </div>
  );
}

export default FooterBrand;
