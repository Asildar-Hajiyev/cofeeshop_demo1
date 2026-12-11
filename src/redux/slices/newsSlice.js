import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getNewsData } from "../../services/Api";

export const fetchNewsData = createAsyncThunk(
  "news/fetchNewsData",
  async () => {
    const data = await getNewsData();
    return data;
  },
  {
    condition: (_, { getState }) => {
      const { status } = getState().news;
      return status === "idle" || status === "failed";
    },
  },
);

const initialState = {
  tags: [],
  items: [],
  status: "idle",
  error: null,
};

const newsSlice = createSlice({
  name: "news",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchNewsData.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchNewsData.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.tags = action.payload.tags ?? [];
        state.items = action.payload.items ?? [];
      })
      .addCase(fetchNewsData.rejected, (state) => {
        state.status = "failed";
        state.error = "Məlumatları yükləmək mümkün olmadı.";
      });
  },
});

export const selectNewsTags = (state) => state.news.tags;
export const selectNewsItems = (state) => state.news.items;
export const selectIsNewsLoading = (state) =>
  state.news.status === "idle" || state.news.status === "loading";

export default newsSlice.reducer;
