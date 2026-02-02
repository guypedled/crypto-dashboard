// src/store/index.ts

/*
  Redux Store Configuration
  -------------------------
  This file creates the global Redux store for the application.

  It includes:
  - coins reducer (all fetched coins)
  - favorites reducer (max 5 selected coins)
*/

import { configureStore } from "@reduxjs/toolkit";

import coinsReducer from "./coinsSlice";
import favoritesReducer from "./favoritesSlice";

export const store = configureStore({
  reducer: {
    coins: coinsReducer,
    favorites: favoritesReducer,
  },
});

/*
  RootState
  ---------
  Global state type used inside useSelector().
*/
export type RootState = ReturnType<typeof store.getState>;

/*
  AppDispatch
  -----------
  Dispatch type used inside useDispatch().
*/
export type AppDispatch = typeof store.dispatch;
