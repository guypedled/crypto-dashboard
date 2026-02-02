// src/pages/LiveReports.tsx

/*
  Live Reports Page
  ------------------
  🟢 Requirements:
  ✅ Displays ONE live graph for all selected favorite coins
  ✅ Updates every 5 seconds
  ✅ Uses ONE API request per update
  ✅ Shows prices only in USD
  ✅ Chart must clearly indicate USD currency
*/

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../store";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

import { fetchLivePrices } from "../services/liveService";

import "./LiveReports.css";

/*
  ChartPoint
  ----------
  Each point represents one moment in time.
*/
interface ChartPoint {
  time: string;
  [coin: string]: string | number;
}

const LiveReports = () => {
  // 🟢 Favorite coin symbols from Redux
  const favoriteSymbols = useSelector(
    (state: RootState) => state.favorites.ids
  );

  // 🟢 Chart data points (last 10 updates)
  const [chartData, setChartData] = useState<ChartPoint[]>([]);

  // 🟢 Loading state
  const [loading, setLoading] = useState(true);

  // 🟢 Line colors for different coins
  const colors = ["#f4b400", "#2f80ed", "#eb5757", "#27ae60", "#9b51e0"];

  /*
    🟢 Poll live prices every 5 seconds
  */
  useEffect(() => {
    if (favoriteSymbols.length === 0) return;

    setLoading(true);

    const interval = setInterval(async () => {
      try {
        // 🟢 Fetch all coin prices in ONE request
        const prices = await fetchLivePrices(favoriteSymbols);

        // 🟢 Create new chart point
        const now = new Date().toLocaleTimeString();
        const newPoint: ChartPoint = { time: now };

        favoriteSymbols.forEach((coin) => {
          newPoint[coin.toUpperCase()] = prices[coin.toUpperCase()]?.USD || 0;
        });

        // 🟢 Keep only last 10 points
        setChartData((prev) => [...prev.slice(-9), newPoint]);

        setLoading(false);
      } catch (err) {
        console.log("Live Reports Error:", err);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [favoriteSymbols]);

  /*
    🟢 No favorites selected message
  */
  if (favoriteSymbols.length === 0) {
    return (
      <div className="live-page">
        <h2>No coins selected for Live Reports.</h2>
      </div>
    );
  }

  return (
    <div className="live-page">
      <h1 className="live-title">Live Reports</h1>

      {/* ✅ Subtitle clearly shows currency */}
      <p className="live-subtitle">
        Real-time cryptocurrency prices in USD (Updated every 5 seconds)
      </p>

      {/* 🟢 Loading message */}
      {loading && <p className="loading-live">Loading live data...</p>}

      {/* 🟢 Chart Box */}
      <div className="chart-box">
        <ResponsiveContainer width="100%" height={420}>
          <LineChart data={chartData}>
            <XAxis dataKey="time" />

            {/* ✅ Y Axis labeled with USD */}
            <YAxis
              label={{
                value: "Price (USD)",
                angle: -90,
                position: "insideLeft",
              }}
            />

            {/* ✅ Tooltip shows $ symbol */}
            <Tooltip formatter={(value) => `$${value}`} />

            <Legend />

            {/* 🟢 Render one line per favorite coin */}
            {favoriteSymbols.map((coin, index) => (
              <Line
                key={coin}
                type="monotone"
                dataKey={coin.toUpperCase()}
                stroke={colors[index % colors.length]}
                strokeWidth={2}
                dot={false}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default LiveReports;
