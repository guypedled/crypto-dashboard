// src/components/CryptoCard.tsx

/*
  CryptoCard Component
  --------------------
  🟢 Requirements:
  ✅ Shows icon, name, symbol
  ✅ Switch adds/removes favorites (max 5)
  ✅ More Info controlled globally (only one open)
*/

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import type { RootState } from "../store";
import { addFavorite, removeFavorite } from "../store/favoritesSlice";

import CoinMoreInfo from "./CoinMoreInfo";
import FavoritesDialog from "./FavoritesDialog";

import "./CryptoCard.css";

interface Props {
  coin: {
    id: string;
    symbol: string;
    name: string;
    image: string;
    current_price: number;
  };

  // 🟢 Controlled collapse state from Home
  isOpen: boolean;
  onToggle: () => void;
}

const CryptoCard = ({ coin, isOpen, onToggle }: Props) => {
  const dispatch = useDispatch();

  // 🟢 Favorites stored as SYMBOLS
  const favorites = useSelector((state: RootState) => state.favorites.ids);

  const symbol = coin.symbol.toUpperCase();

  // 🟢 Switch checked state
  const isChecked = favorites.includes(symbol);

  // 🟢 Dialog state
  const [dialogOpen, setDialogOpen] = useState(false);
  const [pendingSymbol, setPendingSymbol] = useState("");

  /*
    🟢 Handle switch toggle:
    - Remove if already selected
    - Open dialog if user selects coin #6
    - Otherwise add normally
  */
  const handleToggle = () => {
    if (isChecked) {
      dispatch(removeFavorite(symbol));
      return;
    }

    if (favorites.length >= 5) {
      setPendingSymbol(symbol);
      setDialogOpen(true);
      return;
    }

    dispatch(addFavorite(symbol));
  };

  return (
    <div className="card">
      {/* Coin Icon */}
      <img className="coin-img" src={coin.image} alt={coin.name} />

      {/* Symbol + Name */}
      <h3>{symbol}</h3>
      <p>{coin.name}</p>

      {/* Switch */}
      <label className="switch">
        <input type="checkbox" checked={isChecked} onChange={handleToggle} />
        <span className="slider" />
      </label>

      {/* More Info Button */}
      <button className="more-info" onClick={onToggle}>
        {isOpen ? "Close Info" : "More Info"}
      </button>

      {/* 🟢 Animated Collapse */}
      <div className={`info-wrapper ${isOpen ? "open" : ""}`}>
        {isOpen && <CoinMoreInfo coinId={coin.id} onClose={onToggle} />}
      </div>

      {/* Dialog Replace */}
      {dialogOpen && (
        <FavoritesDialog
          currentSymbol={pendingSymbol}
          onClose={() => setDialogOpen(false)}
        />
      )}
    </div>
  );
};

export default CryptoCard;
