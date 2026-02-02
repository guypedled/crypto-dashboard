// src/components/SearchBar.tsx

import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../store";
import { setSearchTerm } from "../store/coinsSlice";

import "./SearchBar.css";

/*
  SearchBar Component
  --------------------
  🟢 Requirements:
  ✅ Updates search term on every key press
  ✅ Home page filters coins locally (no API calls)
  ✅ Filtering is case-insensitive (handled in Home.tsx)
  ✅ Styled cleanly inside Navbar (same design as example)
*/

const SearchBar = () => {
  const dispatch = useDispatch<AppDispatch>();

  // 🟢 Get current search value from Redux store
  const value = useSelector((state: RootState) => state.coins.searchTerm);

  return (
    <input
      className="search-input"
      type="text"
      placeholder="Search coin..."
      value={value}
      onChange={(e) => dispatch(setSearchTerm(e.target.value))}
    />
  );
};

export default SearchBar;
