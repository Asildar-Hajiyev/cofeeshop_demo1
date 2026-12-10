import Reveal from "../common/Reveal";

const FEATURES = [
  {
    title: "Təzə Qovrulmuş Dənələr",
    description:
      "Hər fincan üçün kiçik partiyalarla qovrulmuş 100% Arabica qəhvə dənələri.",
    icon: (
      <path d="M17 8h1a4 4 0 1 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
    ),
  },
  {
    title: "Gündəlik Şirniyyatlar",
    description:
      "Hər səhər mətbəximizdə təzə hazırlanan kruassan və San Sebastian desertləri.",
    icon: (
      <path d="M12 3c2.5 2 4 4.5 4 7a4 4 0 1 1-8 0c0-2.5 1.5-5 4-7Z" />
    ),
  },
  {
    title: "Rahat İş və Görüş Mühiti",
    description:
      "Sürətli Wi-Fi, iş masaları və gün boyu sakit musiqi müşayiəti.",
    icon: (
      <>
        <path d="M5 12.55a11 11 0 0 1 14.08 0" />
        <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
        <line x1="12" x2="12.01" y1="20" y2="20" />
      </>
    ),
  },
];

function HomeFeatures() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {FEATURES.map((item, idx) => (
          <Reveal key={item.title} variant="up" delay={idx * 90}>
            <div className="flex h-full items-start gap-4 rounded-md border border-[#dfd1c0] bg-[#fffdf9] p-5 dark:border-[#332219] dark:bg-[#1b120d]">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#d6c6b2] bg-[#f4ede4] text-[#9a582d] dark:border-[#3d291e] dark:bg-[#261a13] dark:text-[#d4a373]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  {item.icon}
                </svg>
              </div>

              <div>
                <h2 className="text-base font-bold text-[#2c1810] dark:text-[#f5ebe0]">
                  {item.title}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-[#5c4030] dark:text-[#c7b3a1]">
                  {item.description}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default HomeFeatures;
