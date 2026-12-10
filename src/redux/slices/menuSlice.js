import { createAsyncThunk, createSelector, createSlice } from "@reduxjs/toolkit";
import { getCoffeesData } from "../../services/Api";

export const fetchMenuData = createAsyncThunk(
  "menu/fetchMenuData",
  async () => {
    const data = await getCoffeesData();
    return data;
  },
  {
    condition: (_, { getState }) => {
      const { status } = getState().menu;
      return status === "idle" || status === "failed";
    },
  },
);

const initialState = {
  categories: [],
  products: [],
  status: "idle",
  error: null,
  selectedProduct: null,
};

const menuSlice = createSlice({
  name: "menu",
  initialState,
  reducers: {
    openProductDetails(state, action) {
      state.selectedProduct = action.payload;
    },
    closeProductDetails(state) {
      state.selectedProduct = null;
    },
    resetMenuStatus(state) {
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMenuData.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchMenuData.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.categories = action.payload.categories ?? [];
        state.products = action.payload.products ?? [];
      })
      .addCase(fetchMenuData.rejected, (state) => {
        state.status = "failed";
        state.error = "Məlumatları yükləmək mümkün olmadı.";
      });
  },
});

export const { openProductDetails, closeProductDetails, resetMenuStatus } =
  menuSlice.actions;

export const selectMenuState = (state) => state.menu;
export const selectCategories = (state) => state.menu.categories;
export const selectProducts = (state) => state.menu.products;
export const selectSelectedProduct = (state) => state.menu.selectedProduct;
export const selectIsMenuLoading = (state) =>
  state.menu.status === "idle" || state.menu.status === "loading";
export const selectMenuError = (state) => state.menu.error;

export const selectPopularProducts = createSelector(
  [selectProducts],
  (products) => products.filter((item) => item.isPopular),
);

export default menuSlice.reducer;
