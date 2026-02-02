// src/store/favoritesSlice.ts

/*
  Favorites Slice
  ---------------
  Requirements:
  - User can select up to 5 coins only
  - Selection must persist after refresh (LocalStorage)
  - Stored values must be SYMBOLS (BTC, ETH...) for Live Reports API
  - HARD RULE: Never allow more than 5 favorites in Redux state
*/

import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const STORAGE_KEY = "favorites";

/*
  FavoritesState
  --------------
  ids: selected coin symbols (max 5)
*/
interface FavoritesState {
  ids: string[];
}

/*
  loadFavorites
  -------------
  Loads saved favorites from LocalStorage.
*/
const loadFavorites = (): string[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

/*
  saveFavorites
  -------------
  Saves favorites into LocalStorage.
*/
const saveFavorites = (ids: string[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
};

const initialState: FavoritesState = {
  ids: loadFavorites(),
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    /*
      addFavorite
      -----------
      Adds a symbol if not already selected.

      HARD REQUIREMENT:
      -----------------
      Redux must NEVER allow more than 5 favorites,
      even if UI dialog is closed or skipped.
    */
    addFavorite(state, action: PayloadAction<string>) {
      const symbol = action.payload;

      // Prevent duplicates
      if (state.ids.includes(symbol)) return;

      // ✅ HARD LIMIT: Never allow more than 5 coins
      if (state.ids.length >= 5) return;

      state.ids.push(symbol);
      saveFavorites(state.ids);
    },

    /*
      removeFavorite
      --------------
      Removes a symbol.
    */
    removeFavorite(state, action: PayloadAction<string>) {
      state.ids = state.ids.filter((id) => id !== action.payload);
      saveFavorites(state.ids);
    },

    /*
      setFavorites
      ------------
      Replaces the list (used when removing inside dialog).
      Always keeps max 5.
    */
    setFavorites(state, action: PayloadAction<string[]>) {
      state.ids = action.payload.slice(0, 5);
      saveFavorites(state.ids);
    },
  },
});

export const { addFavorite, removeFavorite, setFavorites } =
  favoritesSlice.actions;

export default favoritesSlice.reducer;
