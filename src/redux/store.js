import { configureStore } from "@reduxjs/toolkit";
import languageReducer from "./slices/languageSlice";
import menuReducer from "./slices/menuSlice";
import newsReducer from "./slices/newsSlice";

const store = configureStore({
  reducer: {
    menu: menuReducer,
    news: newsReducer,
    language: languageReducer,
  },
});

export default store;
