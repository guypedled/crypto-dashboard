// src/pages/AI.tsx

/*
  AI Recommendation Page (React Only FINAL)
  -----------------------------------------
  ✅ User selects ONE favorite coin
  ✅ Fetches market data from CoinGecko API
  ✅ Displays all required values
  ✅ Sends structured data to ChatGPT API
*/

import { useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../store";

import { askAIRecommendation } from "../services/aiService";
import "./AI.css";

/*
  CoinData Interface (Assignment Format)
*/
interface CoinData {
  name: string;
  current_price_usd: number;
  market_cap_usd: number;
  volume_24h_usd: number;

  price_change_percentage_30d_in_currency: number;
  price_change_percentage_60d_in_currency: number;
  price_change_percentage_200d_in_currency: number;
}

const AI = () => {
  const favorites = useSelector((state: RootState) => state.favorites.ids);
  const coins = useSelector((state: RootState) => state.coins.items);

  const [selectedCoin, setSelectedCoin] = useState("");
  const [coinInfo, setCoinInfo] = useState<CoinData | null>(null);

  const [recommendation, setRecommendation] = useState("");
  const [loading, setLoading] = useState(false);

  /*
    fetchCoinData
    --------------
    ✅ Fetches full market data from CoinGecko API directly
  */
  const fetchCoinData = async (coinId: string): Promise<CoinData> => {
    const res = await fetch(
      `https://api.coingecko.com/api/v3/coins/${coinId}`
    );

    const data = await res.json();

    return {
      name: data.name,
      current_price_usd: data.market_data.current_price.usd,
      market_cap_usd: data.market_data.market_cap.usd,
      volume_24h_usd: data.market_data.total_volume.usd,

      price_change_percentage_30d_in_currency:
        data.market_data.price_change_percentage_30d_in_currency.usd,
      price_change_percentage_60d_in_currency:
        data.market_data.price_change_percentage_60d_in_currency.usd,
      price_change_percentage_200d_in_currency:
        data.market_data.price_change_percentage_200d_in_currency.usd,
    };
  };

  /*
    handleAskAI
    ------------
    Main Flow:
    1. User selects coin
    2. Fetch coin data
    3. Display market data
    4. Send data to ChatGPT
    5. Display recommendation
  */
  const handleAskAI = async () => {
    if (!selectedCoin) return alert("Please select a coin first.");

    setLoading(true);
    setRecommendation("");
    setCoinInfo(null);

    try {
      const selected = coins.find(
        (c) => c.symbol.toUpperCase() === selectedCoin
      );

      if (!selected) {
        alert("Coin not found.");
        return;
      }

      // ✅ Step 1: Fetch market data
      const coinData = await fetchCoinData(selected.id);

      // ✅ Step 2: Show data on screen
      setCoinInfo(coinData);

      // ✅ Step 3: Ask AI recommendation
      const aiResult = await askAIRecommendation(coinData);

      // ✅ Step 4: Display result
      setRecommendation(aiResult);
    } catch {
      setRecommendation("Error: Could not fetch AI recommendation.");
    }

    setLoading(false);
  };

  return (
    <div className="ai-page">
      <h1 className="ai-title">AI Recommendations</h1>

      <h3>Select one favorite coin:</h3>

      {/* Radio Buttons */}
      <div className="ai-radio-list">
        {favorites.map((coin) => (
          <label key={coin} className="ai-radio-item">
            <input
              type="radio"
              name="coin"
              value={coin}
              checked={selectedCoin === coin}
              onChange={() => setSelectedCoin(coin)}
            />
            {coin.toUpperCase()}
          </label>
        ))}
      </div>

      {/* Button */}
      <button className="ai-btn" onClick={handleAskAI}>
        Get AI Recommendation
      </button>

      {/* Loading */}
      {loading && <p className="ai-loading">Loading AI response...</p>}

      {/* Market Data Box */}
      {coinInfo && (
        <div className="ai-market-box">
          <h2>{coinInfo.name} Market Data</h2>

          <p>💲 Current Price: ${coinInfo.current_price_usd.toLocaleString()}</p>
          <p>🏦 Market Cap: ${coinInfo.market_cap_usd.toLocaleString()}</p>
          <p>📊 24h Volume: ${coinInfo.volume_24h_usd.toLocaleString()}</p>

          <p>
            📈 30d Change:{" "}
            {coinInfo.price_change_percentage_30d_in_currency.toFixed(2)}%
          </p>
          <p>
            📉 60d Change:{" "}
            {coinInfo.price_change_percentage_60d_in_currency.toFixed(2)}%
          </p>
          <p>
            📆 200d Change:{" "}
            {coinInfo.price_change_percentage_200d_in_currency.toFixed(2)}%
          </p>
        </div>
      )}

      {/* AI Answer */}
      {recommendation && (
        <div className="ai-result">
          <h3>AI Recommendation:</h3>
          <pre>{recommendation}</pre>
        </div>
      )}
    </div>
  );
};

export default AI;
