import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import CategoryFilter from "../components/CategoryFilter/CategoryFilter";
import PopularCarousel from "../components/PopularCarousel/PopularCarousel";
import ProductList from "../components/Products/ProductList";
import { getLocalizedProduct, useTranslation } from "../i18n/useTranslation";
import {
  fetchMenuData,
  openProductDetails,
  resetMenuStatus,
  selectCategories,
  selectIsMenuLoading,
  selectMenuError,
  selectPopularProducts,
  selectProducts,
} from "../redux/slices/menuSlice";

function Products() {
  const dispatch = useDispatch();
  const { lang } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();

  const categories = useSelector(selectCategories);
  const products = useSelector(selectProducts);
  const popularProducts = useSelector(selectPopularProducts);
  const isLoading = useSelector(selectIsMenuLoading);
  const error = useSelector(selectMenuError);

  const selectedCategory = searchParams.get("category") || "all";
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");

  const handleSelectCategory = (categoryId) => {
    if (categoryId === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: categoryId });
    }
  };

  const handleRetry = () => {
    dispatch(resetMenuStatus());
    dispatch(fetchMenuData());
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const result = products.filter((item) => {
      const matchesCategory =
        selectedCategory === "all" || item.categoryId === selectedCategory;

      const localized = getLocalizedProduct(item, lang);
      const matchesSearch =
        !query ||
        localized.name.toLowerCase().includes(query) ||
        localized.category.toLowerCase().includes(query) ||
        localized.description.toLowerCase().includes(query) ||
        item.name.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });

    if (sortBy === "price-asc") {
      return [...result].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, selectedCategory, searchQuery, sortBy, lang]);

  const handleResetFilters = () => {
    setSearchParams({});
    setSearchQuery("");
    setSortBy("default");
  };

  const handleOpenProduct = (product) => {
    dispatch(openProductDetails(product));
  };

  return (
    <>
      <PopularCarousel
        products={popularProducts}
        isLoading={isLoading}
        onSelectProduct={handleOpenProduct}
      />

      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        sortBy={sortBy}
        onSortChange={setSortBy}
        totalCount={filteredProducts.length}
      />

      <ProductList
        products={filteredProducts}
        isLoading={isLoading}
        error={error}
        onRetry={handleRetry}
        onResetFilters={handleResetFilters}
        onSelectProduct={handleOpenProduct}
      />
    </>
  );
}

export default Products;
