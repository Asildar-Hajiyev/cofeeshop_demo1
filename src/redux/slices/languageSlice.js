import { createSlice } from "@reduxjs/toolkit";
import { LANGUAGES } from "../../components/Header/headerData";

const getInitialLang = () => {
  const saved = localStorage.getItem("lang");
  return LANGUAGES.some((item) => item.code === saved) ? saved : "AZE";
};

const syncDocumentLang = (code) => {
  const found = LANGUAGES.find((item) => item.code === code);
  if (found) {
    document.documentElement.lang = found.htmlLang;
  }
  localStorage.setItem("lang", code);
};

const initialLang = getInitialLang();
syncDocumentLang(initialLang);

const languageSlice = createSlice({
  name: "language",
  initialState: {
    lang: initialLang,
  },
  reducers: {
    setLanguage(state, action) {
      const nextLang = action.payload;
      if (LANGUAGES.some((item) => item.code === nextLang)) {
        state.lang = nextLang;
        syncDocumentLang(nextLang);
      }
    },
  },
});

export const { setLanguage } = languageSlice.actions;
export const selectLang = (state) => state.language.lang;

export default languageSlice.reducer;
