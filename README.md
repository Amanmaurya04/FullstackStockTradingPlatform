<div align="center">

# 📈 Kite Clone — Full-Stack Stock Trading Platform

**A paper-trading platform inspired by Zerodha Kite, powered by live market data.**
Trade with virtual money, watch prices stream in real time, and protect positions with stop-loss orders.

<br/>

[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-Open_App-387ed1?style=for-the-badge)](https://fullstackstocktradingplatform-1.onrender.com)
[![GitHub](https://img.shields.io/badge/GitHub-Amanmaurya04-181717?style=for-the-badge&logo=github)](https://github.com/Amanmaurya04/FullstackStockTradingPlatform)

![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)
![WebSocket](https://img.shields.io/badge/WebSocket-010101?style=flat-square&logo=socketdotio&logoColor=white)
![Render](https://img.shields.io/badge/Deployed_on-Render-46E3B7?style=flat-square&logo=render&logoColor=black)

</div>

---

## 🔗 Live Demo

**👉 [fullstackstocktradingplatform-1.onrender.com](https://fullstackstocktradingplatform-1.onrender.com)**

Sign up for a free account and you start with **₹1,00,000 in virtual funds**. No real money is involved.

> ⏳ **Heads-up:** the backend runs on Render's free plan, which sleeps after 15 minutes of inactivity. The first request after a quiet period can take about a minute to wake up.
>
> 🕒 Live ticks only flow while the **US market is open** (Mon–Fri, 9:30 AM – 4:00 PM Eastern). Outside those hours the chart waits for the first trade.

---

## 📸 Screenshots

<table>
  <tr>
    <td align="center"><b>Overview</b></td>
    <td align="center"><b>Watchlist &amp; Trading Terminal</b></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/overview.png" alt="Overview dashboard" /></td>
    <td><img src="docs/screenshots/watchlist.png" alt="Watchlist and trading terminal" /></td>
  </tr>
  <tr>
    <td align="center" colspan="2"><b>Login</b></td>
  </tr>
  <tr>
    <td align="center" colspan="2"><img src="docs/screenshots/login.png" alt="Login page" width="60%" /></td>
  </tr>
</table>

---

## ✨ Features

| | Feature | What it does |
|---|---|---|
| 🔐 | **Authentication** | Signup and login with hashed passwords and JWT sessions; protected dashboard routes |
| ⚡ | **Live prices** | Real-time trade ticks streamed over WebSocket, with green/red flashes on up/down moves |
| 🕯️ | **Live candlestick charts** | Built with TradingView Lightweight Charts; candles are aggregated client-side from the raw tick stream (1m / 5m / 15m) |
| 🛒 | **Buy & Sell** | Market orders executed at a server-verified live price |
| 🛑 | **Stop-loss orders** | Place SL-Buy / SL-Sell orders; a background job auto-executes them when the trigger price is hit |
| 💼 | **Holdings** | Owned stocks with average cost, live LTP and profit/loss |
| 📋 | **Order book** | Full order history, plus a pending stop-loss queue with one-click cancel |
| 📆 | **Positions** | Today's net buy/sell activity per instrument |
| 💵 | **Funds** | Virtual wallet, add-funds flow and transaction history |
| 👁️ | **Custom watchlist** | Add/remove any US ticker; saved in the browser |

---

## 🏗️ Architecture

```mermaid
flowchart LR
    U[👤 User Browser<br/>React + Vite]
    API[🖥️ Express API<br/>Node.js]
    DB[(🗄️ MongoDB Atlas)]
    FH[📡 Finnhub]

    U -->|REST + JWT| API
    API -->|Mongoose| DB
    U -->|WebSocket: live trades| FH
    API -->|REST: price quotes| FH
```

**Key design decision: the browser's price is for display only.**
When you click Buy or Sell, the frontend sends just the symbol and quantity. The backend independently fetches the current price from Finnhub and executes at *that* price, so a stale or tampered client price can never move money.

### Buy order, end to end

```
Click BUY → POST /api/orders/buy {symbol, quantity} + JWT
          → auth middleware verifies the token
          → server fetches live price from Finnhub
          → checks balance ≥ price × quantity
          → updates holding (weighted average price), deducts balance
          → saves an Order record → returns the new balance
          → navbar balance updates instantly
```

### Stop-loss flow

1. Placing an SL order saves it as `PENDING`. **No money or shares move yet.**
2. A background monitor runs every 10 seconds, fetches fresh prices for all pending symbols (one call per unique symbol), and checks:
   - **SELL SL** triggers when `price <= triggerPrice`
   - **BUY SL** triggers when `price >= triggerPrice`
3. When triggered, it runs the same buy/sell logic as a manual order and marks the order `COMPLETED` (or `FAILED` if it can no longer be filled).

### Live chart without a paid candle API

Finnhub's free plan blocks historical candles, so the chart builds itself from the live trade stream. Each tick is placed into a time bucket: it either updates the forming candle's high/low/close or opens a new candle.

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React, Vite, React Router, Axios, TradingView Lightweight Charts, native WebSocket |
| **Backend** | Node.js, Express, Mongoose, JWT, bcrypt |
| **Database** | MongoDB Atlas |
| **Market data** | [Finnhub](https://finnhub.io): WebSocket for live trades, REST for quotes |
| **Hosting** | Render (Web Service + Static Site) |

---

## 📁 Project Structure

```
.
├── Client/                     # React frontend
│   └── src/
│       ├── auth/               # Login & Signup
│       ├── context/            # AuthContext (user, token, balance)
│       ├── hooks/              # useLivePrice (WebSocket subscription hook)
│       ├── services/           # API clients + Finnhub socket manager
│       ├── dashboard/
│       │   ├── components/     # MarketWatch, StockChart, OrderTicket, ...
│       │   └── pages/          # Overview, Watchlist, Holdings, Orders, ...
│       └── landing_page/       # Marketing site
│
└── server/                     # Express backend
    ├── config/                 # Database connection
    ├── controllers/            # Request handlers
    ├── middleware/             # JWT auth guard
    ├── models/                 # User, Holding, Order, Transaction
    ├── routes/                 # API routes
    └── services/               # Order logic, quotes, stop-loss monitor
```

---

## 🔌 API Reference

All routes except auth require `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/signup` | Create an account |
| `POST` | `/api/auth/login` | Log in, returns a JWT |
| `GET` | `/api/user` | Current user profile |
| `POST` | `/api/user/add-funds` | Add virtual funds |
| `GET` | `/api/user/transactions` | Fund transaction history |
| `GET` | `/api/stocks/quote/:symbol` | Current quote for a symbol |
| `POST` | `/api/orders/buy` | Place a market buy |
| `POST` | `/api/orders/sell` | Place a market sell |
| `POST` | `/api/orders/stop-loss` | Place a stop-loss order |
| `GET` | `/api/orders` | Order history |
| `DELETE` | `/api/orders/:id` | Cancel a pending order |
| `GET` | `/api/holdings` | Holdings with live P&L |

---

## 🚀 Run It Locally

### Prerequisites
- Node.js 18+
- A MongoDB database (local or [Atlas](https://www.mongodb.com/atlas))
- A free [Finnhub API key](https://finnhub.io/dashboard)

### 1. Clone

```bash
git clone https://github.com/Amanmaurya04/FullstackStockTradingPlatform.git
cd FullstackStockTradingPlatform
```

### 2. Backend

```bash
cd server
npm install
cp .env.example .env      # then fill in the values
npm run dev
```

`server/.env`

```env
PORT=8000
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=a_long_random_string
FINNHUB_API_KEY=your_finnhub_key
# CLIENT_URL=https://your-frontend-url   (only needed in production)
```

### 3. Frontend

```bash
cd Client
npm install
cp .env.example .env      # then fill in the values
npm run dev
```

`Client/.env`

```env
VITE_FINNHUB_API_KEY=your_finnhub_key
# VITE_API_URL=https://your-backend.onrender.com/api   (only needed in production)
```

Open **http://localhost:5173** and sign up.

---

## ☁️ Deployment

| Part | Service | Key settings |
|---|---|---|
| Backend | Render **Web Service** | Root `server`, build `npm install`, start `npm start` |
| Frontend | Render **Static Site** | Root `Client`, build `npm install && npm run build`, publish `dist`, rewrite `/*` → `/index.html` |
| Database | MongoDB Atlas | Network access allows Render |

Set `VITE_API_URL` (ending in `/api`) on the frontend and `CLIENT_URL` on the backend so CORS lets the two talk.

---

## ⚠️ Known Limitations

- **US tickers only.** Finnhub's free WebSocket does not stream NSE/BSE symbols.
- **Prices are US-market (USD) values.** The virtual wallet is shown in ₹ to keep the Kite look.
- **Live-only charts.** There is no historical backfill, since candles are built from ticks received while the page is open.
- **Stop-loss checks every 10 seconds** by polling, not tick-by-tick, and only while the server is awake. On the free hosting plan it pauses when the server sleeps.
- **Watchlist is stored in the browser**, not on your account.

## 🗺️ Roadmap

- [ ] Fully responsive layout for phones and tablets
- [ ] Sync the watchlist to the user's account
- [ ] Simulated ticks when the market is closed (demo mode)
- [ ] Move stop-loss execution to a proper job queue
- [ ] Portfolio performance chart over time

---

## 👨‍💻 Author

Built by **[@Amanmaurya04](https://github.com/Amanmaurya04)**.

If this project helped or impressed you, a ⭐ on the repo is much appreciated!

> **Disclaimer:** This is an educational project, not affiliated with Zerodha. It uses virtual money only and is not financial advice.
