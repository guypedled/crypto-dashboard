# 🪙 Cryptonite – Crypto Dashboard (React + TypeScript)

Cryptonite is a cryptocurrency dashboard web application built with **React + TypeScript**.

The project demonstrates:
- Real-time crypto data fetching
- Redux state management
- Favorites selection system
- Live price chart reports
- AI-based recommendations using ChatGPT API

---

## ✅ Features Implemented (Assignment Requirements)

### Home Page
- Displays top 100 cryptocurrencies from CoinGecko
- Each coin card includes:
  - Icon + Symbol + Name
  - Favorite Switch
  - More Info Collapse

### Favorites System
- User can select up to **5 coins**
- Selecting a 6th coin opens a dialog to replace one

### Live Reports Page
- One combined live graph for all favorite coins
- Updates every **5 seconds**
- Uses one API request per update
- Displays prices in **USD only**

### AI Recommendations Page
- Shows only favorite coins
- User selects one coin using Radio Buttons
- Fetches and displays required market data:
  - name
  - current_price_usd
  - market_cap_usd
  - volume_24h_usd
  - price_change_percentage_30d_in_currency
  - price_change_percentage_60d_in_currency
  - price_change_percentage_200d_in_currency
- Sends structured prompt to ChatGPT API
- Returns Buy / Hold / Sell recommendation + reasoning

### About Page
- Project description
- Developer details
- Centered image + footer

---

## 🔗 APIs Used (Required Links)

1. Coins List (Home Page)  
https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd

2. Coin Details (More Info)  
https://api.coingecko.com/api/v3/coins/<coin-id>

3. Live Reports Prices (CryptoCompare)  
https://min-api.cryptocompare.com/data/pricemulti?tsyms=usd&fsyms=<symbols>

4. AI Market Data Source  
https://api.coingecko.com/api/v3/coins/<coin-id>?market_data=true

5. ChatGPT Recommendation API  
https://api.openai.com/v1/chat/completions

---

## 🧰 Tech Stack

- React + TypeScript
- Redux Toolkit
- Vite
- Recharts
- CoinGecko API
- CryptoCompare API
- OpenAI ChatGPT API
- CSS Styling

---

## 📦 Installation

Install all dependencies:

```bash
npm install

npm run dev
