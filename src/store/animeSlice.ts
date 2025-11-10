import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { Anime, AnimeState, AnimeSearchResponse } from "../types/anime";

const initialState: AnimeState = {
  searchResults: [],
  currentAnime: null,
  loading: false,
  error: null,
  pagination: null,
  searchQuery: "",
  currentPage: 1,
};

let abortController: AbortController | null = null;

export const searchAnime = createAsyncThunk<
  AnimeSearchResponse,
  { query: string; page?: number },
  { rejectValue: string }
>("anime/search", async ({ query, page = 1 }, { rejectWithValue }) => {
  if (abortController) {
    abortController.abort();
  }

  abortController = new AbortController();

  try {
    const response = await fetch(
      `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(
        query
      )}&page=${page}&limit=12`,
      { signal: abortController.signal }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch anime");
    }

    const data = await response.json();
    return data;
  } catch (error: any) {
    if (error.name === "AbortError") {
      return rejectWithValue("Request cancelled");
    }
    return rejectWithValue(error.message || "Failed to search anime");
  }
});

export const getAnimeDetails = createAsyncThunk<
  { data: Anime },
  number,
  { rejectValue: string }
>("anime/details", async (animeId, { rejectWithValue }) => {
  try {
    const response = await fetch(`https://api.jikan.moe/v4/anime/${animeId}`);

    if (!response.ok) {
      throw new Error("Failed to fetch anime details");
    }

    const data = await response.json();
    return data;
  } catch (error: any) {
    return rejectWithValue(error.message || "Failed to fetch anime details");
  }
});

const animeSlice = createSlice({
  name: "anime",
  initialState,
  reducers: {
    clearSearchResults: (state) => {
      state.searchResults = [];
      state.pagination = null;
      state.searchQuery = "";
      state.currentPage = 1;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Search anime
      .addCase(searchAnime.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchAnime.fulfilled, (state, action) => {
        state.loading = false;
        state.searchResults = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(searchAnime.rejected, (state, action) => {
        state.loading = false;
        if (action.payload !== "Request cancelled") {
          state.error = action.payload || "Failed to search anime";
        }
      })
      // Get anime details
      .addCase(getAnimeDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAnimeDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.currentAnime = action.payload.data;
      })
      .addCase(getAnimeDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch anime details";
      });
  },
});

export const {
  clearSearchResults,
  setSearchQuery,
  setCurrentPage,
  clearError,
} = animeSlice.actions;
export default animeSlice.reducer;
