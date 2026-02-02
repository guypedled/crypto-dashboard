// src/components/CoinMoreInfo.tsx

/*
  CoinMoreInfo Component
  -----------------------
  🟢 Displays extra coin prices when user clicks "More Info"

  Requirements:
  ✅ Fetch data from CoinGecko API
  ✅ Show prices in USD, EUR, ILS
  ✅ Styled exactly like the example box
  ✅ Includes CLOSE INFO button
*/

import { useEffect, useState } from "react";
import axios from "axios";

import "./CoinMoreInfo.css";

interface Props {
  coinId: string;
  onClose: () => void; // 🟢 Close collapse from parent
}

const CoinMoreInfo = ({ coinId, onClose }: Props) => {
  // 🟢 Store price values
  const [prices, setPrices] = useState<{
    usd: number;
    eur: number;
    ils: number;
  } | null>(null);

  // 🟢 Track loading state
  const [loading, setLoading] = useState(true);

  // 🟢 Track error state
  const [error, setError] = useState("");

  /*
    🟢 Fetch coin data when component loads
  */
  useEffect(() => {
    const fetchInfo = async () => {
      try {
        setLoading(true);

        const res = await axios.get(
          `https://api.coingecko.com/api/v3/coins/${coinId}`
        );

        // 🟢 Extract currency prices
        setPrices({
          usd: res.data.market_data.current_price.usd,
          eur: res.data.market_data.current_price.eur,
          ils: res.data.market_data.current_price.ils,
        });

        setError("");
      } catch (err) {
        setError("Failed to load coin info.");
      } finally {
        setLoading(false);
      }
    };

    fetchInfo();
  }, [coinId]);

  // 🟢 Show loading message
  if (loading) return <p className="loading">Loading...</p>;

  // 🟢 Show error message
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="more-info-box">
      {/* 🟢 Currency Values */}
      <p>💲 ${prices?.usd.toLocaleString()}</p>
      <p>💶 €{prices?.eur.toLocaleString()}</p>
      <p>₪ {prices?.ils.toLocaleString()}</p>

      {/* 🟢 Close Info Button (Requirement) */}
      <button className="close-info-btn" onClick={onClose}>
        CLOSE INFO
      </button>
    </div>
  );
};

export default CoinMoreInfo;
