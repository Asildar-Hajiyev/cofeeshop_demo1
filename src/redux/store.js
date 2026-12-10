import { configureStore } from "@reduxjs/toolkit";
import languageReducer from "./slices/languageSlice";
import menuReducer from "./slices/menuSlice";

const store = configureStore({
  reducer: {
    menu: menuReducer,
    language: languageReducer,
  },
});

export default store;
