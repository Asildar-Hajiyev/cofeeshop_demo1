import { Link } from "react-router-dom";
import Reveal from "../common/Reveal";

const ABOUT_STATS = [
  { value: "2019", label: "Yaranma ili" },
  { value: "100%", label: "Arabica dənələri" },
  { value: "08:00 – 23:00", label: "Hər gün açıq" },
];

function HomeAbout() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="grid grid-cols-1 items-stretch gap-6 overflow-hidden rounded-md border border-[#d6c6b2] bg-[#eae0d2] lg:grid-cols-2 dark:border-[#332219] dark:bg-[#1b120d]">
        <Reveal variant="left" className="flex flex-col justify-between p-6 sm:p-10">
          <div>
            <span className="inline-block rounded-sm border border-[#d6c6b2] bg-[#fffdf9] px-3 py-1 text-xs font-semibold text-[#9a582d] dark:border-[#3d291e] dark:bg-[#261a13] dark:text-[#d4a373]">
              Haqqımızda
            </span>

            <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#2c1810] sm:text-3xl dark:text-[#f5ebe0]">
              Məkanımız və qəhvəyə yanaşmamız
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#5c4030] sm:text-base dark:text-[#c7b3a1]">
              Coffee House 2019-cu ildən etibarən keyfiyyətli qəhvə və isti
              mühiti bir araya gətirir. Seçilmiş dənələri kiçik partiyalarla
              qovurur, hər səhər təzə şirniyyatlar hazırlayırıq.
            </p>
          </div>

          <div className="mt-8">
            <div className="grid grid-cols-3 gap-3 border-t border-[#d6c6b2] pt-5 dark:border-[#332219]">
              {ABOUT_STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="text-base font-bold text-[#2c1810] sm:text-xl dark:text-[#d4a373]">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs text-[#6f4e37] dark:text-[#c7b3a1]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-md bg-[#2c1810] px-5 py-2.5 text-sm font-semibold text-[#fffdf9] transition hover:bg-[#46291d] dark:bg-[#d4a373] dark:text-[#1a100a] dark:hover:bg-[#e3b78b]"
              >
                Daha ətraflı
              </Link>
            </div>
          </div>
        </Reveal>

        <Reveal variant="right" className="h-64 w-full sm:h-80 lg:h-auto">
          <img
            src="/images/latte.jpg"
            alt="Coffee House Bar"
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </Reveal>
      </div>
    </section>
  );
}

export default HomeAbout;
