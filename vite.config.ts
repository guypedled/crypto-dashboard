import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/*
  Vite Dev Server Proxy
  ---------------------
  CoinGecko blocks many browser origins with CORS.
  This proxy makes requests go through the Vite dev server,
  so the browser talks to localhost and CORS is no longer a problem.

  IMPORTANT:
  - Works in development only.
  - For production, we will use a deployment solution (or serverless proxy).
*/

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      /*
        Any request to /coingecko/* will be forwarded to https://api.coingecko.com/*
        Example:
        GET /coingecko/api/v3/coins/markets  --->  https://api.coingecko.com/api/v3/coins/markets
      */
      "/coingecko": {
        target: "https://api.coingecko.com",
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/coingecko/, ""),
      },
    },
  },
});
