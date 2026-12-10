import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getLocalizedProduct, useTranslation } from "../../i18n/useTranslation";
import {
  openProductDetails,
  selectProducts,
} from "../../redux/slices/menuSlice";
import Reveal from "../common/Reveal";

function HomeBaristaPick() {
  const dispatch = useDispatch();
  const { lang, t } = useTranslation();
  const products = useSelector(selectProducts);

  const rawCoffee = products.find((item) => item.id === 2);
  const rawDessert = products.find((item) => item.id === 9);

  const featuredCoffee = rawCoffee ? getLocalizedProduct(rawCoffee, lang) : null;
  const featuredDessert = rawDessert
    ? getLocalizedProduct(rawDessert, lang)
    : null;

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-md border border-[#d6c6b2] bg-[#fffdf9] lg:grid-cols-2 dark:border-[#332219] dark:bg-[#1b120d]">
        <Reveal variant="left" className="h-64 w-full sm:h-80 lg:h-auto">
          <img
            src="/images/croissant.jpg"
            alt={t.baristaPick.title}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </Reveal>

        <Reveal
          variant="right"
          className="flex flex-col justify-between p-6 sm:p-10"
        >
          <div>
            <span className="inline-block rounded-sm border border-[#d6c6b2] bg-[#f4ede4] px-3 py-1 text-xs font-semibold text-[#9a582d] dark:border-[#3d291e] dark:bg-[#261a13] dark:text-[#d4a373]">
              {t.baristaPick.badge}
            </span>

            <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#2c1810] sm:text-3xl dark:text-[#f5ebe0]">
              {t.baristaPick.title}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#5c4030] sm:text-base dark:text-[#c7b3a1]">
              {t.baristaPick.text}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[#efe5d8] pt-5 dark:border-[#2e1e15]">
            {featuredCoffee && (
              <button
                type="button"
                onClick={() => dispatch(openProductDetails(rawCoffee))}
                className="cursor-pointer rounded-md bg-[#2c1810] px-5 py-2.5 text-sm font-semibold text-[#fffdf9] transition hover:bg-[#46291d] dark:bg-[#d4a373] dark:text-[#1a100a] dark:hover:bg-[#e3b78b]"
              >
                {featuredCoffee.name}
              </button>
            )}
            {featuredDessert && (
              <button
                type="button"
                onClick={() => dispatch(openProductDetails(rawDessert))}
                className="cursor-pointer rounded-md border border-[#d6c6b2] bg-[#f4ede4] px-5 py-2.5 text-sm font-semibold text-[#2c1810] transition hover:border-[#9a582d] dark:border-[#3d291e] dark:bg-[#261a13] dark:text-[#f5ebe0] dark:hover:border-[#d4a373]"
              >
                {featuredDessert.name}
              </button>
            )}
            <Link
              to="/menu"
              className="rounded-md border border-[#d6c6b2] px-5 py-2.5 text-sm font-semibold text-[#2c1810] transition hover:border-[#9a582d] dark:border-[#3d291e] dark:text-[#f5ebe0] dark:hover:border-[#d4a373]"
            >
              {t.baristaPick.fullMenuBtn}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default HomeBaristaPick;
