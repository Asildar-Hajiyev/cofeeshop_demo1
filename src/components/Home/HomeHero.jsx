import { Link } from "react-router-dom";

function HomeHero() {
  return (
    <section className="relative flex min-h-[76dvh] w-full items-center overflow-hidden sm:min-h-[82dvh]">
      {/* Animated Cafe Background Image */}
      <img
        src="/images/cappuccino.jpg"
        alt="Coffee House Məkan"
        className="hero-ken-burns absolute inset-0 h-full w-full object-cover"
      />

      {/* Gradient Scrim */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#140d09]/90 via-[#140d09]/65 to-[#140d09]/35" />

      {/* Content Over Image */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block rounded-sm border border-[#d4a373]/50 bg-[#140d09]/60 px-3 py-1 text-xs font-semibold tracking-wider text-[#d4a373] uppercase backdrop-blur-xs">
            Coffee House • Bakı
          </span>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#fffdf9] sm:text-5xl lg:text-6xl">
            Hər fincanda təzə qovrulmuş qəhvə və isti atmosfer
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#e6d5c3] sm:text-base lg:text-lg">
            Şəhərin mərkəzində 100% Arabica dənələrindən hazırlanan içkilər,
            təzə şirniyyatlar və rahat görüş məkanı.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to="/menu"
              className="rounded-md bg-[#d4a373] px-6 py-3 text-sm font-semibold text-[#1a100a] transition hover:bg-[#e3b78b]"
            >
              Menyuya bax
            </Link>
            <Link
              to="/about"
              className="rounded-md border border-[#f5ebe0]/40 bg-[#140d09]/45 px-6 py-3 text-sm font-semibold text-[#fffdf9] backdrop-blur-xs transition hover:border-[#d4a373] hover:text-[#d4a373]"
            >
              Haqqımızda
            </Link>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <div className="pointer-events-none absolute right-0 bottom-5 left-0 z-10 flex justify-center">
        <div className="flex flex-col items-center gap-1 text-[11px] font-medium tracking-widest text-[#e6d5c3]/80 uppercase">
          <span>Aşağı sürüşdür</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4 animate-bounce"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </div>
    </section>
  );
}

export default HomeHero;
