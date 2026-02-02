// src/pages/Favorites.tsx

import { useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../store";

import CryptoCard from "../components/CryptoCard";
import "./Favorites.css";

const Favorites = () => {
  // 🟢 Track open coin collapse (only one open)
  const [openCoinId, setOpenCoinId] = useState<string | null>(null);

  // 🟢 Favorites symbols
  const favorites = useSelector((state: RootState) => state.favorites.ids);

  // 🟢 All coins list
  const coins = useSelector((state: RootState) => state.coins.items);

  // 🟢 Filter only favorite coins
  const favoriteCoins = coins.filter((coin) =>
    favorites.includes(coin.symbol.toUpperCase())
  );

  if (favorites.length === 0) {
    return (
      <div className="favorites-empty">
        <h2>No favorite coins selected yet ⭐</h2>
      </div>
    );
  }

  return (
    <div className="favorites-page">
      <h1 className="favorites-title">Your Favorite Coins</h1>

      {/* 🟢 Cards Grid */}
      <div className="favorites-grid">
        {favoriteCoins.map((coin) => (
          <CryptoCard
            key={coin.id}
            coin={coin}
            isOpen={openCoinId === coin.id}
            onToggle={() =>
              setOpenCoinId(openCoinId === coin.id ? null : coin.id)
            }
          />
        ))}
      </div>
    </div>
  );
};

export default Favorites;
