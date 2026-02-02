// src/pages/Home.tsx

/*
  Home Page
  ---------
  🟢 Requirements:
  ✅ Displays 100 coins from CoinGecko API
  ✅ Search filtering (client-side)
  ✅ Only ONE More Info can be open at a time (Collapse rule)
*/

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import type { RootState, AppDispatch } from "../store";
import { fetchCoinsAsync } from "../store/coinsSlice";

import HeroSection from "../components/HeroSection";
import CryptoCard from "../components/CryptoCard";

import "./Home.css";

const Home = () => {
  const dispatch = useDispatch<AppDispatch>();

  // 🟢 Track which coin is currently open (Collapse rule)
  const [openCoinId, setOpenCoinId] = useState<string | null>(null);

  // 🟢 Coins list from Redux
  const coins = useSelector((state: RootState) => state.coins.items);

  // 🟢 Search term from Redux
  const searchTerm = useSelector((state: RootState) => state.coins.searchTerm);

  // 🟢 Fetch coins only once on page load
  useEffect(() => {
    dispatch(fetchCoinsAsync());
  }, [dispatch]);

  // 🟢 Filter coins locally by name or symbol
  const filteredCoins = coins.filter(
    (coin) =>
      coin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="home-page">
      {/* Hero Banner */}
      <HeroSection />

      {/* Cards Section */}
      <section className="cards-section">
        <h2 className="cards-title">Top Cryptocurrencies</h2>

        <div className="coins-grid">
          {filteredCoins.map((coin) => (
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
      </section>
    </div>
  );
};

export default Home;
