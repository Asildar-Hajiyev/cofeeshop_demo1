import { useDispatch, useSelector } from "react-redux";
import { selectLang, setLanguage } from "../redux/slices/languageSlice";
import { translations } from "./translations";

export function useTranslation() {
  const dispatch = useDispatch();
  const lang = useSelector(selectLang);
  const t = translations[lang] ?? translations.AZE;

  const setLang = (nextLang) => {
    dispatch(setLanguage(nextLang));
  };

  return { lang, t, setLang };
}

export function getLocalizedCategory(category, lang) {
  if (!category) return "";
  return category.translations?.[lang]?.name ?? category.name;
}

export function getLocalizedProduct(product, lang) {
  if (!product) return product;
  const localized = product.translations?.[lang];
  if (!localized) return product;

  return {
    ...product,
    name: localized.name ?? product.name,
    category: localized.category ?? product.category,
    description: localized.description ?? product.description,
    size: localized.size ?? product.size,
  };
}
