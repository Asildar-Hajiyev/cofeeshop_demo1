import { Link } from "react-router-dom";
import { useTranslation } from "../i18n/useTranslation";

function About() {
  const { t } = useTranslation();

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Main Story Block */}
      <div className="grid grid-cols-1 overflow-hidden rounded-md border border-[#d6c6b2] bg-[#eae0d2] lg:grid-cols-2 dark:border-[#332219] dark:bg-[#1b120d]">
        <div className="flex flex-col justify-between p-6 sm:p-10">
          <div>
            <span className="inline-block rounded-sm border border-[#d6c6b2] bg-[#fffdf9] px-3 py-1 text-xs font-semibold text-[#9a582d] dark:border-[#3d291e] dark:bg-[#261a13] dark:text-[#d4a373]">
              {t.about.badge}
            </span>

            <h1 className="mt-4 text-2xl font-bold tracking-tight text-[#2c1810] sm:text-3xl lg:text-4xl dark:text-[#f5ebe0]">
              {t.about.title}
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-[#5c4030] sm:text-base dark:text-[#c7b3a1]">
              {t.about.text}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3 border-t border-[#d6c6b2] pt-6 dark:border-[#332219]">
            {t.homeAbout.stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-lg font-bold text-[#2c1810] sm:text-2xl dark:text-[#d4a373]">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-xs text-[#6f4e37] dark:text-[#c7b3a1]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="h-64 w-full bg-[#dfd2c3] sm:h-80 lg:h-auto dark:bg-[#261a13]">
          <img
            src="/images/cappuccino.jpg"
            alt="Coffee House Barista"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* Values Cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        {t.about.highlights.map((item) => (
          <div
            key={item.title}
            className="rounded-md border border-[#dfd1c0] bg-[#fffdf9] p-6 dark:border-[#332219] dark:bg-[#1b120d]"
          >
            <h2 className="text-lg font-bold text-[#2c1810] dark:text-[#f5ebe0]">
              {item.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5c4030] dark:text-[#c7b3a1]">
              {item.text}
            </p>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-md border border-[#dfd1c0] bg-[#fffdf9] p-6 sm:flex-row sm:items-center dark:border-[#332219] dark:bg-[#1b120d]">
        <div>
          <h2 className="text-lg font-bold text-[#2c1810] dark:text-[#f5ebe0]">
            {t.about.ctaTitle}
          </h2>
          <p className="mt-1 text-sm text-[#5c4030] dark:text-[#c7b3a1]">
            {t.about.ctaSubtitle}
          </p>
        </div>
        <div className="flex w-full gap-2.5 sm:w-auto">
          <Link
            to="/menu"
            className="flex-1 rounded-md bg-[#2c1810] px-5 py-2.5 text-center text-sm font-semibold text-[#fffdf9] transition hover:bg-[#46291d] sm:flex-none dark:bg-[#d4a373] dark:text-[#1a100a] dark:hover:bg-[#e3b78b]"
          >
            {t.about.menuBtn}
          </Link>
          <Link
            to="/contact"
            className="flex-1 rounded-md border border-[#d6c6b2] px-5 py-2.5 text-center text-sm font-semibold text-[#2c1810] transition hover:bg-[#f4ede4] sm:flex-none dark:border-[#3d291e] dark:text-[#f5ebe0] dark:hover:bg-[#261a13]"
          >
            {t.about.contactBtn}
          </Link>
        </div>
      </div>
    </section>
  );
}

export default About;
