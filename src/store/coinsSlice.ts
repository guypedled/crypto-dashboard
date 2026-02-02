// src/store/coinsSlice.ts

/*
  Coins Slice
  -----------
  Responsible for:
  - Fetching all cryptocurrency coins from CoinGecko API
  - Storing them globally inside Redux
  - Managing the search term used for filtering coins locally
*/

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

/*
  Coin Interface
  --------------
  Represents one coin object from the API.
*/
export interface Coin {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
}

/*
  CoinsState
  ----------
  items: all coins fetched from API
  status: loading state
  searchTerm: text used for filtering locally in Home page
*/
interface CoinsState {
  items: Coin[];
  status: "idle" | "loading" | "failed";
  searchTerm: string;
}

const initialState: CoinsState = {
  items: [],
  status: "idle",
  searchTerm: "",
};

/*
  fetchCoinsAsync
  ---------------
  Fetches the first 100 coins from CoinGecko.
*/
export const fetchCoinsAsync = createAsyncThunk(
  "coins/fetchCoins",
  async () => {
    const res = await axios.get(
      "https://api.coingecko.com/api/v3/coins/markets",
      {
        params: {
          vs_currency: "usd",
          order: "market_cap_desc",
          per_page: 100,
          page: 1,
          sparkline: false,
        },
      }
    );

    return res.data as Coin[];
  }
);

const coinsSlice = createSlice({
  name: "coins",
  initialState,

  reducers: {
    /*
      setSearchTerm
      -------------
      Updates the search input value (client-side filtering only).
    */
    setSearchTerm(state, action) {
      state.searchTerm = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchCoinsAsync.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchCoinsAsync.fulfilled, (state, action) => {
        state.status = "idle";
        state.items = action.payload;
      })
      .addCase(fetchCoinsAsync.rejected, (state) => {
        state.status = "failed";
      });
  },
});

/* Export Actions */
export const { setSearchTerm } = coinsSlice.actions;

/* Export Reducer */
export default coinsSlice.reducer;
