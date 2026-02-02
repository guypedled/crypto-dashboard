import axios from "axios";

/*
  cryptoService
  -------------
  Fetches the top 100 coins for the Home page.

  We call CoinGecko through the Vite proxy (/coingecko) to avoid CORS.
*/

export interface Coin {
  id: string;
  name: string;
  symbol: string;
  image: string;
  current_price: number;
}

export const fetchCoins = async (): Promise<Coin[]> => {
  const response = await axios.get<Coin[]>(
    "/coingecko/api/v3/coins/markets",
    {
      params: {
        vs_currency: "usd",
        order: "market_cap_desc",
        per_page: 100, // Requirement: show 100 coins
        page: 1,
        sparkline: false,
      },
    }
  );

  return response.data;
};
