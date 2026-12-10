import { Link } from "react-router-dom";
import { useTranslation } from "../../i18n/useTranslation";
import Reveal from "../common/Reveal";

function HomeVisit() {
  const { t } = useTranslation();

  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-14 sm:px-6 sm:pb-16 lg:px-8">
      <Reveal variant="scale">
        <div className="flex flex-col items-start justify-between gap-6 rounded-md border border-[#d6c6b2] bg-[#eae0d2] p-6 sm:flex-row sm:items-center sm:p-10 dark:border-[#332219] dark:bg-[#1b120d]">
          <div className="max-w-xl">
            <span className="inline-block rounded-sm border border-[#d6c6b2] bg-[#fffdf9] px-3 py-1 text-xs font-semibold text-[#9a582d] dark:border-[#3d291e] dark:bg-[#261a13] dark:text-[#d4a373]">
              {t.homeVisit.badge}
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#2c1810] sm:text-3xl dark:text-[#f5ebe0]">
              {t.homeVisit.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5c4030] sm:text-base dark:text-[#c7b3a1]">
              {t.homeVisit.text}
            </p>
          </div>

          <div className="flex w-full gap-3 sm:w-auto">
            <Link
              to="/contact"
              className="flex-1 rounded-md bg-[#2c1810] px-6 py-3 text-center text-sm font-semibold text-[#fffdf9] transition hover:bg-[#46291d] sm:flex-none dark:bg-[#d4a373] dark:text-[#1a100a] dark:hover:bg-[#e3b78b]"
            >
              {t.homeVisit.contactBtn}
            </Link>
            <Link
              to="/menu"
              className="flex-1 rounded-md border border-[#d6c6b2] bg-[#fffdf9] px-6 py-3 text-center text-sm font-semibold text-[#2c1810] transition hover:border-[#9a582d] sm:flex-none dark:border-[#3d291e] dark:bg-[#261a13] dark:text-[#f5ebe0] dark:hover:border-[#d4a373]"
            >
              {t.homeVisit.menuBtn}
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default HomeVisit;
