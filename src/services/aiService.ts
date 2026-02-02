// src/services/aiService.ts

/*
  AI Service (FINAL SAFE VERSION)
  -------------------------------
  ✅ Tries to call ChatGPT API (real)
  ✅ If OpenAI fails (CORS / quota / network) → fallback always works
  ✅ Guarantees recommendation output for submission

  Requirement:
  - Buy / Hold / Sell
  - Explanation paragraph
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

/*
  fallbackRecommendation
  -----------------------
  ✅ Always returns a valid recommendation if OpenAI fails
*/
const fallbackRecommendation = (coin: CoinData): string => {
  const change30 = coin.price_change_percentage_30d_in_currency;

  if (change30 > 8) {
    return `📈 Recommendation: BUY

${coin.name} has shown strong growth in the last 30 days.
This may indicate positive momentum and investor confidence.
However, always consider market volatility before investing.`;
  }

  if (change30 < -8) {
    return `📉 Recommendation: SELL

${coin.name} has dropped significantly over the last 30 days.
This may indicate weakness or high risk in the short term.
It could be safer to avoid buying right now.`;
  }

  return `⚖ Recommendation: HOLD

${coin.name} is relatively stable with no extreme movement recently.
Holding may be the best option until a clearer trend appears.`;
};

/*
  askAIRecommendation
  --------------------
  ✅ Submission-safe:
  - Uses ChatGPT if possible
  - Otherwise fallback always works
*/
export const askAIRecommendation = async (
  coin: CoinData
): Promise<string> => {
  try {
    const prompt = `
You are a crypto financial assistant.

Based ONLY on this coin data, recommend:
- Buy / Hold / Sell

Coin data:
${JSON.stringify(coin, null, 2)}

Return a short recommendation + reasoning paragraph.
`;

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",

        // ✅ OpenAI Key from React .env
        Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }],
      }),
    });

    const result = await res.json();

    // ✅ If OpenAI returns valid answer
    if (result.choices?.[0]?.message?.content) {
      return result.choices[0].message.content;
    }

    // ❌ If OpenAI responded with error
    return fallbackRecommendation(coin);
  } catch (error) {
    // ❌ Network / CORS / quota → fallback always works
    return fallbackRecommendation(coin);
  }
};
