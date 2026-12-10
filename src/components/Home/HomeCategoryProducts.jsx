import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  openProductDetails,
  selectIsMenuLoading,
  selectProducts,
} from "../../redux/slices/menuSlice";
import ProductCard from "../Products/ProductCard";
import Reveal from "../common/Reveal";

const CATEGORY_GROUPS = [
  {
    key: "coffee",
    title: "Qəhvə Çeşidləri",
    subtitle: "İsti və soyuq espresso əsaslı içkilər",
    targetCategory: "espresso",
    matchIds: ["espresso", "milk", "iced", "special"],
    limit: 4,
  },
  {
    key: "tea",
    title: "Çay & Matcha",
    subtitle: "Təbii yarpaq çayları və seremonial matcha",
    targetCategory: "tea",
    matchIds: ["tea"],
    limit: 4,
  },
  {
    key: "desserts",
    title: "Şirniyyatlar",
    subtitle: "Hər səhər təzə bişirilən desertlər",
    targetCategory: "desserts",
    matchIds: ["desserts"],
    limit: 4,
  },
];

function HomeCategoryProducts() {
  const dispatch = useDispatch();
  const products = useSelector(selectProducts);
  const isLoading = useSelector(selectIsMenuLoading);

  const handleSelectProduct = (product) => {
    dispatch(openProductDetails(product));
  };

  if (isLoading) {
    return (
      <section className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div
              key={idx}
              className="h-80 animate-pulse rounded-md border border-[#d6c6b2] bg-[#eae0d2] dark:border-[#332219] dark:bg-[#1b120d]"
            />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <Reveal variant="up">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-block rounded-sm border border-[#d6c6b2] bg-[#eae0d2] px-3 py-1 text-xs font-semibold text-[#9a582d] dark:border-[#3d291e] dark:bg-[#1b120d] dark:text-[#d4a373]">
              Menyumuz
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#2c1810] sm:text-3xl dark:text-[#f5ebe0]">
              Kateqoriyaya görə məhsullar
            </h2>
          </div>

          <Link
            to="/menu"
            className="inline-flex w-fit items-center gap-1.5 rounded-md border border-[#d6c6b2] bg-[#fffdf9] px-4 py-2 text-sm font-semibold text-[#2c1810] transition hover:border-[#9a582d] hover:text-[#9a582d] dark:border-[#3d291e] dark:bg-[#1b120d] dark:text-[#f5ebe0] dark:hover:border-[#d4a373] dark:hover:text-[#d4a373]"
          >
            Tam menyuya bax
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </Reveal>

      <div className="flex flex-col gap-12">
        {CATEGORY_GROUPS.map((group) => {
          const groupProducts = products
            .filter((item) => group.matchIds.includes(item.categoryId))
            .slice(0, group.limit);

          if (groupProducts.length === 0) return null;

          return (
            <div key={group.key}>
              <Reveal variant="up">
                <div className="mb-4 flex items-end justify-between gap-4 border-b border-[#d6c6b2] pb-3 dark:border-[#332219]">
                  <div>
                    <h3 className="text-lg font-bold text-[#2c1810] sm:text-xl dark:text-[#f5ebe0]">
                      {group.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#6f4e37] sm:text-sm dark:text-[#c7b3a1]">
                      {group.subtitle}
                    </p>
                  </div>

                  <Link
                    to={`/menu?category=${group.targetCategory}`}
                    className="shrink-0 text-xs font-semibold text-[#9a582d] transition hover:underline sm:text-sm dark:text-[#d4a373]"
                  >
                    Hamısına bax →
                  </Link>
                </div>
              </Reveal>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {groupProducts.map((product, idx) => (
                  <Reveal
                    key={product.id}
                    variant="up"
                    delay={idx * 80}
                    className="h-full"
                  >
                    <ProductCard
                      product={product}
                      onSelect={handleSelectProduct}
                    />
                  </Reveal>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default HomeCategoryProducts;
