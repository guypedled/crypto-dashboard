// src/services/liveService.ts

import axios from "axios";

/*
  Live Reports Service
  ---------------------
  🟢 This service is responsible for fetching live cryptocurrency prices
  from the CryptoCompare API.

  Requirements:
  ✅ Fetch multiple coins in ONE request (not one per coin)
  ✅ Return prices only in USD
*/

const BASE_URL = "https://min-api.cryptocompare.com/data/pricemulti";

/*
  fetchLivePrices
  ----------------
  🟢 Fetches live USD prices for multiple coin symbols.

  Example Input:
    ["BTC", "ETH"]

  Example Output:
    {
      BTC: { USD: 87000 },
      ETH: { USD: 2900 }
    }

  Notes:
  - Uses ONE API call per update cycle
  - Returns an empty object if no symbols are provided
*/
export const fetchLivePrices = async (symbols: string[]) => {
  // 🟢 Prevent API call if list is empty
  if (symbols.length === 0) return {};

  // 🟢 Convert symbols array into a comma-separated string
  const joinedSymbols = symbols.join(",");

  // 🟢 Build full request URL
  const url = `${BASE_URL}?fsyms=${joinedSymbols}&tsyms=USD`;

  // 🟢 Perform API request
  const response = await axios.get(url);

  // 🟢 Return live price data
  return response.data;
};
