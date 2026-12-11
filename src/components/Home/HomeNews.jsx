import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { useTranslation } from "../../i18n/useTranslation";
import { selectNewsItems } from "../../redux/slices/newsSlice";
import Reveal from "../common/Reveal";

function HomeNews() {
  const { lang, t } = useTranslation();
  const newsItems = useSelector(selectNewsItems);
  const latestNews = newsItems.slice(0, 3);

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Reveal variant="up">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-block rounded-sm border border-[#d6c6b2] bg-[#eae0d2] px-3 py-1 text-xs font-semibold text-[#9a582d] dark:border-[#3d291e] dark:bg-[#1b120d] dark:text-[#d4a373]">
              {t.homeNews.badge}
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#2c1810] sm:text-3xl dark:text-[#f5ebe0]">
              {t.homeNews.title}
            </h2>
          </div>

          <Link
            to="/news"
            className="inline-flex w-fit items-center gap-1.5 rounded-md border border-[#d6c6b2] bg-[#fffdf9] px-4 py-2 text-sm font-semibold text-[#2c1810] transition hover:border-[#9a582d] hover:text-[#9a582d] dark:border-[#3d291e] dark:bg-[#1b120d] dark:text-[#f5ebe0] dark:hover:border-[#d4a373] dark:hover:text-[#d4a373]"
          >
            {t.homeNews.allNewsBtn}
          </Link>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {latestNews.map((item, idx) => {
          const localized = item.translations[lang] ?? item.translations.AZE;
          return (
            <Reveal
              key={item.id}
              variant="up"
              delay={idx * 90}
              className="h-full"
            >
              <Link
                to="/news"
                className="group flex h-full flex-col overflow-hidden rounded-md border border-[#dfd1c0] bg-[#fffdf9] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9a582d]/60 hover:shadow-md dark:border-[#332219] dark:bg-[#1b120d] dark:hover:border-[#5a3d2d]"
              >
                <div className="relative aspect-4/3 w-full overflow-hidden bg-[#eae0d2] dark:bg-[#261a13]">
                  <img
                    src={item.image}
                    alt={localized.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-sm border border-[#dfd1c0]/90 bg-[#fffdf9]/90 px-2.5 py-1 text-xs font-semibold text-[#9a582d] backdrop-blur-xs dark:border-[#3d291e] dark:bg-[#1b120d]/90 dark:text-[#d4a373]">
                    {localized.tag}
                  </span>
                </div>

                <div className="p-5">
                  <span className="text-xs font-medium text-[#8b6b54] dark:text-[#a8907d]">
                    {localized.date}
                  </span>
                  <h3 className="mt-2 text-lg font-bold tracking-tight text-[#2c1810] dark:text-[#f5ebe0]">
                    {localized.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#5c4030] dark:text-[#c7b3a1]">
                    {localized.summary}
                  </p>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export default HomeNews;
